import { clamp, ORGAN_MODEL_MAP, getBioDigitalUrl } from '../utils/biodigital';

describe('UploadReport Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('clamp utility', () => {
    it('should clamp values correctly', () => {
      expect(clamp(5, 1, 10)).toBe(5);
      expect(clamp(0, 1, 10)).toBe(1);
      expect(clamp(15, 1, 10)).toBe(10);
    });
  });

  describe('ORGAN_MODEL_MAP', () => {
    it('should have correct mappings for all required organs', () => {
      expect(ORGAN_MODEL_MAP.brain).toEqual({ id: '5SVl' });
      expect(ORGAN_MODEL_MAP.lungs).toEqual({ id: '5SVq', uaid: 'Ls9V3' });
      expect(ORGAN_MODEL_MAP.heart).toEqual({ id: '5SVp', uaid: 'Ls9V9' });
      expect(ORGAN_MODEL_MAP.stomach).toEqual({ id: '5SVt', uaid: 'Ls9Up' });
      expect(ORGAN_MODEL_MAP.pancreas).toEqual({ id: '5SVs', uaid: 'Ls9WD' });
      expect(ORGAN_MODEL_MAP.liver).toEqual({ id: '5SVo', uaid: 'Ls9VB' });
      expect(ORGAN_MODEL_MAP.kidneys).toEqual({ be: '2M1S' });
    });
  });

  describe('getBioDigitalUrl', () => {
    it('should return null for unknown organs', () => {
      expect(getBioDigitalUrl('invalid_organ')).toBeNull();
    });

    it('should build url with uaid and without dk for organs having uaid (e.g. lungs)', () => {
      const url = getBioDigitalUrl('lungs');
      expect(url).toContain('id=5SVq');
      expect(url).toContain('uaid=Ls9V3');
      expect(url).not.toContain('dk=');
      expect(url).toContain('paid=o_121d18fd');
    });

    it('should build url with dk and without uaid for organs without uaid (e.g. brain) using default key', () => {
      const url = getBioDigitalUrl('brain');
      expect(url).toContain('id=5SVl');
      expect(url).not.toContain('uaid=');
      expect(url).toContain('dk=c1763b3660adf0fb4f7ffbbc5030d0cf9d17275a');
      expect(url).toContain('paid=o_121d18fd');
    });

    it('should respect custom API key overrides from localStorage for organs without uaid', () => {
      localStorage.setItem('biodigital_api_key', 'test_api_key_override_123');
      const url = getBioDigitalUrl('brain');
      expect(url).toContain('id=5SVl');
      expect(url).toContain('dk=test_api_key_override_123');
    });
  });
});
