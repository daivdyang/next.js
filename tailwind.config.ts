import type { Config } from "tailwindcss";
import colors from 'tailwindcss/colors'
import { fontFamily } from 'tailwindcss/defaultTheme';
import typography from '@tailwindcss/typography'

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    './layouts/**/*.{js,ts,tsx}',
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', ...fontFamily.sans],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: colors.pink,
        heading: colors.blue,
        gray: colors.gray,
      },
      typography: ({ theme }: { theme: (path: string) => string }) => ({
        DEFAULT: {
          css: {
            a: {
              color: theme('colors.primary.500'),
              '&:hover': {
                color: `${theme('colors.primary.600')}`,
              },
              // primary.400 is too light on the gray.100 inline code background
              code: { color: theme('colors.primary.700') },
            },
            'h1,h2': {
              fontWeight: '700',
              letterSpacing: theme('letterSpacing.tight'),
            },
            h3: {
              fontWeight: '600',
            },
            // inline code: a tinted chip so it stands out from the page background
            code: {
              color: theme('colors.indigo.600'),
              backgroundColor: theme('colors.gray.100'),
              padding: '0.15em 0.35em',
              borderRadius: theme('borderRadius.DEFAULT'),
            },
            // the chip replaces the default backtick decoration
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
            // code blocks keep their own background and text color, not the inline chip
            'pre code': {
              color: 'inherit',
              backgroundColor: 'transparent',
              padding: '0',
              borderRadius: '0',
            },
          },
        },
        invert: {
          css: {
            a: {
              color: theme('colors.primary.500'),
              '&:hover': {
                color: `${theme('colors.primary.400')}`,
              },
              code: { color: theme('colors.primary.400') },
            },
            'h1,h2,h3,h4,h5,h6': {
              color: theme('colors.gray.100'),
            },
            // the default translucent black is indistinguishable from the dark page background
            pre: {
              backgroundColor: theme('colors.gray.800'),
              border: `1px solid ${theme('colors.gray.700')}`,
            },
            code: {
              color: theme('colors.indigo.300'),
              backgroundColor: theme('colors.gray.800'),
            },
            // invert rules are more specific than DEFAULT, so repeat the code block reset here
            'pre code': {
              color: 'inherit',
              backgroundColor: 'transparent',
            },
          },
        },
      }),
    },
  },
  plugins: [typography],
};
export default config;
