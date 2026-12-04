import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import gsap from 'gsap';
import styles from '../styles/AnatomyViewer.module.css';

// Organ positions and colors in 3D scene space
const ORGAN_METADATA = {
  brain: { name: 'Brain', pos: [0, 2.5, 0], color: 0x9333ea, size: [0.45, 0.45, 0.45], desc: 'Central nervous system regulator. Controls thoughts, motor functions, and hormone release.' },
  heart: { name: 'Heart', pos: [-0.15, 1.1, 0.2], color: 0xef4444, size: [0.22, 0.22, 0.22], desc: 'Primary cardiovascular pump. circulates oxygenated blood through arterial networks.' },
  lungs: { name: 'Lungs', pos: [0, 1.1, 0], color: 0x06b6d4, size: [0.35, 0.55, 0.25], desc: 'Respiratory organs. Facilitates gas exchange (oxygen inhalation and carbon dioxide exhalation).' },
  liver: { name: 'Liver', pos: [-0.22, 0.5, 0.2], color: 0xf97316, size: [0.3, 0.2, 0.22], desc: 'Metabolic filter. Processes nutrients, detoxifies blood, and produces essential clotting proteins.' },
  stomach: { name: 'Stomach', pos: [0.2, 0.45, 0.2], color: 0xeab308, size: [0.25, 0.25, 0.22], desc: 'Digestive reservoir. Initiates protein breakdown using gastric acids and muscle contractions.' },
  pancreas: { name: 'Pancreas', pos: [0.1, 0.35, 0.05], color: 0xf59e0b, size: [0.24, 0.1, 0.1], desc: 'Endocrine regulator. Secretes insulin and glucagon to maintain precise blood glucose levels.' },
  kidneys: { name: 'Kidneys', pos: [0, 0.25, -0.25], color: 0x6366f1, size: [0.14, 0.2, 0.12], desc: 'Renal filtration system. Excretes metabolic wastes and balances system electrolytes.' }
};

const AnatomyViewer = ({ activeOrgan, onSelectOrgan, layerMode = 'muscular', highlightSeverity = 'mild' }) => {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const organMeshesRef = useRef({});
  const particlesRef = useRef(null);
  const skeletalGridRef = useRef(null);
  const vascularLinesRef = useRef([]);
  const pulseTweensRef = useRef({});

  const [hoveredOrgan, setHoveredOrgan] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const activeOrganRef = useRef(activeOrgan);
  const highlightSeverityRef = useRef(highlightSeverity);

  useEffect(() => { activeOrganRef.current = activeOrgan; }, [activeOrgan]);
  useEffect(() => { highlightSeverityRef.current = highlightSeverity; }, [highlightSeverity]);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- 1. Scene & Renderer Setup ---
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0f0525, 0.04);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.set(0, 0.5, 6);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    renderer.setClearColor(0x0f0525, 0.3);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxDistance = 12;
    controls.minDistance = 2;
    controls.target.set(0, 0.5, 0);
    controlsRef.current = controls;

    // --- 2. Lighting (Futuristic Cyber-Glow) ---
    const ambientLight = new THREE.AmbientLight(0x2e1065, 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xa855f7, 2);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x06b6d4, 1.5);
    dirLight2.position.set(-5, -5, 5);
    scene.add(dirLight2);

    // --- 3. Body Holographic Silhouette ---
    // Procedural outer capsule outline
    const bodyGeometry = new THREE.CylinderGeometry(0.85, 0.55, 4.2, 32, 32, true);
    const bodyMaterial = new THREE.MeshPhongMaterial({
      color: 0x7c3aed,
      emissive: 0x4c1d95,
      specular: 0x8b5cf6,
      shininess: 40,
      transparent: true,
      opacity: 0.12,
      wireframe: true,
      side: THREE.DoubleSide
    });
    const bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
    bodyMesh.position.y = 0.5;
    scene.add(bodyMesh);

    // Inner wireframe body core
    const coreGeometry = new THREE.CylinderGeometry(0.7, 0.45, 3.8, 16, 16, true);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.05,
      wireframe: true,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    coreMesh.position.y = 0.5;
    scene.add(coreMesh);

    // --- 4. Skeletal Mode Grid (Ribs, Spine) ---
    const skeletalGroup = new THREE.Group();
    skeletalGridRef.current = skeletalGroup;

    // Spine
    const spineGeo = new THREE.CylinderGeometry(0.06, 0.06, 3.6, 8);
    const spineMat = new THREE.MeshPhongMaterial({ color: 0x94a3b8, emissive: 0x475569, transparent: true, opacity: 0.8 });
    const spine = new THREE.Mesh(spineGeo, spineMat);
    spine.position.set(0, 0.5, -0.2);
    skeletalGroup.add(spine);

    // Rib cage loops
    for (let i = 0; i < 8; i++) {
      const ribRadius = 0.58 - (i * 0.02);
      const ribGeo = new THREE.TorusGeometry(ribRadius, 0.02, 8, 24, Math.PI * 1.5);
      const ribMat = new THREE.MeshPhongMaterial({ color: 0xe2e8f0, emissive: 0x334155, transparent: true, opacity: 0.7 });
      const rib = new THREE.Mesh(ribGeo, ribMat);
      rib.rotation.x = Math.PI / 2;
      rib.position.set(0, 1.6 - (i * 0.22), -0.1);
      skeletalGroup.add(rib);
    }
    scene.add(skeletalGroup);

    // --- 5. Vascular/Muscular Mode (Glowing Lines) ---
    const vascularGroup = new THREE.Group();
    const lineMatRed = new THREE.LineBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.65 });
    const lineMatBlue = new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.65 });

    const createVascularPathway = (startX, startY, startZ, endX, endY, endZ, isArtery) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(startX, startY, startZ),
        new THREE.Vector3((startX + endX) / 2 + (Math.random() - 0.5) * 0.3, (startY + endY) / 2, (startZ + endZ) / 2 + (Math.random() - 0.5) * 0.2),
        new THREE.Vector3(endX, endY, endZ)
      ]);
      const points = curve.getPoints(20);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(geometry, isArtery ? lineMatRed : lineMatBlue);
      vascularGroup.add(line);
      vascularLinesRef.current.push(line);
    };

    // Arteries/Veins running through body
    createVascularPathway(0, 2.0, 0, -0.15, 1.1, 0.2, true); // Heart to Brain Artery
    createVascularPathway(0.05, 2.0, 0.05, -0.15, 1.1, 0.15, false); // Brain to Heart Vein
    createVascularPathway(-0.15, 1.1, 0.2, -0.22, 0.5, 0.2, true); // Heart to Liver
    createVascularPathway(-0.15, 1.1, 0.2, 0.2, 0.45, 0.2, true); // Heart to Stomach
    createVascularPathway(-0.15, 1.1, 0.2, 0, 0.25, -0.25, true); // Heart to Kidneys
    createVascularPathway(-0.15, 1.1, 0.2, 0, -1.5, 0, true); // Lower limbs Artery
    createVascularPathway(0, -1.5, 0, -0.12, 1.1, 0.1, false); // Lower limbs Vein

    scene.add(vascularGroup);

    // --- 6. Organs Mesh Initialization ---
    const meshes = {};

    // Helper to add organ
    const createOrganMesh = (key, meta) => {
      let geo;
      if (key === 'brain') {
        geo = new THREE.SphereGeometry(meta.size[0], 24, 24);
      } else if (key === 'heart') {
        geo = new THREE.DodecahedronGeometry(meta.size[0]);
      } else if (key === 'lungs') {
        // Double lobes
        const lungGroup = new THREE.Group();
        const lobeGeo = new THREE.CapsuleGeometry(meta.size[0] * 0.6, meta.size[1] * 0.7, 8, 16);
        const lobeMat = new THREE.MeshPhongMaterial({
          color: meta.color,
          emissive: 0x083344,
          transparent: true,
          opacity: 0.85,
          shininess: 50
        });
        const leftLobe = new THREE.Mesh(lobeGeo, lobeMat);
        leftLobe.position.set(-0.25, 0, 0);
        leftLobe.rotation.z = -0.12;
        const rightLobe = new THREE.Mesh(lobeGeo, lobeMat);
        rightLobe.position.set(0.25, 0, 0);
        rightLobe.rotation.z = 0.12;
        lungGroup.add(leftLobe, rightLobe);
        lungGroup.position.set(...meta.pos);
        scene.add(lungGroup);
        meshes[key] = lungGroup;
        return;
      } else if (key === 'kidneys') {
        // Double kidneys
        const kidneyGroup = new THREE.Group();
        const kGeo = new THREE.SphereGeometry(meta.size[0], 16, 16);
        kGeo.scale(1, 1.4, 0.7);
        const kMat = new THREE.MeshPhongMaterial({
          color: meta.color,
          emissive: 0x1e1b4b,
          transparent: true,
          opacity: 0.9,
          shininess: 30
        });
        const leftK = new THREE.Mesh(kGeo, kMat);
        leftK.position.set(-0.22, 0, 0);
        const rightK = new THREE.Mesh(kGeo, kMat);
        rightK.position.set(0.22, 0, 0);
        kidneyGroup.add(leftK, rightK);
        kidneyGroup.position.set(...meta.pos);
        scene.add(kidneyGroup);
        meshes[key] = kidneyGroup;
        return;
      } else if (key === 'pancreas') {
        geo = new THREE.CapsuleGeometry(meta.size[1] * 0.5, meta.size[0] * 0.8, 8, 12);
        geo.rotateZ(Math.PI / 2.2);
      } else {
        // Liver, Stomach, etc.
        geo = new THREE.SphereGeometry(meta.size[0], 16, 16);
        geo.scale(1, meta.size[1] / meta.size[0], meta.size[2] / meta.size[0]);
      }

      const mat = new THREE.MeshPhongMaterial({
        color: meta.color,
        emissive: new THREE.Color(meta.color).multiplyScalar(0.25),
        transparent: true,
        opacity: 0.85,
        shininess: 40,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...meta.pos);
      mesh.name = key; // for raycasting
      scene.add(mesh);
      meshes[key] = mesh;
    };

    Object.entries(ORGAN_METADATA).forEach(([key, meta]) => {
      createOrganMesh(key, meta);
    });

    organMeshesRef.current = meshes;

    // --- 7. Circulation Particles (Embers / Blood stream) ---
    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speeds = [];

    // Distribute particles in a cylinder torso space
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 0.65;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = (Math.random() - 0.5) * 4.0;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      speeds.push({
        y: 0.015 + Math.random() * 0.02,
        rSpeed: 0.01 + Math.random() * 0.02,
        angle,
        radius
      });
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x06b6d4,
      size: 0.065,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    particlesRef.current = particles;

    // --- 8. Raycasting (Hovering & Selection) ---
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onMouseMove = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      
      // Filter interactive mesh components
      const targets = Object.values(meshes).flatMap(m => m.isGroup ? m.children : [m]);
      const intersects = raycaster.intersectObjects(targets);

      if (intersects.length > 0) {
        // Find parent mesh key if child is hovered
        let clickedMesh = intersects[0].object;
        let key = clickedMesh.name;
        if (!key && clickedMesh.parent) {
          // If part of double lungs / kidneys group
          key = clickedMesh.parent.name || Object.keys(meshes).find(k => meshes[k] === clickedMesh.parent);
        }

        if (key && ORGAN_METADATA[key]) {
          setHoveredOrgan(key);
          setTooltipPos({ x: event.clientX - rect.left, y: event.clientY - rect.top - 12 });
          document.body.style.cursor = 'pointer';
          return;
        }
      }
      setHoveredOrgan(null);
      document.body.style.cursor = 'default';
    };

    const onClick = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const targets = Object.values(meshes).flatMap(m => m.isGroup ? m.children : [m]);
      const intersects = raycaster.intersectObjects(targets);

      if (intersects.length > 0) {
        let clickedMesh = intersects[0].object;
        let key = clickedMesh.name;
        if (!key && clickedMesh.parent) {
          key = clickedMesh.parent.name || Object.keys(meshes).find(k => meshes[k] === clickedMesh.parent);
        }

        if (key && onSelectOrgan) {
          onSelectOrgan(key);
        }
      }
    };

    renderer.domElement.addEventListener('mousemove', onMouseMove);
    renderer.domElement.addEventListener('click', onClick);

    // --- 9. Animation Rendering Loop ---
    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      
      const time = clock.getElapsedTime();

      // Slow overall rotation for holographic display
      bodyMesh.rotation.y = time * 0.07;
      coreMesh.rotation.y = -time * 0.05;
      
      if (layerMode === 'muscular') {
        vascularGroup.rotation.y = time * 0.07;
        skeletalGroup.visible = false;
        vascularGroup.visible = true;
      } else {
        skeletalGroup.rotation.y = time * 0.07;
        skeletalGroup.visible = true;
        vascularGroup.visible = false;
      }

      // Rotate organs slightly matching frame
      const currentActiveOrgan = activeOrganRef.current;
      Object.entries(meshes).forEach(([key, mesh]) => {
        if (key !== currentActiveOrgan) {
          mesh.rotation.y = time * 0.12;
        }
      });

      // Heart pulsing animation
      if (meshes.heart) {
        const heartPulse = 1 + Math.sin(time * 6.5) * 0.08;
        meshes.heart.scale.set(heartPulse, heartPulse, heartPulse);
      }

      // Lungs breathing simulation
      if (meshes.lungs) {
        const breathing = 1 + Math.sin(time * 1.5) * 0.04;
        meshes.lungs.scale.set(breathing, breathing, breathing);
      }

      // Update bloodstream particles
      if (particlesRef.current) {
        const posAttr = particlesRef.current.geometry.attributes.position;
        for (let i = 0; i < particleCount; i++) {
          speeds[i].angle += speeds[i].rSpeed * 0.5;
          
          let y = posAttr.getY(i) + speeds[i].y;
          if (y > 2.1) {
            y = -2.1; // Loop back at bottom
          }
          posAttr.setY(i, y);

          // Orbital wiggle
          const x = Math.cos(speeds[i].angle) * speeds[i].radius;
          const z = Math.sin(speeds[i].angle) * speeds[i].radius;
          posAttr.setX(i, x);
          posAttr.setZ(i, z);
        }
        posAttr.needsUpdate = true;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // --- 10. Resize Handler ---
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // --- Clean Up ---
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.domElement.removeEventListener('mousemove', onMouseMove);
        rendererRef.current.domElement.removeEventListener('click', onClick);
        try {
          containerRef.current.removeChild(rendererRef.current.domElement);
        } catch (e) {
          // ignore
        }
      }
      // dispose geometries/materials
      bodyGeometry.dispose();
      bodyMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      spineGeo.dispose();
      spineMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [layerMode]);

  // --- Handle Active Organ Highlights and Camera Autofocus ---
  useEffect(() => {
    const scene = sceneRef.current;
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    const meshes = organMeshesRef.current;

    // Reset previous tweens
    Object.values(pulseTweensRef.current).forEach(t => t.kill());
    pulseTweensRef.current = {};

    // Restore standard materials
    Object.entries(meshes).forEach(([key, mesh]) => {
      const meta = ORGAN_METADATA[key];
      if (!meta) return;

      mesh.scale.set(1, 1, 1);
      
      const applyMaterialGlow = (m, col, strength) => {
        if (m.material) {
          m.material.emissive.setHex(col).multiplyScalar(strength);
          m.material.opacity = 0.85;
        }
      };

      if (mesh.isGroup) {
        mesh.children.forEach(c => applyMaterialGlow(c, meta.color, 0.25));
      } else {
        applyMaterialGlow(mesh, meta.color, 0.25);
      }
    });

    if (!activeOrgan || !meshes[activeOrgan] || !ORGAN_METADATA[activeOrgan]) {
      // Zoom back out to full body view if nothing selected
      if (camera && controls) {
        gsap.to(camera.position, { x: 0, y: 0.5, z: 6, duration: 1.5, ease: 'power2.out' });
        gsap.to(controls.target, { x: 0, y: 0.5, z: 0, duration: 1.5, ease: 'power2.out', onUpdate: () => controls.update() });
      }
      return;
    }

    const targetMeta = ORGAN_METADATA[activeOrgan];
    const organMesh = meshes[activeOrgan];

    // Glow highlight severity scaling colors
    const currentSeverity = highlightSeverityRef.current;
    let severityGlowColor = targetMeta.color;
    let emissiveStrength = 2.0;

    if (currentSeverity === 'severe') {
      severityGlowColor = 0xff0000;
      emissiveStrength = 4.0;
    } else if (currentSeverity === 'moderate') {
      severityGlowColor = 0xf59e0b;
      emissiveStrength = 3.0;
    }

    // Apply glow material to target organ
    const applyHighlight = (m) => {
      if (m.material) {
        m.material.emissive.setHex(severityGlowColor).multiplyScalar(emissiveStrength);
        m.material.opacity = 1.0;
      }
    };

    if (organMesh.isGroup) {
      organMesh.children.forEach(c => applyHighlight(c));
    } else {
      applyHighlight(organMesh);
    }

    // Continuous pulse scale animation for selected organ
    const pulseTimeline = gsap.timeline({ repeat: -1, yoyo: true });
    pulseTimeline.to(organMesh.scale, {
      x: 1.25,
      y: 1.25,
      z: 1.25,
      duration: 0.6,
      ease: 'sine.inOut'
    });
    pulseTweensRef.current[activeOrgan] = pulseTimeline;

    // Smoothly focus camera onto target organ coordinate
    if (camera && controls) {
      const [ox, oy, oz] = targetMeta.pos;
      
      // Position offset based on organ location
      const zOffset = activeOrgan === 'brain' ? 1.8 : 2.2;
      const yOffset = activeOrgan === 'brain' ? 0 : -0.15;
      
      gsap.to(camera.position, {
        x: ox,
        y: oy + yOffset,
        z: oz + zOffset,
        duration: 1.4,
        ease: 'power3.out'
      });

      gsap.to(controls.target, {
        x: ox,
        y: oy,
        z: oz,
        duration: 1.4,
        ease: 'power3.out',
        onUpdate: () => controls.update()
      });
    }

  }, [activeOrgan, highlightSeverity]);

  return (
    <div className={styles.canvasContainer}>
      <div className={styles.canvas} ref={containerRef} />
      
      {/* HUD Scanner Indicators */}
      <div className={styles.hudOverlay}>
        <div className={styles.hudHeader}>
          <span className={styles.scanPulse} />
          <p className={styles.hudTitle}>SYSTEM SCANNER v4.11</p>
        </div>
        <div className={styles.hudMetrics}>
          <div className={styles.hudMetricRow}>
            <span>ANG:</span>
            <span>{cameraRef.current ? Math.round(cameraRef.current.position.x * 10) / 10 : '0.0'}</span>
          </div>
          <div className={styles.hudMetricRow}>
            <span>SYS:</span>
            <span style={{ color: highlightSeverity === 'severe' ? '#ef4444' : '#22c55e' }}>
              {activeOrgan ? `${activeOrgan.toUpperCase()} - ALERT` : 'MONITORING'}
            </span>
          </div>
        </div>
      </div>

      {/* Futuristic Hover Tooltip */}
      {hoveredOrgan && ORGAN_METADATA[hoveredOrgan] && (
        <div 
          className={styles.tooltip} 
          style={{ left: tooltipPos.x + 15, top: tooltipPos.y }}
        >
          <div className={styles.tooltipHeader} style={{ color: '#' + ORGAN_METADATA[hoveredOrgan].color.toString(16) }}>
            {ORGAN_METADATA[hoveredOrgan].name.toUpperCase()}
          </div>
          <div className={styles.tooltipBody}>
            {ORGAN_METADATA[hoveredOrgan].desc}
          </div>
          <div className={styles.tooltipFooter}>
            Click organ to focus diagnostics
          </div>
        </div>
      )}
    </div>
  );
};

export default AnatomyViewer;
