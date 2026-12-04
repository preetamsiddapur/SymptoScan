import React, { useState, useEffect, useRef } from "react";
import styles from "../styles/SymtoScan.module.css";
import {
  FaUserMd, FaHospital, FaPhone, FaEnvelope, FaStethoscope,
  FaPaperPlane, FaRobot, FaUser, FaArrowRight, FaHeartbeat,
  FaCheckCircle, FaMicrophone, FaVolumeUp, FaVolumeMute
} from "react-icons/fa";

// ─── Inline SVG Logo (matches uploaded SymtoScan brand) ────────────────────
const SymtoScanLogo = ({ size = 90 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="110" cy="90" r="72" stroke="#e11d48" strokeWidth="10" fill="none" />
    <line x1="38" y1="90" x2="182" y2="90" stroke="#e11d48" strokeWidth="4" />
    {/* ECG line */}
    <polyline points="60,90 80,90 90,58 100,118 110,72 120,90 182,90"
      stroke="#e11d48" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {/* Person silhouette */}
    <circle cx="110" cy="115" r="12" fill="#e11d48" />
    <path d="M88 148 Q110 130 132 148" fill="#e11d48" />
    {/* Heart on chest */}
    <path d="M106 138 C104 134 98 134 98 140 C98 144 106 150 106 150 C106 150 114 144 114 140 C114 134 108 134 106 138Z"
      fill="#fff" />
    {/* Magnifier handle */}
    <line x1="166" y1="148" x2="185" y2="172" stroke="#e11d48" strokeWidth="10" strokeLinecap="round" />
    {/* Pixel squares on left */}
    <rect x="28" y="74" width="12" height="12" rx="2" fill="#e11d48" />
    <rect x="14" y="86" width="10" height="10" rx="2" fill="#e11d48" opacity="0.7" />
    <rect x="6" y="98" width="8" height="8" rx="2" fill="#e11d48" opacity="0.45" />
    <rect x="20" y="100" width="7" height="7" rx="2" fill="#e11d48" opacity="0.35" />
    <rect x="30" y="90" width="6" height="6" rx="2" fill="#e11d48" opacity="0.2" />
  </svg>
);

// ─── AI response generator (local fallback) ─────────────────────────────────
const generateDoctorResponse = (message, doctorInfo) => {
  const m = message.toLowerCase();
  const drName = doctorInfo.name || "your doctor";
  const spec = doctorInfo.specialization || "General Medicine";

  if (m.includes("hello") || m.includes("hi") || m.includes("hey"))
    return `Hello! I'm Dr. ${drName}'s AI assistant, specialized in ${spec}. How can I help you today? Please describe your symptoms or ask any health-related question.`;
  if (m.includes("symptom") || m.includes("pain") || m.includes("hurt") || m.includes("ache"))
    return `I understand you're experiencing discomfort. Dr. ${drName} would recommend noting: (1) when the symptoms started, (2) the severity on a scale of 1-10, (3) any activities that worsen or relieve it. This helps provide a more accurate consultation. Could you describe more details?`;
  if (m.includes("fever") || m.includes("temperature"))
    return `A fever can indicate your body is fighting an infection. Dr. ${drName} advises: stay hydrated (8+ glasses of water), rest adequately, and monitor your temperature. If it exceeds 39°C (102°F) or persists more than 3 days, please schedule an in-person visit immediately.`;
  if (m.includes("headache") || m.includes("migraine"))
    return `For headaches, Dr. ${drName} suggests: rest in a quiet, dark room, stay hydrated, and consider OTC pain relief like paracetamol. If the headache is sudden and severe ("thunderclap"), accompanied by vision changes, or lasts more than 72 hours, please seek emergency care right away.`;
  if (m.includes("cough") || m.includes("cold") || m.includes("throat"))
    return `Respiratory symptoms like cough or sore throat are often viral. Dr. ${drName} recommends: warm fluids, honey with ginger, steam inhalation, and adequate rest. If you develop high fever, difficulty breathing, or symptoms worsen after 7 days, a physical examination is warranted.`;
  if (m.includes("appointment") || m.includes("schedule") || m.includes("visit") || m.includes("book"))
    return `To schedule an in-person appointment with Dr. ${drName}, please call ${doctorInfo.phone || "the clinic"}${doctorInfo.hospital ? ` at ${doctorInfo.hospital}` : ""}. You can also email at ${doctorInfo.email || "the clinic email"}. Typical consultation slots are available Mon-Sat.`;
  if (m.includes("medicine") || m.includes("medication") || m.includes("prescription") || m.includes("drug"))
    return `Regarding medications: Dr. ${drName} advises against self-prescribing. Please always take medications as prescribed. For refills or new prescriptions, a consultation is required. Is there a specific medication you have questions about?`;
  if (m.includes("diet") || m.includes("food") || m.includes("eat") || m.includes("nutrition"))
    return `Nutrition is key to health! Dr. ${drName} (${spec}) recommends: a balanced diet with plenty of fruits, vegetables, lean proteins, and whole grains. Limit processed foods, sugar, and saturated fats. Stay hydrated with 2-3 liters of water daily. Would you like specific dietary guidance for a condition?`;
  if (m.includes("blood pressure") || m.includes("bp") || m.includes("hypertension"))
    return `Blood pressure management is important. Normal range is below 120/80 mmHg. Dr. ${drName} recommends: reduce sodium intake, exercise regularly (30 min/day), manage stress, limit alcohol, and avoid smoking. Regular monitoring is essential. When was your last BP check?`;
  if (m.includes("diabetes") || m.includes("sugar") || m.includes("glucose"))
    return `Managing blood sugar requires consistent care. Dr. ${drName} advises: monitor glucose levels as prescribed, follow a low-GI diet, exercise regularly, and never skip medications. HbA1c should ideally be below 7%. Do you have specific questions about your diabetes management?`;
  if (m.includes("thank") || m.includes("thanks") || m.includes("bye") || m.includes("goodbye"))
    return `Thank you for consulting with Dr. ${drName}'s AI assistant! Remember, this AI chat is for general guidance only. For accurate diagnosis and treatment, always visit Dr. ${drName} in person. Take care of your health! 💊`;
  if (m.includes("emergency") || m.includes("urgent") || m.includes("serious"))
    return `⚠️ If you are experiencing a medical emergency, please call emergency services (108 / 112) immediately or go to the nearest emergency room. Do not rely on AI chat for emergencies. Dr. ${drName} can be reached at ${doctorInfo.phone || "the clinic phone"} for urgent queries.`;

  return `Dr. ${drName} (${spec}) is here to assist you. Based on your question about "${message}", I'd recommend scheduling a consultation for a thorough evaluation. In the meantime, ensure you're getting adequate rest, staying hydrated, and monitoring any changes in your condition. Is there anything specific I can clarify?`;
};

// ─── Main Component ─────────────────────────────────────────────────────────
const SymtoScan = () => {
  // Splash state
  const [splashDone, setSplashDone] = useState(false);
  const [splashFade, setSplashFade] = useState(false);

  // Flow: "register" | "chat"
  const [step, setStep] = useState("register");

  // Doctor form
  const [doctorInfo, setDoctorInfo] = useState({
    name: "", specialization: "", hospital: "", phone: "", email: "", experience: ""
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Chat
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const chatEndRef = useRef(null);

  // ── Splash: 3 second auto-dismiss ─────────────────────────────
  useEffect(() => {
    const fadeTimer = setTimeout(() => setSplashFade(true), 2400);
    const doneTimer = setTimeout(() => setSplashDone(true), 3000);
    return () => { clearTimeout(fadeTimer); clearTimeout(doneTimer); };
  }, []);

  // ── Auto-scroll chat ───────────────────────────────────────────
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // ── Speech recognition init ────────────────────────────────────
  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = false;
    rec.onresult = (e) => setInput(e.results[0][0].transcript);
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);
    recognitionRef.current = rec;
  }, []);

  const speak = (text) => {
    if (!speechEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text.replace(/[*#_`]/g, ''));
    utt.lang = 'en-US';
    window.speechSynthesis.speak(utt);
  };

  const toggleListen = () => {
    if (!recognitionRef.current) return;
    if (isListening) { recognitionRef.current.stop(); return; }
    setIsListening(true);
    recognitionRef.current.start();
  };

  // ── Form validation ────────────────────────────────────────────
  const validateForm = () => {
    const errs = {};
    if (!doctorInfo.name.trim()) errs.name = "Doctor name is required";
    if (!doctorInfo.specialization.trim()) errs.specialization = "Specialization is required";
    if (!doctorInfo.hospital.trim()) errs.hospital = "Hospital/Clinic name is required";
    if (!doctorInfo.phone.trim()) errs.phone = "Phone number is required";
    else if (!/^\+?[\d\s\-()]{7,15}$/.test(doctorInfo.phone)) errs.phone = "Enter a valid phone number";
    if (!doctorInfo.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(doctorInfo.email)) errs.email = "Enter a valid email";
    return errs;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errs = validateForm();
    if (Object.keys(errs).length > 0) { setFormErrors(errs); return; }
    setFormErrors({});
    setFormSubmitted(true);
    setTimeout(() => {
      setMessages([{
        sender: "bot",
        text: `Welcome! I'm the AI assistant for Dr. ${doctorInfo.name} (${doctorInfo.specialization}) at ${doctorInfo.hospital}. How can I help you today? Please describe your symptoms or ask any health question.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setStep("chat");
    }, 900);
  };

  // ── Send message ───────────────────────────────────────────────
  const handleSend = (e) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;
    const userMsg = {
      sender: "user", text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    const reply = generateDoctorResponse(input.trim(), doctorInfo);
    setTimeout(() => {
      setIsTyping(false);
      const botMsg = {
        sender: "bot", text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      speak(reply);
    }, 1200 + Math.random() * 800);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  // ──────────────────────────────────────────────────────────────
  // RENDER: Splash Screen
  // ──────────────────────────────────────────────────────────────
  if (!splashDone) {
    return (
      <div className={`${styles.splash} ${splashFade ? styles.splashFade : ''}`}>
        <div className={styles.splashContent}>
          <div className={styles.splashLogoWrap}>
            <div className={styles.splashRing} />
            <div className={styles.splashRing2} />
            <SymtoScanLogo size={110} />
          </div>
          <h1 className={styles.splashTitle}>
            <span className={styles.splashRed}>Symto</span>
            <span className={styles.splashHeart}>
              <FaHeartbeat />
            </span>
            <span className={styles.splashBlack}>Scan</span>
          </h1>
          <p className={styles.splashTagline}>SCAN SYMPTOMS. GET INSIGHTS. STAY HEALTHY.</p>
          <div className={styles.splashBar}>
            <div className={styles.splashBarInner} />
          </div>
          <p className={styles.splashLoading}>Initializing AI Health Assistant...</p>
        </div>
      </div>
    );
  }

  // ──────────────────────────────────────────────────────────────
  // RENDER: Doctor Registration Form
  // ──────────────────────────────────────────────────────────────
  if (step === "register") {
    return (
      <div className={styles.page}>
        <div className={styles.pageHeader}>
          <div className={styles.headerLogoRow}>
            <SymtoScanLogo size={44} />
            <div>
              <h1 className={styles.brandName}>
                <span className={styles.brandRed}>Symto</span><span className={styles.brandBlack}>Scan</span>
                <span className={styles.brandAi}> AI</span>
              </h1>
              <p className={styles.brandSub}>Scan Symptoms. Get Insights. Stay Healthy.</p>
            </div>
          </div>
        </div>

        <div className={styles.formWrapper}>
          <div className={styles.formCard}>
            <div className={styles.formCardHeader}>
              <FaUserMd className={styles.formCardIcon} />
              <div>
                <h2 className={styles.formCardTitle}>Register Doctor Information</h2>
                <p className={styles.formCardSub}>Enter your doctor's details to begin the AI-assisted consultation</p>
              </div>
            </div>

            {formSubmitted && (
              <div className={styles.successBanner}>
                <FaCheckCircle /> Doctor registered! Starting chat session...
              </div>
            )}

            <form onSubmit={handleFormSubmit} className={styles.form} noValidate>
              <div className={styles.formGrid}>
                {/* Doctor Name */}
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}><FaUserMd /> Doctor's Full Name *</label>
                  <input
                    className={`${styles.fieldInput} ${formErrors.name ? styles.fieldInputError : ''}`}
                    type="text"
                    placeholder="Dr. John Smith"
                    value={doctorInfo.name}
                    onChange={e => setDoctorInfo(p => ({ ...p, name: e.target.value }))}
                  />
                  {formErrors.name && <span className={styles.fieldError}>{formErrors.name}</span>}
                </div>

                {/* Specialization */}
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}><FaStethoscope /> Specialization *</label>
                  <select
                    className={`${styles.fieldInput} ${formErrors.specialization ? styles.fieldInputError : ''}`}
                    value={doctorInfo.specialization}
                    onChange={e => setDoctorInfo(p => ({ ...p, specialization: e.target.value }))}
                  >
                    <option value="">Select specialization...</option>
                    <option>General Medicine</option>
                    <option>Cardiologist</option>
                    <option>Neurologist</option>
                    <option>Pulmonologist</option>
                    <option>Nephrologist</option>
                    <option>Gastroenterologist</option>
                    <option>Endocrinologist</option>
                    <option>Orthopedic Surgeon</option>
                    <option>Dermatologist</option>
                    <option>Pediatrician</option>
                    <option>Oncologist</option>
                    <option>Psychiatrist</option>
                    <option>Gynecologist</option>
                    <option>ENT Specialist</option>
                    <option>Ophthalmologist</option>
                  </select>
                  {formErrors.specialization && <span className={styles.fieldError}>{formErrors.specialization}</span>}
                </div>

                {/* Hospital */}
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label className={styles.fieldLabel}><FaHospital /> Hospital / Clinic Name *</label>
                  <input
                    className={`${styles.fieldInput} ${formErrors.hospital ? styles.fieldInputError : ''}`}
                    type="text"
                    placeholder="Apollo Hospitals, Chennai"
                    value={doctorInfo.hospital}
                    onChange={e => setDoctorInfo(p => ({ ...p, hospital: e.target.value }))}
                  />
                  {formErrors.hospital && <span className={styles.fieldError}>{formErrors.hospital}</span>}
                </div>

                {/* Phone */}
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}><FaPhone /> Contact Phone *</label>
                  <input
                    className={`${styles.fieldInput} ${formErrors.phone ? styles.fieldInputError : ''}`}
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={doctorInfo.phone}
                    onChange={e => setDoctorInfo(p => ({ ...p, phone: e.target.value }))}
                  />
                  {formErrors.phone && <span className={styles.fieldError}>{formErrors.phone}</span>}
                </div>

                {/* Email */}
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}><FaEnvelope /> Email Address *</label>
                  <input
                    className={`${styles.fieldInput} ${formErrors.email ? styles.fieldInputError : ''}`}
                    type="email"
                    placeholder="doctor@hospital.com"
                    value={doctorInfo.email}
                    onChange={e => setDoctorInfo(p => ({ ...p, email: e.target.value }))}
                  />
                  {formErrors.email && <span className={styles.fieldError}>{formErrors.email}</span>}
                </div>

                {/* Experience */}
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}><FaHeartbeat /> Years of Experience</label>
                  <input
                    className={styles.fieldInput}
                    type="number"
                    min="0" max="60"
                    placeholder="e.g. 12"
                    value={doctorInfo.experience}
                    onChange={e => setDoctorInfo(p => ({ ...p, experience: e.target.value }))}
                  />
                </div>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={formSubmitted}>
                <FaArrowRight />
                {formSubmitted ? "Starting Chat..." : "Proceed to Chat with Doctor"}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ──────────────────────────────────────────────────────────────
  // RENDER: Chat Interface
  // ──────────────────────────────────────────────────────────────
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className={styles.headerLogoRow}>
          <SymtoScanLogo size={44} />
          <div>
            <h1 className={styles.brandName}>
              <span className={styles.brandRed}>Symto</span><span className={styles.brandBlack}>Scan</span>
              <span className={styles.brandAi}> AI</span>
            </h1>
            <p className={styles.brandSub}>Scan Symptoms. Get Insights. Stay Healthy.</p>
          </div>
        </div>
      </div>

      <div className={styles.chatWrapper}>
        {/* Doctor Info Card */}
        <div className={styles.doctorCard}>
          <div className={styles.doctorAvatar}>
            <FaUserMd />
            <span className={styles.doctorOnlineDot} />
          </div>
          <div className={styles.doctorMeta}>
            <span className={styles.doctorName}>Dr. {doctorInfo.name}</span>
            <span className={styles.doctorSpec}>{doctorInfo.specialization}</span>
            <span className={styles.doctorHospital}><FaHospital /> {doctorInfo.hospital}</span>
          </div>
          <div className={styles.doctorContact}>
            <span><FaPhone /> {doctorInfo.phone}</span>
            <span><FaEnvelope /> {doctorInfo.email}</span>
            {doctorInfo.experience && <span><FaHeartbeat /> {doctorInfo.experience} yrs exp.</span>}
          </div>
          <button
            className={styles.changeDocBtn}
            onClick={() => { setStep("register"); setFormSubmitted(false); setMessages([]); }}
          >
            Change Doctor
          </button>
        </div>

        {/* Chat Panel */}
        <div className={styles.chatPanel}>
          {/* Chat Header */}
          <div className={styles.chatHeader}>
            <div className={styles.chatHeaderLeft}>
              <FaRobot className={styles.chatBotIcon} />
              <div>
                <span className={styles.chatHeaderTitle}>AI Health Consultation</span>
                <span className={styles.chatHeaderSub}>Dr. {doctorInfo.name}'s Virtual Assistant · Online</span>
              </div>
            </div>
            <button
              className={`${styles.speechBtn} ${speechEnabled ? styles.speechBtnActive : ''}`}
              onClick={() => {
                setSpeechEnabled(p => !p);
                if (speechEnabled) window.speechSynthesis?.cancel();
              }}
              title="Toggle voice responses"
            >
              {speechEnabled ? <FaVolumeUp /> : <FaVolumeMute />}
            </button>
          </div>

          {/* Messages */}
          <div className={styles.messagesArea}>
            {messages.map((msg, i) => (
              <div key={i} className={`${styles.messageBubbleRow} ${msg.sender === 'user' ? styles.messageBubbleRowUser : ''}`}>
                {msg.sender === 'bot' && (
                  <div className={styles.avatarBot}><FaRobot /></div>
                )}
                <div className={`${styles.messageBubble} ${msg.sender === 'user' ? styles.messageBubbleUser : styles.messageBubbleBot}`}>
                  <p className={styles.messageText}>{msg.text}</p>
                  <span className={styles.messageTime}>{msg.time}</span>
                </div>
                {msg.sender === 'user' && (
                  <div className={styles.avatarUser}><FaUser /></div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className={styles.messageBubbleRow}>
                <div className={styles.avatarBot}><FaRobot /></div>
                <div className={`${styles.messageBubble} ${styles.messageBubbleBot} ${styles.typingBubble}`}>
                  <span className={styles.typingDot} />
                  <span className={styles.typingDot} />
                  <span className={styles.typingDot} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Bar */}
          <form className={styles.inputBar} onSubmit={handleSend}>
            <button
              type="button"
              className={`${styles.micBtn} ${isListening ? styles.micBtnActive : ''}`}
              onClick={toggleListen}
              title="Voice input"
            >
              <FaMicrophone />
            </button>
            <textarea
              className={styles.chatInput}
              rows={1}
              placeholder="Describe your symptoms or ask a health question..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button type="submit" className={styles.sendBtn} disabled={!input.trim()}>
              <FaPaperPlane />
            </button>
          </form>
          <p className={styles.inputDisclaimer}>
            ⚕️ This AI assistant provides general health guidance only. Always consult Dr. {doctorInfo.name} for clinical decisions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SymtoScan;
