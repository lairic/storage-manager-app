/* QuikStor Manager App — Design tokens: typography
 *
 * The design uses two families:
 *   - Poppins  → data, labels, badges, button text, metric values
 *   - Satoshi  → display, headings, body, captions
 *
 * Poppins is loaded at runtime via @expo-google-fonts/poppins.
 * Satoshi is NOT distributed with the handoff (the README references
 * ../fonts/Satoshi-*.otf but no files were provided). Per the handoff's own
 * React Native fallback note, Satoshi falls back to the platform system font
 * (SF Pro on iOS / Roboto on Android). To enable real Satoshi later, drop the
 * .otf files into assets/fonts, register them in App.tsx's useFonts call, and
 * set the FF.satoshi* values to the loaded family names.
 */

export const FF = {
  poppinsRegular: 'Poppins_400Regular',
  poppinsMedium: 'Poppins_500Medium',
  poppinsSemiBold: 'Poppins_600SemiBold',
  poppinsBold: 'Poppins_700Bold',
  // Satoshi -> system font fallback (undefined fontFamily). Pair with fontWeight.
  satoshi: undefined as string | undefined,
} as const;

/* The Poppins families bundled (keys map to @expo-google-fonts/poppins exports). */
export const POPPINS_FONTS = {
  Poppins_400Regular: require('@expo-google-fonts/poppins/400Regular/Poppins_400Regular.ttf'),
  Poppins_500Medium: require('@expo-google-fonts/poppins/500Medium/Poppins_500Medium.ttf'),
  Poppins_600SemiBold: require('@expo-google-fonts/poppins/600SemiBold/Poppins_600SemiBold.ttf'),
  Poppins_700Bold: require('@expo-google-fonts/poppins/700Bold/Poppins_700Bold.ttf'),
};

type SatoshiWeight = '400' | '500' | '600' | '700';

/* Satoshi helper — returns a style fragment using the system font + the given
 * weight, so callers read like the design ("Satoshi Bold 17px"). */
export function satoshi(
  weight: SatoshiWeight = '400'
): { fontFamily: string | undefined; fontWeight: SatoshiWeight } {
  return { fontFamily: FF.satoshi, fontWeight: weight };
}
