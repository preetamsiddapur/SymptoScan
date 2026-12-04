// Helper to clamp values
export const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

export const ORGAN_MODEL_MAP = {
  brain: { id: '5SVl' },
  lungs: { id: '5SVq', uaid: 'Ls9V3' },
  heart: { id: '5SVp', uaid: 'Ls9V9' },
  stomach: { id: '5SVt', uaid: 'Ls9Up' },
  pancreas: { id: '5SVs', uaid: 'Ls9WD' },
  liver: { id: '5SVo', uaid: 'Ls9VB' },
  kidneys: { be: '2M1S' }
};

export const getBioDigitalUrl = (organ, condition = '') => {
  let model = ORGAN_MODEL_MAP[organ];
  if (organ === 'pancreas' && condition && condition.toLowerCase().includes('type 1')) {
    model = { id: '5SVr', uaid: 'Ls9W6' };
  }
  if (!model) return null;
  const devKey = localStorage.getItem('biodigital_api_key') || 'c1763b3660adf0fb4f7ffbbc5030d0cf9d17275a';
  
  const BIODIGITAL_BASE = 'https://human.biodigital.com/viewer/';
  const PAID_ID = 'o_121d18fd';
  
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
    'load-rotate=0'
  ].join('&');

  let url = BIODIGITAL_BASE;
  if (model.be) {
    url += `?be=${model.be}&${UI_PARAMS}`;
  } else {
    url += `?id=${model.id}&${UI_PARAMS}`;
  }
  
  if (model.uaid) {
    url += `&uaid=${model.uaid}`;
  } else if (!model.be) {
    url += `&dk=${devKey}`;
  }
  url += `&paid=${PAID_ID}`;
  return url;
};
