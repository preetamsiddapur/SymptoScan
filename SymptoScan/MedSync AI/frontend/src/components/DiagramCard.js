import { useEffect, useState } from "react";
import styles from "../styles/DiagramCard.module.css";
import api from "../services/api";

const BIODIGITAL_UI = 'ui-anatomy-descriptions=true&ui-anatomy-pronunciations=true&ui-anatomy-labels=true&ui-audio=true&ui-chapter-list=false&ui-fullscreen=true&ui-help=true&ui-info=true&ui-label-list=true&ui-layers=true&ui-loader=circle&ui-media-controls=full&ui-menu=true&ui-nav=true&ui-search=true&ui-tools=true&ui-tutorial=false&ui-undo=true&ui-whiteboard=true&initial.none=true&disable-scroll=false';
const DEV_KEY = 'c1763b3660adf0fb4f7ffbbc5030d0cf9d17275a';
const BIODIGITAL_MODELS = {
  Brain:            { id: '5SVl', dk: DEV_KEY },
  Stomach:          { id: '5SVt', uaid: 'Ls9Up' },
  Lungs:            { id: '5SVq', uaid: 'Ls9V3' },
  Heart:            { id: '5SVp', uaid: 'Ls9V9' },
  'Male Digestive System':   { id: '5SVo', uaid: 'Ls9VB' },
  'Female Digestive System': { id: '5SVn', uaid: 'Ls9Vz' },
  'Type 1 Diabetes':        { id: '5SVr', uaid: 'Ls9W6' },
  'Type 2 Diabetes':        { id: '5SVs', uaid: 'Ls9WD' },
  'Head and Neck':          { id: '5ShR', dk: DEV_KEY },
  'Upper Limb':             { id: '5ShS', dk: DEV_KEY },
  'Lower Limb':             { id: '5ShT', dk: DEV_KEY },
  'Female Cardiovascular System': { id: '5ShU', dk: DEV_KEY },
  'Male Cardiovascular System':   { id: '5ShV', dk: DEV_KEY },
  'Bone Tissue':            { id: '5ShX', dk: DEV_KEY },
  'Skin Tissue':            { id: '5ShZ', dk: DEV_KEY },
  Cell:                     { id: '5ShY', dk: DEV_KEY },
};

const buildBioDigitalSrc = (modelType) => {
  const model = BIODIGITAL_MODELS[modelType];
  if (!model) return '';
  let src = `https://human.biodigital.com/viewer/?id=${model.id}&${BIODIGITAL_UI}`;
  if (model.uaid) {
    src += `&uaid=${model.uaid}`;
  } else {
    src += `&dk=${model.dk}`;
  }
  src += '&paid=o_121d18fd';
  return src;
};

const DiagramCard = ({ modelType }) => {
    const [explanation, setExplanation] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setError(null);
        api.explain(modelType)
            .then(function (response) {
                if (isMounted) {
                    if (response.data && response.data.success && response.data.data) {
                        setExplanation(response.data.data.explanation);
                    } else {
                        setExplanation("No clinical explanation available for this model.");
                    }
                    setLoading(false);
                }
            })
            .catch(function (err) {
                if (isMounted) {
                    console.error("AI Explanation Error in DiagramCard:", err);
                    setError("Failed to generate clinical explanation. Please check the backend connection.");
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, [modelType]);

    const iframeSrc = buildBioDigitalSrc(modelType);

    return (
        <div className={styles.main}>
            <div className={styles.header}>
                <span className={styles.badge}>3D Visualization</span>
                <h3>{modelType}</h3>
            </div>

            <div className={styles.viewerWrapper}>
                {iframeSrc && (
                  <iframe
                    className={styles.viewer}
                    title={modelType}
                    allowFullScreen="true"
                    loading="lazy"
                    src={iframeSrc}
                  />
                )}
            </div>

            <div className={styles.explanationSection}>
                <h4>Clinical Explanation</h4>
                {loading ? (
                    <div className={styles.loadingContainer}>
                        <div className={styles.pulseBar}></div>
                        <p className={styles.loadingText}>Retrieving medical system details...</p>
                    </div>
                ) : error ? (
                    <div className={styles.errorContainer}>
                        <p className={styles.errorText}>{error}</p>
                    </div>
                ) : (
                    <div className={styles.explanationContent}>
                        <p className={styles.explanationText}>{explanation}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default DiagramCard;