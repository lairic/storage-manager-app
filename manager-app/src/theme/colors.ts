/* QuikStor Manager App — Design tokens: colors
 * Mirrors the `C` map from the design handoff (shared.jsx). */

export const C = {
  // Brand
  cyan: '#41C1EE', // primary action, active state
  cyanDark: '#1F8AB7', // links, hover
  cyanSoft: '#EBF7FD', // selected backgrounds
  cyanLight: '#D2EEFA', // on dark backgrounds
  inkBlack: '#131C24', // primary text
  indigo: '#221E45', // dark cards, avatar bg
  slate: '#344051', // secondary text

  // Neutrals
  mist: '#F0F2F8', // page background
  white: '#FFFFFF',
  line: '#E4E6EE', // dividers, borders
  lineStrong: '#CFD2DA', // stronger dividers
  mute: '#6B7280', // placeholder, secondary

  // Status
  green: '#15803D',
  greenSoft: '#DCFCE7',
  amber: '#D97706',
  amberSoft: '#FEF9C3',
  orange: '#C2410C',
  orangeSoft: '#FFEDD5',
  red: '#DC2626',
  redSoft: '#FEE2E2',
  violet: '#7C3AED',
  violetSoft: '#EDE9FE',
  teal: '#0F766E',
  tealSoft: '#CCFBF1',
  blue: '#1D4ED8',
  blueSoft: '#DBEAFE',
  gray: '#6B7280',
  graySoft: '#F3F4F6',
  grayDark: '#374151',
} as const;

export type ColorToken = keyof typeof C;

/* Shadow presets (translated to RN elevation + shadow* props). */
export const SHADOW = {
  card: {
    shadowColor: '#131C24',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  sheet: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.18,
    shadowRadius: 40,
    elevation: 16,
  },
} as const;
