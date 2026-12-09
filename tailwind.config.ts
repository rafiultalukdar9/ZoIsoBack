import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'
import { baseStyles, screens } from './tailwind.base'

// Styling is expressed as Tailwind utilities in the components. Element-level rules, :root
// variables and keyframes from the original stylesheets are registered here as Tailwind base styles.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  corePlugins: { preflight: false },
  theme: { screens },
  plugins: [
    plugin(({ addBase }) => {
      addBase(baseStyles as never)
      addBase({
        html: { scrollBehavior: 'smooth' },
        '@media (prefers-reduced-motion: reduce)': {
          html: { scrollBehavior: 'auto' },
          '*, *::before, *::after': { animationDuration: '0.01ms !important', transitionDuration: '0.01ms !important', animationIterationCount: '1 !important' },
        },
        '@keyframes faqIn': { from: { opacity: '0', transform: 'translateY(-6px)' }, to: { opacity: '1', transform: 'none' } },
        '@keyframes pageIn': { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
      })
    }),
  ],
} satisfies Config
