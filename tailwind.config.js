/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00FF88",    // BOOSTONIX green
        dark: "#18181B",       // Deep dark background
      },
      fontFamily: {
        firacode: ['"Fira Code"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'sans-serif'],
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            color: theme('colors.white'),
            fontFamily: theme('fontFamily.sans').join(','),
            h1: {
              color: theme('colors.primary'),
              fontWeight: '900',
              fontFamily: theme('fontFamily.heading').join(','),
              letterSpacing: '-0.03em',
            },
            h2: {
              color: theme('colors.primary'),
              fontWeight: '800',
              fontFamily: theme('fontFamily.heading').join(','),
              letterSpacing: '-0.02em',
            },
            h3: {
              color: theme('colors.primary'),
              fontWeight: '700',
              fontFamily: theme('fontFamily.heading').join(','),
            },
            p: {
              color: theme('colors.white'),
              fontSize: '1.43rem',
              lineHeight: '1.8',
              marginBottom: '1.1em',
            },
            strong: { color: theme('colors.primary'), fontWeight: 'bold' },
            blockquote: {
              borderLeft: `4px solid ${theme('colors.primary')}`,
              color: theme('colors.primary'),
              fontStyle: 'italic',
              background: theme('colors.dark'),
              paddingLeft: '1em',
            },
            code: {
              color: theme('colors.primary'),
              background: '#222c22',
              padding: '2px 6px',
              borderRadius: '6px',
              fontSize: '0.98em',
            },
            pre: {
              color: '#aaffcc',
              background: '#141F2B',
              padding: '1em',
              borderRadius: '12px',
              fontSize: '0.95em',
            },
            ul: { paddingLeft: '1.35em', fontSize: '1.43rem'},
            ol: { paddingLeft: '1.35em', fontSize: '1.43rem' },
            a: {
              color: theme('colors.primary'),
              textDecoration: 'underline',
              fontWeight: '600',
              '&:hover': { color: '#00FFDE', borderRadius: '4px', transition: 'all .2s' }
            },
            img: {
              borderRadius: '1.1em',
              boxShadow: '0 6px 32px #00FF8880',
              margin: '1.5em auto',
              display: 'block',
              maxHeight: '400px',
              objectFit: 'cover',
            },
          },
        },
        invert: {
          css: {
            color: theme('colors.white'),
            backgroundColor: theme('colors.dark'),
          }
        },

        boostonix: {
          css: {
            color: theme('colors.white'),
            fontFamily: theme('fontFamily.sans').join(','),
            h1: {
              color: theme('colors.primary'),
              fontWeight: '900',
              fontFamily: theme('fontFamily.heading').join(','),
            },
            h2: {
              color: theme('colors.primary'),
              fontWeight: '800',
              fontFamily: theme('fontFamily.heading').join(','),
            },
            h3: {
              color: theme('colors.primary'),
              fontWeight: '700',
              fontFamily: theme('fontFamily.heading').join(','),
            },
            p: {
              color: theme('colors.white'),
              fontSize: '1.00rem',
              lineHeight: '1.8',
              marginBottom: '1.1em',
            },
            strong: { color: theme('colors.primary'), fontWeight: 'bold' },
            blockquote: {
              borderLeft: `4px solid ${theme('colors.primary')}`,
              color: theme('colors.primary'),
              fontStyle: 'italic',
              background: theme('colors.dark'),
              paddingLeft: '1em',
            },
            code: {
              color: theme('colors.primary'),
              background: '#222c22',
              padding: '2px 6px',
              borderRadius: '6px',
              fontSize: '0.98em',
            },
            pre: {
              color: '#aaffcc',
              background: '#141F2B',
              padding: '1em',
              borderRadius: '12px',
              fontSize: '0.95em',
            },
            ul: { paddingLeft: '1.35em', fontSize: '1.00rem',},
            ol: { paddingLeft: '1.35em', fontSize: '1.00rem',},
            a: {
              color: theme('colors.primary'),
              textDecoration: 'underline',
              fontWeight: '600',
              '&:hover': {
                color: '#00FFDE',
                // background: theme('colors.primary'),
                borderRadius: '4px',
                transition: 'all .2s'
              }
            },
            img: {
              borderRadius: '1.1em',
              boxShadow: '0 6px 32px #00FF8880',
              margin: '1.5em auto',
              display: 'block',
              maxHeight: '400px',
              objectFit: 'cover',
            },
          },
        },

      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    // You can add more plugins here
  ],
};