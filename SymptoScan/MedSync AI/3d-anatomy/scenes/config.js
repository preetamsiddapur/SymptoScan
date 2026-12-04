/**
 * BioDigital 3D Anatomy Model Configuration
 * Maps model names to their BioDigital embed URLs
 */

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

const ANATOMY_MODELS = {
  'Brain':                      { id: '5SVl', dk: DEV_KEY },
  'Stomach':                    { id: '5SVt', uaid: 'Ls9Up' },
  'Lungs':                      { id: '5SVq', uaid: 'Ls9V3' },
  'Heart':                      { id: '5SVp', uaid: 'Ls9V9' },
  'Male Digestive System':      { id: '5SVo', uaid: 'Ls9VB' },
  'Female Digestive System':    { id: '5SVn', uaid: 'Ls9Vz' },
  'Type 1 Diabetes':            { id: '5SVr', uaid: 'Ls9W6' },
  'Type 2 Diabetes':            { id: '5SVs', uaid: 'Ls9WD' },
  'Head and Neck':              { id: '5ShR', dk: DEV_KEY },
  'Upper Limb':                 { id: '5ShS', dk: DEV_KEY },
  'Lower Limb':                 { id: '5ShT', dk: DEV_KEY },
  'Female Cardiovascular System': { id: '5ShU', dk: DEV_KEY },
  'Male Cardiovascular System':   { id: '5ShV', dk: DEV_KEY },
  'Bone Tissue':                { id: '5ShX', dk: DEV_KEY },
  'Skin Tissue':                { id: '5ShZ', dk: DEV_KEY },
  'Cell':                       { id: '5ShY', dk: DEV_KEY },
};

/**
 * Build the full embed URL for a given anatomy model
 */
function getModelUrl(modelName) {
  const model = ANATOMY_MODELS[modelName];
  if (!model) return null;

  let url = `${BIODIGITAL_BASE}?id=${model.id}&${UI_PARAMS}`;
  if (model.dk)   url += `&dk=${model.dk}`;
  if (model.uaid) url += `&uaid=${model.uaid}`;
  url += `&paid=${PAID_ID}`;
  return url;
}

/**
 * Get list of all available model names
 */
function getAvailableModels() {
  return Object.keys(ANATOMY_MODELS);
}

module.exports = { ANATOMY_MODELS, getModelUrl, getAvailableModels };
