import nextConfig from 'eslint-config-next'

const config = [
  {
    ignores: ['node_modules/**', '.next/**'],
  },
  // Spread the official Next.js config (core-web-vitals)
  ...nextConfig,
  {
    files: ['**/*.{js,jsx,ts,tsx,mjs,cjs}'],
    rules: {
      // Project prefers setting state from effects; disable lint rule to avoid false positives
      'react-hooks/set-state-in-effect': 'off',
      // Allow unescaped entities in JSX where appropriate
      'react/no-unescaped-entities': 'off',
      // Allow using <img> in this project
      '@next/next/no-img-element': 'off',
    },
  },
]

export default config
