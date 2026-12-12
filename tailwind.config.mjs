/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Apple DESIGN.md Surface & Ink Tokens
        'gallery-white': '#ffffff',
        'studio-mist': '#f5f5f7',
        'paper-frost': '#fafafc',
        'hairline-silver': '#d6d6d6',
        'control-gray': '#e6e6e8',
        ink: '#1d1d1f',
        slate: '#707070',
        'slate-muted': '#6e6e73',
        steel: '#86868b',
        'apple-blue': '#0066cc',
        'pricing-blue': '#0071e3',
        'launch-orange': '#b64400',

        // Mercy Church-Inspired Warm Community Accents
        'warm-linen': '#f7f4ef',
        'warm-sand': '#ede7de',
        'warm-sage': '#4a5d4e',
        'warm-amber': '#9a5b25',
      },
      fontFamily: {
        display: [
          '"SF Pro Display"',
          '"Plus Jakarta Sans"',
          '"Inter"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        sans: [
          '"SF Pro Text"',
          '"Inter"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      fontSize: {
        'global-nav': ['12px', { lineHeight: '1', letterSpacing: '-0.12px', fontWeight: '400' }],
        'compact-control': ['12px', { lineHeight: '1.33', letterSpacing: '-0.12px', fontWeight: '400' }],
        'body-small': ['14px', { lineHeight: '1.29', letterSpacing: '-0.224px', fontWeight: '400' }],
        body: ['17px', { lineHeight: '1.47', letterSpacing: '-0.374px', fontWeight: '400' }],
        'feature-copy': ['17px', { lineHeight: '1.24', letterSpacing: '-0.374px', fontWeight: '400' }],
        'product-nav-title': ['19px', { lineHeight: '1.21', letterSpacing: '0.228px', fontWeight: '600' }],
        'product-kicker': ['21px', { lineHeight: '1.2', letterSpacing: '0.231px', fontWeight: '600' }],
        'feature-heading': ['40px', { lineHeight: '1.08', letterSpacing: '0px', fontWeight: '600' }],
        'hero-display': ['80px', { lineHeight: '1.05', letterSpacing: '-1.2px', fontWeight: '600' }],
      },
      borderRadius: {
        card: '28px',
        media: '28px',
        link: '10px',
        pill: '36px',
        nav: '20px',
        input: '980px',
      },
      spacing: {
        section: '90px',
        card: '28px',
        element: '20px',
      },
      boxShadow: {
        subtle: 'rgb(230, 230, 232) 0px 0px 0px 1px',
        'subtle-2': 'rgb(134, 134, 139) 0px 0px 0px 1px',
      },
    },
  },
  plugins: [],
};
