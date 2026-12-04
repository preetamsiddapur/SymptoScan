/**
 * AnatomyViewer Component
 * Reusable React component for embedding BioDigital 3D anatomy models
 */

import React from 'react';

const BIODIGITAL_BASE = 'https://human.biodigital.com/viewer/';
const PAID_ID = 'o_121d18fd';
const DEV_KEY = 'c1763b3660adf0fb4f7ffbbc5030d0cf9d17275a';

const UI_PARAMS = [
  'ui-anatomy-descriptions=true',
  'ui-anatomy-pronunciations=true',
  'ui-anatomy-labels=true',
  'ui-audio=true',
  'ui-chapter-list=false',
  'ui-fullscreen=true',
  'ui-help=true',
  'ui-info=true',
  'ui-label-list=true',
  'ui-layers=true',
  'ui-loader=circle',
  'ui-media-controls=full',
  'ui-menu=true',
  'ui-nav=true',
  'ui-search=true',
  'ui-tools=true',
  'ui-tutorial=false',
  'ui-undo=true',
  'ui-whiteboard=true',
  'initial.none=true',
  'disable-scroll=false',
].join('&');

const MODELS = {
  'Brain':                        { id: '5SVl', dk: DEV_KEY },
  'Stomach':                      { id: '5SVt', uaid: 'Ls9Up' },
  'Lungs':                        { id: '5SVq', uaid: 'Ls9V3' },
  'Heart':                        { id: '5SVp', uaid: 'Ls9V9' },
  'Male Digestive System':        { id: '5SVo', uaid: 'Ls9VB' },
  'Female Digestive System':      { id: '5SVn', uaid: 'Ls9Vz' },
  'Type 1 Diabetes':              { id: '5SVr', uaid: 'Ls9W6' },
  'Type 2 Diabetes':              { id: '5SVs', uaid: 'Ls9WD' },
  'Head and Neck':                { id: '5ShR', dk: DEV_KEY },
  'Upper Limb':                   { id: '5ShS', dk: DEV_KEY },
  'Lower Limb':                   { id: '5ShT', dk: DEV_KEY },
  'Female Cardiovascular System': { id: '5ShU', dk: DEV_KEY },
  'Male Cardiovascular System':   { id: '5ShV', dk: DEV_KEY },
  'Bone Tissue':                  { id: '5ShX', dk: DEV_KEY },
  'Skin Tissue':                  { id: '5ShZ', dk: DEV_KEY },
  'Cell':                         { id: '5ShY', dk: DEV_KEY },
};

function getModelUrl(modelName) {
  const model = MODELS[modelName];
  if (!model) return null;
  let url = `${BIODIGITAL_BASE}?id=${model.id}&${UI_PARAMS}`;
  if (model.dk)   url += `&dk=${model.dk}`;
  if (model.uaid) url += `&uaid=${model.uaid}`;
  url += `&paid=${PAID_ID}`;
  return url;
}

const AnatomyViewer = ({ modelType, width = '100%', height = '500px', style = {} }) => {
  const url = getModelUrl(modelType);

  if (!url) {
    return <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>Model "{modelType}" not found</div>;
  }

  return (
    <iframe
      id="embedded-human"
      title={`3D Anatomy: ${modelType}`}
      src={url}
      allowFullScreen={true}
      loading="lazy"
      style={{
        width,
        height,
        border: 'none',
        borderRadius: '12px',
        ...style
      }}
    />
  );
};

export const getAvailableModels = () => Object.keys(MODELS);
export default AnatomyViewer;
