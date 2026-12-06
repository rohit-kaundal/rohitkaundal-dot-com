/** @type {import('tailwindcss').Config} */

/*
 * Palette derived from a Rahu-in-Aquarius / Shatabhisha / 9th-house reading.
 *
 *   rahu.*    Shadow planet, no body — eclipse tones. The void the site sits in.
 *   varuna.*  Shatabhisha's deity (cosmic waters, oaths, binding law) and the
 *             nakshatra's traditional aquamarine. Primary accent, and the colour
 *             of an "allowed" signal in the lab instruments.
 *   saturn.*  Aquarius' ruler — steel blue-grey. Structure, distance, rigor.
 *             Carries secondary and body-adjacent text.
 *   dharma    9th house = Jupiter's natural home. Gold, reserved for doctrine
 *             moments only. Never decorative.
 *   signal    Instrument amber: live status, "escalated", work in progress.
 *   alarm     Instrument red: "blocked", non-compliant. Status labels only.
 *
 * The games world (/games, World 02) has its own light: the dhuni fire at
 * night on the cremation ground in Aghori: The Path Beyond.
 *   ash.*     Night ground, warm black. Backgrounds of the games world.
 *   ember.*   Firelight. Primary accent of the games world.
 *   bone      Ash-white text in the games world.
 *   river     The river in Smashan Bhoomi. Cool counter-accent, sparingly.
 */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rahu: {
          void: '#05070C',
          abyss: '#0A0E16',
          deep: '#111726',
          border: '#1B2333',
          hover: '#151C2B',
        },
        varuna: {
          DEFAULT: '#3FC5C9',
          bright: '#6FE0E0',
          deep: '#1B7F86',
        },
        saturn: {
          DEFAULT: '#8494B0',
          dim: '#5E6C86',
        },
        dharma: '#C9A76A',
        signal: '#E8A33D',
        alarm: '#E5484D',
        veil: '#E7EBF2',
        ash: {
          void: '#0B0907',
          deep: '#14100C',
          raise: '#1C1611',
          border: '#2C231B',
        },
        ember: {
          DEFAULT: '#E8823A',
          bright: '#F5A766',
          deep: '#9A4A1C',
        },
        bone: '#EDE4D3',
        river: '#4E9AA6',
      },
      fontFamily: {
        sans: ['Space Grotesk', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
      },
      letterSpacing: {
        doctrine: '0.24em',
      },
    },
  },
  plugins: [],
}
