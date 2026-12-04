# 3D Anatomy Visualization

This directory contains 3D anatomy models and viewer components for MedSync AI.

## Structure

```
3d-anatomy/
├── models/        # 3D model files (.glb, .gltf, .obj)
├── scenes/        # Three.js / BioDigital scene configurations
│   └── config.js  # Anatomy model configuration & BioDigital URLs
└── components/    # React components for 3D rendering
    └── AnatomyViewer.js
```

## BioDigital Integration

MedSync AI uses [BioDigital Human](https://www.biodigital.com/) for interactive 3D anatomy visualization.
The viewer is embedded via iframes with configurable model IDs.

## Available Models

| Model | Description |
|-------|-------------|
| Brain | Full brain anatomy |
| Heart | Cardiovascular system |
| Lungs | Respiratory system |
| Stomach | Digestive organ |
| Head and Neck | Upper body anatomy |
| Upper/Lower Limb | Extremity anatomy |
| Bone/Skin Tissue | Tissue-level views |
| Cell | Cellular anatomy |
