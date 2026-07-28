/* ==========================================================================
   WILDCUT — design tokens
   Dark, high-contrast, one acid-green hit. Template 4 is a producer brand
   selling direct, not a dispensary, so the palette is the inverse of the
   cream-and-forest chain sites.
   ========================================================================== */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        void:  '#0A0D0B',   // the page — near black with a green cast
        coal:  '#12170F',   // raised surfaces, sections
        smoke: '#1B221C',   // cards
        edge:  '#2A332B',   // hairlines on dark
        acid:  '#A8FF3E',   // the hit — CTAs, highlights, the logo
        leaf:  '#3FBF5A',   // secondary green
        moss:  '#1F6B35',   // deep green blocks
        bone:  '#F3F1E7',   // primary text on dark
        ash:   '#8A9488',   // muted text
        ember: '#FF5A1F',   // heat — sale flags, spice level
        indica:'#9B6BFF',
        sativa:'#FFC93E',
        hybrid:'#A8FF3E'
      },
      fontFamily: {
        sans:    ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Anton"', '"Space Grotesk"', 'sans-serif'],
        mono:    ['"Space Mono"', 'ui-monospace', 'monospace']
      },
      fontSize: { '2xs': ['11px', '16px'] },
      borderRadius: { DEFAULT: '4px', md: '6px', lg: '10px', xl: '14px', '2xl': '20px' },
      boxShadow: {
        glow: '0 0 0 1px rgba(168,255,62,.35), 0 12px 40px -12px rgba(168,255,62,.25)',
        lift: '0 24px 60px -20px rgba(0,0,0,.8)'
      },
      maxWidth: { shell: '1440px' }
    }
  }
};
