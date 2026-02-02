import{j as e,M as i}from"./blocks-yo-MLa4c.js";import{useMDXComponents as s}from"./index-CfTqfN2b.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-OBkJSqe_.js";import"./index-D4Hk3hMM.js";function n(o){const r={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",p:"p",pre:"pre",strong:"strong",...s(),...o.components};return e.jsxs(e.Fragment,{children:[`
`,`
`,e.jsx(i,{title:"Foundations/Shadows"}),`
`,e.jsx(r.h1,{id:"shadows",children:"Shadows"}),`
`,e.jsx(r.p,{children:"Shadows create depth, hierarchy, and focus in our interfaces. Our elevation system uses subtle, professional shadows optimized for desktop displays."}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"elevation-scale",children:"Elevation scale"}),`
`,e.jsxs("div",{style:{marginTop:"24px",display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"32px"},children:[e.jsxs("div",{style:{padding:"32px",backgroundColor:"white",borderRadius:"8px",boxShadow:"none",textAlign:"center",border:"1px dashed var(--color-neutral-200)"},children:[e.jsx("div",{style:{fontWeight:600,marginBottom:"8px"},children:"None"}),e.jsx("code",{style:{fontSize:"12px",color:"var(--color-neutral-500)"},children:"shadow-none"})]}),e.jsxs("div",{style:{padding:"32px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 1px 2px 0 rgba(30, 31, 32, 0.1)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:600,marginBottom:"8px"},children:"XS"}),e.jsx("code",{style:{fontSize:"12px",color:"var(--color-neutral-500)"},children:"shadow-xs"}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-400)",marginTop:"8px"},children:"Subtle lift"})]}),e.jsxs("div",{style:{padding:"32px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 1px 3px 0 rgba(30, 31, 32, 0.1), 0 1px 2px -1px rgba(30, 31, 32, 0.1)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:600,marginBottom:"8px"},children:"SM"}),e.jsx("code",{style:{fontSize:"12px",color:"var(--color-neutral-500)"},children:"shadow-sm"}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-400)",marginTop:"8px"},children:"Small elevation"})]})]}),`
`,e.jsxs("div",{style:{marginTop:"32px",display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"32px"},children:[e.jsxs("div",{style:{padding:"32px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 4px 6px -1px rgba(30, 31, 32, 0.15), 0 2px 4px -2px rgba(30, 31, 32, 0.1)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:600,marginBottom:"8px"},children:"MD"}),e.jsx("code",{style:{fontSize:"12px",color:"var(--color-neutral-500)"},children:"shadow-md"}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-400)",marginTop:"8px"},children:"Medium elevation"})]}),e.jsxs("div",{style:{padding:"32px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 10px 15px -3px rgba(30, 31, 32, 0.15), 0 4px 6px -4px rgba(30, 31, 32, 0.1)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:600,marginBottom:"8px"},children:"LG"}),e.jsx("code",{style:{fontSize:"12px",color:"var(--color-neutral-500)"},children:"shadow-lg"}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-400)",marginTop:"8px"},children:"Large elevation"})]}),e.jsxs("div",{style:{padding:"32px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 20px 25px -5px rgba(30, 31, 32, 0.2), 0 8px 10px -6px rgba(30, 31, 32, 0.15)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:600,marginBottom:"8px"},children:"XL"}),e.jsx("code",{style:{fontSize:"12px",color:"var(--color-neutral-500)"},children:"shadow-xl"}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-400)",marginTop:"8px"},children:"Extra large"})]})]}),`
`,e.jsx("div",{style:{marginTop:"32px",display:"flex",justifyContent:"center"},children:e.jsxs("div",{style:{padding:"48px 64px",backgroundColor:"white",borderRadius:"12px",boxShadow:"0 25px 50px -12px rgba(30, 31, 32, 0.2)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:600,marginBottom:"8px"},children:"2XL"}),e.jsx("code",{style:{fontSize:"12px",color:"var(--color-neutral-500)"},children:"shadow-2xl"}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-400)",marginTop:"8px"},children:"Maximum elevation"})]})}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"shadow-values",children:"Shadow values"}),`
`,e.jsxs(r.p,{children:[`| Token | Value | Use Case |
|-------|-------|----------|
| `,e.jsx(r.code,{children:"none"})," | ",e.jsx(r.code,{children:"none"}),` | Flat elements |
| `,e.jsx(r.code,{children:"xs"})," | ",e.jsx(r.code,{children:"0 1px 2px 0 rgba(30,31,32,0.1)"}),` | Cards at rest, subtle lift |
| `,e.jsx(r.code,{children:"sm"})," | ",e.jsx(r.code,{children:"0 1px 3px, 0 1px 2px -1px"}),` | Hover states, dropdowns |
| `,e.jsx(r.code,{children:"md"})," | ",e.jsx(r.code,{children:"0 4px 6px -1px, 0 2px 4px -2px"}),` | Active cards, floating elements |
| `,e.jsx(r.code,{children:"lg"})," | ",e.jsx(r.code,{children:"0 10px 15px -3px, 0 4px 6px -4px"}),` | Modals, popovers |
| `,e.jsx(r.code,{children:"xl"})," | ",e.jsx(r.code,{children:"0 20px 25px -5px, 0 8px 10px -6px"}),` | Dialogs, important overlays |
| `,e.jsx(r.code,{children:"2xl"})," | ",e.jsx(r.code,{children:"0 25px 50px -12px"})," | Critical overlays |"]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"focus-rings",children:"Focus rings"}),`
`,e.jsx(r.p,{children:"Accessible focus indicators for keyboard navigation."}),`
`,e.jsxs("div",{style:{display:"flex",gap:"32px",marginTop:"24px",flexWrap:"wrap"},children:[e.jsxs("div",{style:{padding:"16px 32px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 0 0 2px #FEFEFE, 0 0 0 4px #3B82F6",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:500},children:"Default Focus"}),e.jsx("code",{style:{fontSize:"11px",color:"var(--color-neutral-500)",display:"block",marginTop:"8px"},children:"Blue ring"})]}),e.jsxs("div",{style:{padding:"16px 32px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 0 0 2px #FEFEFE, 0 0 0 4px #D03131",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:500},children:"Error Focus"}),e.jsx("code",{style:{fontSize:"11px",color:"var(--color-neutral-500)",display:"block",marginTop:"8px"},children:"Red ring"})]}),e.jsxs("div",{style:{padding:"16px 32px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 0 0 2px #FEFEFE, 0 0 0 4px #19B64E",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:500},children:"Success Focus"}),e.jsx("code",{style:{fontSize:"11px",color:"var(--color-neutral-500)",display:"block",marginTop:"8px"},children:"Green ring"})]})]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"inner-shadows",children:"Inner shadows"}),`
`,e.jsx(r.p,{children:"For pressed states and inset effects."}),`
`,e.jsxs("div",{style:{display:"flex",gap:"32px",marginTop:"24px"},children:[e.jsxs("div",{style:{padding:"24px 48px",backgroundColor:"var(--color-neutral-100)",borderRadius:"8px",boxShadow:"inset 0 1px 2px 0 rgba(0, 0, 0, 0.05)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:500},children:"Inner SM"}),e.jsx("code",{style:{fontSize:"11px",color:"var(--color-neutral-500)",display:"block",marginTop:"8px"},children:"Subtle inset"})]}),e.jsxs("div",{style:{padding:"24px 48px",backgroundColor:"var(--color-neutral-100)",borderRadius:"8px",boxShadow:"inset 0 2px 4px 0 rgba(0, 0, 0, 0.1)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:500},children:"Inner MD"}),e.jsx("code",{style:{fontSize:"11px",color:"var(--color-neutral-500)",display:"block",marginTop:"8px"},children:"Medium inset"})]})]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"colored-shadows",children:"Colored shadows"}),`
`,e.jsx(r.p,{children:"For special emphasis and brand highlights."}),`
`,e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"24px",marginTop:"24px"},children:[e.jsxs("div",{style:{padding:"24px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 4px 14px 0 rgba(251, 185, 49, 0.25)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:500,color:"var(--color-amber-700)"},children:"Amber"}),e.jsx("code",{style:{fontSize:"10px",color:"var(--color-neutral-500)",display:"block",marginTop:"8px"},children:"Brand glow"})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 4px 14px 0 rgba(59, 130, 246, 0.25)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:500,color:"var(--color-blue-700)"},children:"Blue"}),e.jsx("code",{style:{fontSize:"10px",color:"var(--color-neutral-500)",display:"block",marginTop:"8px"},children:"Interactive"})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 4px 14px 0 rgba(25, 182, 78, 0.25)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:500,color:"var(--color-green-700)"},children:"Green"}),e.jsx("code",{style:{fontSize:"10px",color:"var(--color-neutral-500)",display:"block",marginTop:"8px"},children:"Success"})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"white",borderRadius:"8px",boxShadow:"0 4px 14px 0 rgba(208, 49, 49, 0.25)",textAlign:"center"},children:[e.jsx("div",{style:{fontWeight:500,color:"var(--color-interaction-error)"},children:"Error"}),e.jsx("code",{style:{fontSize:"10px",color:"var(--color-neutral-500)",display:"block",marginTop:"8px"},children:"Error state"})]})]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"usage-guidelines",children:"Usage guidelines"}),`
`,e.jsx(r.h3,{id:"css-custom-properties",children:"CSS custom properties"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-css",children:`/* Elevation shadows */
var(--shadow-xs)
var(--shadow-sm)
var(--shadow-md)
var(--shadow-lg)
var(--shadow-xl)
var(--shadow-2xl)

/* Focus rings */
var(--focus-ring-default)
var(--focus-ring-error)
var(--focus-ring-success)
`})}),`
`,e.jsx(r.h3,{id:"typescript-import",children:"TypeScript import"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-tsx",children:`import { shadows, shadow, focusRing, coloredShadow } from '../src/tokens';

// Elevation shadows
shadow.md      // '0 4px 6px -1px rgba(30, 31, 32, 0.15)...'
shadow.lg      // '0 10px 15px -3px...'

// Focus rings
focusRing.default    // '0 0 0 2px #FEFEFE, 0 0 0 4px #3B82F6'

// Colored shadows
coloredShadow.amber  // '0 4px 14px 0 rgba(251, 185, 49, 0.25)'
`})}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"elevation-guidelines",children:"Elevation guidelines"}),`
`,e.jsxs(r.p,{children:[`| Elevation | Use Case | Example Components |
|-----------|----------|-------------------|
| `,e.jsx(r.strong,{children:"0"}),` | Flat, inline | Text, dividers |
| `,e.jsx(r.strong,{children:"1"}),` (xs) | Resting cards | Cards, tiles |
| `,e.jsx(r.strong,{children:"2"}),` (sm) | Hover states | Hovered cards, dropdowns |
| `,e.jsx(r.strong,{children:"3"}),` (md) | Floating | Tooltips, popovers |
| `,e.jsx(r.strong,{children:"4"}),` (lg) | Raised | Modals, sheets |
| `,e.jsx(r.strong,{children:"5"})," (xl-2xl) | Overlay | Dialogs, critical modals |"]})]})}function c(o={}){const{wrapper:r}={...s(),...o.components};return r?e.jsx(r,{...o,children:e.jsx(n,{...o})}):n(o)}export{c as default};
