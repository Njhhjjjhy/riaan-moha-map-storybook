import{j as n,M as o}from"./blocks-yo-MLa4c.js";import{useMDXComponents as r}from"./index-CfTqfN2b.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-OBkJSqe_.js";import"./index-D4Hk3hMM.js";function i(e){const s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...r(),...e.components};return n.jsxs(n.Fragment,{children:[`
`,`
`,n.jsx(o,{title:"Introduction"}),`
`,n.jsx(s.h1,{id:"moha-map-design-system",children:"Moha Map Design System"}),`
`,n.jsx(s.p,{children:"Welcome to the Moha Map Design System — a comprehensive guide to the visual language, components, and patterns that power the Moha Map application."}),`
`,n.jsx(s.h2,{id:"purpose",children:"Purpose"}),`
`,n.jsx(s.p,{children:"This design system serves as the single source of truth for:"}),`
`,n.jsxs(s.ul,{children:[`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"Visual consistency"})," across all interfaces"]}),`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"Design tokens"})," for colors, typography, spacing, and motion"]}),`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"Accessibility standards"})," ensuring inclusive design"]}),`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"Component documentation"})," for developers and designers"]}),`
`]}),`
`,n.jsx(s.h2,{id:"getting-started",children:"Getting started"}),`
`,n.jsx(s.h3,{id:"for-designers",children:"For designers"}),`
`,n.jsxs(s.p,{children:["Browse the ",n.jsx(s.strong,{children:"Foundations"})," section to understand our core design principles:"]}),`
`,n.jsxs(s.ol,{children:[`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"Color"})," — Our palette including brand colors, interaction states, and semantic meanings"]}),`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"Typography"})," — Font families, type scale, and text styles"]}),`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"Spacing"})," — Consistent spacing system for layouts and components"]}),`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"Shadows"})," — Elevation system for depth and hierarchy"]}),`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"Motion"})," — Animation principles and timing"]}),`
`]}),`
`,n.jsx(s.h3,{id:"for-developers",children:"For developers"}),`
`,n.jsx(s.p,{children:"Design tokens are available as:"}),`
`,n.jsxs(s.ul,{children:[`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"TypeScript objects"})," — Import from ",n.jsx(s.code,{children:"src/tokens"})]}),`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"CSS custom properties"})," — Available globally via ",n.jsx(s.code,{children:"src/styles/global.css"})]}),`
`]}),`
`,n.jsx(s.pre,{children:n.jsx(s.code,{className:"language-tsx",children:`// TypeScript usage
import { colors, typography, spacing } from '../src/tokens';

// CSS custom properties
.button {
  color: var(--color-text-primary);
  font-family: var(--font-family-heading);
  padding: var(--spacing-s) var(--spacing-md);
}
`})}),`
`,n.jsx(s.h2,{id:"design-principles",children:"Design principles"}),`
`,n.jsx(s.p,{children:"Our design system is built on these core principles:"}),`
`,n.jsxs(s.p,{children:[`| Principle | Description |
|-----------|-------------|
| `,n.jsx(s.strong,{children:"Clarity"}),` | Information is presented clearly and without ambiguity |
| `,n.jsx(s.strong,{children:"Consistency"}),` | Familiar patterns and behaviors across the application |
| `,n.jsx(s.strong,{children:"Accessibility"}),` | Designed for everyone, following WCAG 2.1 AA standards |
| `,n.jsx(s.strong,{children:"Desktop-first"})," | Optimized for desktop experiences with larger screens |"]}),`
`,n.jsx(s.h2,{id:"technology-stack",children:"Technology stack"}),`
`,n.jsxs(s.ul,{children:[`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"React"})," — Component library"]}),`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"TypeScript"})," — Type-safe tokens and components"]}),`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"Storybook"})," — Documentation and component playground"]}),`
`,n.jsxs(s.li,{children:[n.jsx(s.strong,{children:"CSS Custom Properties"})," — Themeable design tokens"]}),`
`]}),`
`,n.jsx(s.hr,{}),`
`,n.jsx(s.h2,{id:"quick-links",children:"Quick links"}),`
`,n.jsxs(s.ul,{children:[`
`,n.jsx(s.li,{children:n.jsx(s.a,{href:"/docs/foundations-color--docs",children:"Color Palette"})}),`
`,n.jsx(s.li,{children:n.jsx(s.a,{href:"/docs/foundations-typography--docs",children:"Typography"})}),`
`,n.jsx(s.li,{children:n.jsx(s.a,{href:"/docs/foundations-spacing--docs",children:"Spacing"})}),`
`,n.jsx(s.li,{children:n.jsx(s.a,{href:"/docs/guidelines-design-principles--docs",children:"Design Principles"})}),`
`,n.jsx(s.li,{children:n.jsx(s.a,{href:"/docs/guidelines-accessibility--docs",children:"Accessibility"})}),`
`]}),`
`,n.jsx(s.hr,{}),`
`,n.jsxs("div",{style:{marginTop:"48px",padding:"24px",backgroundColor:"var(--color-amber-50)",borderRadius:"8px",borderLeft:"4px solid var(--color-brand-amber)"},children:[n.jsx("strong",{children:"Version 1.0.0"}),n.jsx("p",{style:{margin:"8px 0 0 0",color:"var(--color-neutral-700)"},children:n.jsx(s.p,{children:"Moha Map Design System — Light mode only"})})]})]})}function h(e={}){const{wrapper:s}={...r(),...e.components};return s?n.jsx(s,{...e,children:n.jsx(i,{...e})}):i(e)}export{h as default};
