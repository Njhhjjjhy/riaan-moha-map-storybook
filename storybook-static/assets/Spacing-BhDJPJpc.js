import{j as e,M as l}from"./blocks-yo-MLa4c.js";import{useMDXComponents as s}from"./index-CfTqfN2b.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-OBkJSqe_.js";import"./index-D4Hk3hMM.js";const o=()=>{const r=[{name:"0",value:"0px",calc:"Zero"},{name:"1",value:"8px",calc:"Base minimum"},{name:"2",value:"12px",calc:"+4px"},{name:"3",value:"16px",calc:"+4px"},{name:"4",value:"20px",calc:"+4px"},{name:"5",value:"24px",calc:"+4px"},{name:"6",value:"32px",calc:"+8px section"},{name:"7",value:"40px",calc:"+8px"},{name:"8",value:"48px",calc:"+8px"},{name:"10",value:"64px",calc:"Large"},{name:"12",value:"80px",calc:"Page-level"},{name:"16",value:"128px",calc:"Maximum"}];return e.jsx("div",{style:{marginTop:"24px"},children:r.map(n=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"80px 80px 100px 1fr",alignItems:"center",padding:"12px 0",borderBottom:"1px solid var(--color-neutral-100)"},children:[e.jsxs("code",{style:{fontFamily:"monospace",fontSize:"14px",color:"var(--color-neutral-600)"},children:["space-",n.name]}),e.jsx("span",{style:{fontSize:"14px",color:"var(--color-neutral-700)",fontWeight:500},children:n.value}),e.jsx("span",{style:{fontSize:"12px",color:"var(--color-neutral-400)"},children:n.calc}),e.jsx("div",{style:{width:n.value,height:"24px",backgroundColor:"var(--color-amber-400)",borderRadius:"4px"}})]},n.name))})},p=()=>{const r=[{name:"xxs",value:"8px",use:"Minimum meaningful spacing"},{name:"xs",value:"12px",use:"Small gaps between related items"},{name:"s",value:"16px",use:"Default component padding"},{name:"md",value:"20px",use:"Medium spacing between elements"},{name:"l",value:"24px",use:"Standard section padding"},{name:"xl",value:"32px",use:"Large section spacing"},{name:"xxl",value:"40px",use:"Extra large spacing"},{name:"3xl",value:"48px",use:"Major section breaks"},{name:"4xl",value:"64px",use:"Page-level spacing"},{name:"5xl",value:"80px",use:"Maximum spacing"}];return e.jsx("div",{style:{marginTop:"24px"},children:r.map(n=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"100px 80px 200px 1fr",alignItems:"center",padding:"16px 0",borderBottom:"1px solid var(--color-neutral-100)"},children:[e.jsx("code",{style:{fontFamily:"monospace",fontSize:"14px",color:"var(--color-blue-600)",fontWeight:600},children:n.name}),e.jsx("span",{style:{fontSize:"14px",color:"var(--color-neutral-700)",fontWeight:500},children:n.value}),e.jsx("span",{style:{fontSize:"14px",color:"var(--color-neutral-500)"},children:n.use}),e.jsx("div",{style:{width:n.value,height:"24px",backgroundColor:"var(--color-blue-400)",borderRadius:"4px"}})]},n.name))})};function i(r){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",p:"p",pre:"pre",...s(),...r.components};return e.jsxs(e.Fragment,{children:[`
`,`
`,e.jsx(l,{title:"Foundations/Spacing"}),`
`,e.jsx(n.h1,{id:"spacing",children:"Spacing"}),`
`,e.jsx(n.p,{children:"A consistent spacing system creates visual harmony and rhythm. Our desktop-optimized scale provides comfortable, breathable interfaces."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"spacing-scale",children:"Spacing scale"}),`
`,e.jsx(n.p,{children:"Desktop-optimized with 8px base and 4px fine-tuning increments."}),`
`,`
`,e.jsx(o,{}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"semantic-spacing-tokens",children:"Semantic spacing tokens"}),`
`,e.jsx(n.p,{children:"Named tokens for common use cases."}),`
`,`
`,e.jsx(p,{}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"visual-reference",children:"Visual reference"}),`
`,e.jsx("div",{style:{marginTop:"24px",padding:"24px",backgroundColor:"var(--color-neutral-50)",borderRadius:"8px"},children:e.jsx("div",{style:{display:"flex",alignItems:"flex-end",gap:"8px",flexWrap:"wrap"},children:[8,12,16,20,24,32,40,48,64,80,128].map(a=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:`${a}px`,height:`${a}px`,backgroundColor:"var(--color-amber-400)",borderRadius:"4px",marginBottom:"8px"}}),e.jsx("code",{style:{fontSize:"10px",color:"var(--color-neutral-500)"},children:a})]},a))})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"component-spacing",children:"Component spacing"}),`
`,e.jsx(n.p,{children:"Common spacing patterns for UI components."}),`
`,e.jsx(n.h3,{id:"button-padding",children:"Button padding"}),`
`,e.jsxs("div",{style:{display:"flex",gap:"16px",marginTop:"16px",flexWrap:"wrap"},children:[e.jsx("div",{style:{padding:"8px 16px",backgroundColor:"var(--color-amber-400)",borderRadius:"4px",fontSize:"14px"},children:"SM: 8px 16px"}),e.jsx("div",{style:{padding:"16px 24px",backgroundColor:"var(--color-amber-400)",borderRadius:"4px",fontSize:"16px"},children:"MD: 16px 24px"}),e.jsx("div",{style:{padding:"24px 32px",backgroundColor:"var(--color-amber-400)",borderRadius:"4px",fontSize:"18px"},children:"LG: 24px 32px"})]}),`
`,e.jsx(n.h3,{id:"card-padding",children:"Card padding"}),`
`,e.jsxs("div",{style:{display:"flex",gap:"24px",marginTop:"24px",flexWrap:"wrap"},children:[e.jsxs("div",{style:{padding:"16px",backgroundColor:"white",borderRadius:"8px",border:"1px solid var(--color-neutral-200)",width:"150px"},children:[e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-500)"},children:"Small"}),e.jsx("div",{style:{fontSize:"14px",fontWeight:500},children:"16px padding"})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"white",borderRadius:"8px",border:"1px solid var(--color-neutral-200)",width:"180px"},children:[e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-500)"},children:"Medium"}),e.jsx("div",{style:{fontSize:"14px",fontWeight:500},children:"24px padding"})]}),e.jsxs("div",{style:{padding:"32px",backgroundColor:"white",borderRadius:"8px",border:"1px solid var(--color-neutral-200)",width:"200px"},children:[e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-500)"},children:"Large"}),e.jsx("div",{style:{fontSize:"14px",fontWeight:500},children:"32px padding"})]})]}),`
`,e.jsx(n.h3,{id:"stack-spacing-vertical-rhythm",children:"Stack spacing (vertical rhythm)"}),`
`,e.jsxs("div",{style:{marginTop:"24px",padding:"24px",backgroundColor:"white",borderRadius:"8px",border:"1px solid var(--color-neutral-200)",maxWidth:"400px"},children:[e.jsx("div",{style:{padding:"12px",backgroundColor:"var(--color-neutral-100)",borderRadius:"4px",marginBottom:"8px"},children:"Item 1"}),e.jsx("div",{style:{padding:"12px",backgroundColor:"var(--color-neutral-100)",borderRadius:"4px",marginBottom:"8px"},children:"Item 2"}),e.jsx("div",{style:{padding:"12px",backgroundColor:"var(--color-neutral-100)",borderRadius:"4px",marginBottom:"8px"},children:"Item 3"}),e.jsx("div",{style:{padding:"12px",backgroundColor:"var(--color-neutral-100)",borderRadius:"4px"},children:"Item 4"}),e.jsx("div",{style:{marginTop:"16px",fontSize:"12px",color:"var(--color-neutral-500)",textAlign:"center"},children:"Stack with 8px gap"})]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"usage-guidelines",children:"Usage guidelines"}),`
`,e.jsx(n.h3,{id:"css-custom-properties",children:"CSS custom properties"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`/* Raw spacing values (8px base + 4px fine-tuning) */
var(--space-0)     /* 0px */
var(--space-1)     /* 8px - base minimum */
var(--space-2)     /* 12px */
var(--space-3)     /* 16px */
var(--space-4)     /* 20px */
var(--space-5)     /* 24px */
var(--space-6)     /* 32px - section level */
var(--space-7)     /* 40px */
var(--space-8)     /* 48px */
var(--space-10)    /* 64px */
var(--space-12)    /* 80px */
var(--space-16)    /* 128px */

/* Semantic tokens */
var(--spacing-xxs)   /* 8px */
var(--spacing-xs)    /* 12px */
var(--spacing-s)     /* 16px */
var(--spacing-md)    /* 20px */
var(--spacing-l)     /* 24px */
var(--spacing-xl)    /* 32px */
var(--spacing-xxl)   /* 40px */
var(--spacing-3xl)   /* 48px */
var(--spacing-4xl)   /* 64px */
var(--spacing-5xl)   /* 80px */
`})}),`
`,e.jsx(n.h3,{id:"typescript-import",children:"TypeScript import"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { space, spacing, componentSpacing } from '../src/tokens';

// Raw values
space[1]                     // '8px' - base minimum
space[2]                     // '12px'
space[3]                     // '16px'
space[5]                     // '24px'
space[6]                     // '32px'

// Semantic tokens
spacing.xxs                  // '8px'
spacing.s                    // '16px'
spacing.xl                   // '32px'

// Component-specific
componentSpacing.cardPaddingMd    // '24px'
componentSpacing.buttonPaddingLg  // '16px 24px'
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"best-practices",children:"Best practices"}),`
`,e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px",marginTop:"24px"},children:[e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-green-50)",borderRadius:"8px",borderLeft:"4px solid var(--color-green-500)"},children:[e.jsx("strong",{style:{color:"var(--color-green-700)"},children:"Do"}),e.jsxs("ul",{style:{margin:"12px 0 0 0",paddingLeft:"20px",color:"var(--color-neutral-700)"},children:[e.jsx("li",{children:"Use semantic tokens for consistency"}),e.jsx("li",{children:"Maintain consistent vertical rhythm"}),e.jsx("li",{children:"Group related items with tighter spacing"}),e.jsx("li",{children:"Use larger spacing between sections"})]})]}),e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-orange-50)",borderRadius:"8px",borderLeft:"4px solid var(--color-interaction-error)"},children:[e.jsx("strong",{style:{color:"var(--color-interaction-error)"},children:"Don't"}),e.jsxs("ul",{style:{margin:"12px 0 0 0",paddingLeft:"20px",color:"var(--color-neutral-700)"},children:[e.jsx("li",{children:"Use arbitrary pixel values"}),e.jsx("li",{children:"Mix different spacing scales"}),e.jsx("li",{children:"Overcrowd elements without breathing room"}),e.jsx("li",{children:"Use the same spacing everywhere"})]})]})]})]})}function m(r={}){const{wrapper:n}={...s(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(i,{...r})}):i(r)}export{p as SemanticSpacing,o as SpacingScale,m as default};
