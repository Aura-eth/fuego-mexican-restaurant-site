import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#B85450',
        secondary: '#2D2D2D',
        accent: '#D4A574',
        surface: '#2A251F',
      },
    },
  },
  plugins: [],
};

export default config;