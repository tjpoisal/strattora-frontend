import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}','./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#2D2D2D',
        gold: '#D4AF37',
        silver: '#C0C0C0',
        'rose-gold': '#B76E79',
        'pastel-pink': '#FFE5E5',
        'pastel-lavender': '#E6E6FA',
        'pastel-mint': '#E0F4F4',
        'pastel-peach': '#FFE5D0'
      },
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      backdropBlur: { xs: '2px' }
    }
  },
  plugins: []
}
export default config
