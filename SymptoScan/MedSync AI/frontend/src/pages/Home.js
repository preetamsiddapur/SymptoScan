import styles from "../styles/Home.module.css";
import { FaFileUpload, FaCommentMedical, FaStethoscope, FaServer, FaHeartbeat, FaBell } from "react-icons/fa";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className={styles.main}>
            {/* Welcome HUD Header Card */}
            <div className={styles.mainCard}>
                <div className={styles.right}>
                    <h1><span className={styles.pulseIndicator}></span>System Diagnostics Command</h1>
                    <h3>Status: <span>INTEGRITY SECURED</span> | Active Session: <span>01</span></h3>
                    <p>Welcome to SymtoScan AI HUD. Network telemetry and clinical assessment nodes are online.</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ 
                        background: 'rgba(225, 29, 72, 0.12)', 
                        border: '1px solid rgba(225, 29, 72, 0.3)', 
                        borderRadius: '50%', 
                        width: '48px', 
                        height: '48px', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        color: 'var(--primary-light)',
                        boxShadow: '0 0 10px rgba(225, 29, 72, 0.2)'
                    }}>
                        <FaBell style={{ fontSize: '1.2rem', animation: 'pulse 1.8s infinite' }} />
                    </div>
                </div>
            </div>

            <div className={styles.container}>
                {/* 3-Column Action Navigation Grid */}
                <div className={styles.row}>
                    <Link to="/new_session" className={styles.cardLink}>
                        <div className={styles.card}>
                            <FaCommentMedical className={styles.icon} />
                            <h3>Create Clinical Session</h3>
                        </div>
                    </Link>
                    <Link to="/new_report" className={styles.cardLink}>
                        <div className={styles.card}>
                            <FaFileUpload className={styles.icon} />
                            <h3>Analyse Health Report</h3>
                        </div>
                    </Link>
                    <Link to="/symtoscan" className={styles.cardLink}>
                        <div className={styles.card}>
                            <FaStethoscope className={styles.icon} />
                            <h3>SymtoScan AI Diagnostics</h3>
                        </div>
                    </Link>
                </div>

                {/* Bottom Analytics Grid */}
                <div className={styles.dashboardGrid}>
                    {/* Left: Recent Analyses Feed */}
                    <div className={styles.panel}>
                        <h2 className={styles.panelTitle}>
                            <FaHeartbeat className={styles.panelTitleIcon} />
                            Recent Diagnostics Feed
                        </h2>
                        <div className={styles.analysesList}>
                            <div className={styles.analysisItem}>
                                <div className={styles.analysisInfo}>
                                    <span className={styles.analysisPatient}>Patient #4820 - Chest MRI Scan</span>
                                    <span className={styles.analysisMeta}>Biometric Scan | Completed 2h ago</span>
                                </div>
                                <span className={`${styles.statusPill} ${styles.statusCompleted}`}>Analyzed</span>
                            </div>
                            <div className={styles.analysisItem}>
                                <div className={styles.analysisInfo}>
                                    <span className={styles.analysisPatient}>Patient #1105 - Haematology Blood Report</span>
                                    <span className={styles.analysisMeta}>Data Analytics | Completed 4h ago</span>
                                </div>
                                <span className={`${styles.statusPill} ${styles.statusCompleted}`}>Analyzed</span>
                            </div>
                            <div className={styles.analysisItem}>
                                <div className={styles.analysisInfo}>
                                    <span className={styles.analysisPatient}>Patient #9044 - Symptom Assessment: Migraine</span>
                                    <span className={styles.analysisMeta}>Interactive AI Voice | Completed Yesterday</span>
                                </div>
                                <span className={`${styles.statusPill} ${styles.statusCompleted}`}>Analyzed</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Clinical Telemetry & System Status */}
                    <div className={styles.panel}>
                        <h2 className={styles.panelTitle}>
                            <FaServer className={styles.panelTitleIcon} />
                            Clinical Telemetry
                        </h2>
                        <div className={styles.statusMetrics}>
                            <div className={styles.metricRow}>
                                <span className={styles.metricLabel}>OpenAI Diagnostic API</span>
                                <span className={styles.metricValue}><span className={styles.dotGreen}></span> SECURED</span>
                            </div>
                            <div className={styles.metricRow}>
                                <span className={styles.metricLabel}>EdenAI Translation Node</span>
                                <span className={styles.metricValue}><span className={styles.dotGreen}></span> ACTIVE</span>
                            </div>
                            <div className={styles.metricRow}>
                                <span className={styles.metricLabel}>BioDigital 3D Engine</span>
                                <span className={styles.metricValue}><span className={styles.dotGreen}></span> LOADED</span>
                            </div>
                            <div className={styles.divider}></div>
                            <div className={styles.metricRow}>
                                <span className={styles.metricLabel}>Local Clinical Database</span>
                                <span className={styles.metricValue}><span className={styles.dotGreen}></span> ACTIVE</span>
                            </div>
                            <div className={styles.metricRow}>
                                <span className={styles.metricLabel}>Neural Core Latency</span>
                                <span className={styles.metricValue}>42 ms</span>
                            </div>
                            <div className={styles.metricRow}>
                                <span className={styles.metricLabel}>Processor Core Temp</span>
                                <span className={styles.metricValue}>37.0 °C</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;