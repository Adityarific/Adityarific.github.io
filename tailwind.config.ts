import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { red: '#f23b24', amber: '#f0a81c', blue: '#1530d0', ink: '#161616' },
        night: '#1b1b1d',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Anton', 'Impact', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
        mono: ['ui-monospace', 'Menlo', 'Consolas', 'monospace'],
      },
      transitionTimingFunction: {
        wipe: 'cubic-bezier(.76,0,.24,1)',
        roll: 'cubic-bezier(.7,0,.2,1)',
        pop: 'cubic-bezier(.2,.9,.2,1)',
      },
      keyframes: {
        spin360: { to: { transform: 'rotate(360deg)' } },
        eq: { '50%': { height: '16px' } },
        dots: { '0%,100%': { opacity: '.15' }, '40%': { opacity: '1' } },
        marquee: { to: { transform: 'translateX(-25%)' } },
        lineFlow: { to: { strokeDashoffset: '-1' } },
        rise: { from: { opacity: '0', transform: 'translateY(12px)' } },
        pulseDot: { '50%': { transform: 'scale(.55)', opacity: '.5' } },
        float: { '50%': { transform: 'translateY(-10px)' } },
        fadeIn: { from: { opacity: '0' } },
        gradientShift: { to: { backgroundPosition: '300% 0' } },
        swoosh: {
          '0%': { strokeDashoffset: '1', opacity: '1' },
          '60%': { strokeDashoffset: '0', opacity: '1' },
          '100%': { strokeDashoffset: '-1', opacity: '0' },
        },
      },
      animation: {
        spin360: 'spin360 6s linear infinite',
        eq: 'eq 1s ease-in-out infinite',
        dots: 'dots 1.2s infinite',
        marquee: 'marquee 60s linear infinite',
        lineFlow: 'lineFlow 9s linear infinite',
        rise: 'rise .7s cubic-bezier(.2,.9,.2,1) both',
        pulseDot: 'pulseDot 1.2s ease-in-out infinite',
        float: 'float 5.5s ease-in-out infinite',
        fadeIn: 'fadeIn .6s both',
        gradientShift: 'gradientShift 7s linear infinite',
        swoosh: 'swoosh 1.6s .25s cubic-bezier(.6,0,.3,1) forwards',
      },
    },
  },
  plugins: [],
}

export default config
