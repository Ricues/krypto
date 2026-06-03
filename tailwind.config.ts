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
        dark: {
          900: '#0F1117',
          800: '#151821',
          700: '#1A1E2A',
          600: '#222738',
        },
        brand: {
          green: '#00C16A',
          teal: '#00E0B8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-brand': 'linear-gradient(135deg, #00C16A 0%, #00E0B8 100%)',
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(0, 193, 106, 0.3)',
        'glow-teal': '0 0 20px rgba(0, 224, 184, 0.3)',
      },
    },
  },
  plugins: [],
};

export default config;
