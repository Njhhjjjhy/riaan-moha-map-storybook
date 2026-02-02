import{j as e,M as s}from"./blocks-yo-MLa4c.js";import{useMDXComponents as i}from"./index-CfTqfN2b.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-OBkJSqe_.js";import"./index-D4Hk3hMM.js";const a=()=>{const r=[{name:"instant",value:"0ms",use:"No animation"},{name:"fastest",value:"75ms",use:"Micro interactions"},{name:"fast",value:"150ms",use:"Quick transitions"},{name:"normal",value:"200ms",use:"Standard transitions"},{name:"slow",value:"300ms",use:"Deliberate transitions"},{name:"slower",value:"500ms",use:"Complex animations"},{name:"slowest",value:"700ms",use:"Dramatic animations"}];return e.jsx("div",{style:{marginTop:"24px"},children:r.map(n=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"100px 80px 200px 1fr",alignItems:"center",padding:"16px 0",borderBottom:"1px solid var(--color-neutral-100)"},children:[e.jsx("code",{style:{fontFamily:"monospace",fontSize:"14px",color:"var(--color-blue-600)",fontWeight:600},children:n.name}),e.jsx("span",{style:{fontSize:"14px",color:"var(--color-neutral-700)",fontWeight:500},children:n.value}),e.jsx("span",{style:{fontSize:"14px",color:"var(--color-neutral-500)"},children:n.use}),e.jsx("div",{style:{height:"8px",backgroundColor:"var(--color-neutral-100)",borderRadius:"4px",overflow:"hidden"},children:e.jsx("div",{style:{width:`${Math.min(parseInt(n.value)/7,100)}%`,height:"100%",backgroundColor:"var(--color-amber-400)",borderRadius:"4px"}})})]},n.name))})},t=()=>{const r=[{name:"linear",value:"linear",desc:"Constant speed"},{name:"ease-in",value:"cubic-bezier(0.4, 0, 1, 1)",desc:"Slow start, for exits"},{name:"ease-out",value:"cubic-bezier(0, 0, 0.2, 1)",desc:"Slow end, for entrances"},{name:"ease-in-out",value:"cubic-bezier(0.4, 0, 0.2, 1)",desc:"Smooth start and end"},{name:"bounce",value:"cubic-bezier(0.34, 1.56, 0.64, 1)",desc:"Spring-like effect"},{name:"emphasized",value:"cubic-bezier(0.2, 0, 0, 1)",desc:"Dramatic ease-out"}];return e.jsxs("div",{style:{marginTop:"24px",display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"16px"},children:[r.map(n=>e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-neutral-50)",borderRadius:"8px",border:"1px solid var(--color-neutral-200)"},children:[e.jsx("div",{style:{fontWeight:600,marginBottom:"4px"},children:n.name}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-500)",marginBottom:"16px"},children:n.desc}),e.jsx("div",{style:{height:"8px",backgroundColor:"var(--color-neutral-200)",borderRadius:"4px",position:"relative",overflow:"hidden"},children:e.jsx("div",{style:{position:"absolute",left:0,top:0,width:"24px",height:"8px",backgroundColor:"var(--color-amber-400)",borderRadius:"4px",animation:`slide 2s ${n.value} infinite`}})})]},n.name)),e.jsx("style",{children:`
        @keyframes slide {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(calc(100% + 40px)); }
        }
      `})]})};function o(r){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",p:"p",pre:"pre",...i(),...r.components};return e.jsxs(e.Fragment,{children:[`
`,`
`,e.jsx(s,{title:"Foundations/Motion"}),`
`,e.jsx(n.h1,{id:"motion",children:"Motion"}),`
`,e.jsx(n.p,{children:"Motion brings interfaces to life, provides feedback, and guides attention. Our motion system prioritizes purpose, performance, and accessibility."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"duration-scale",children:"Duration scale"}),`
`,e.jsx(n.p,{children:"Timing tokens for consistent animation speed."}),`
`,`
`,e.jsx(a,{}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"easing-curves",children:"Easing curves"}),`
`,e.jsx(n.p,{children:"Timing functions that control acceleration and deceleration."}),`
`,`
`,e.jsx(t,{}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"easing-values",children:"Easing values"}),`
`,e.jsxs(n.p,{children:[`| Token | Value | When to Use |
|-------|-------|-------------|
| `,e.jsx(n.code,{children:"linear"})," | ",e.jsx(n.code,{children:"linear"}),` | Progress bars, continuous animations |
| `,e.jsx(n.code,{children:"in"})," | ",e.jsx(n.code,{children:"cubic-bezier(0.4, 0, 1, 1)"}),` | Elements exiting the screen |
| `,e.jsx(n.code,{children:"out"})," | ",e.jsx(n.code,{children:"cubic-bezier(0, 0, 0.2, 1)"}),` | Elements entering the screen |
| `,e.jsx(n.code,{children:"in-out"})," | ",e.jsx(n.code,{children:"cubic-bezier(0.4, 0, 0.2, 1)"}),` | Elements that start and end on screen |
| `,e.jsx(n.code,{children:"bounce"})," | ",e.jsx(n.code,{children:"cubic-bezier(0.34, 1.56, 0.64, 1)"}),` | Playful, attention-grabbing |
| `,e.jsx(n.code,{children:"emphasized"})," | ",e.jsx(n.code,{children:"cubic-bezier(0.2, 0, 0, 1)"})," | Important state changes |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"transition-presets",children:"Transition presets"}),`
`,e.jsx(n.p,{children:"Ready-to-use transition combinations for common interactions."}),`
`,e.jsxs("div",{style:{marginTop:"24px",display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"24px"},children:[e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-neutral-50)",borderRadius:"8px"},children:[e.jsx("code",{style:{fontSize:"14px",color:"var(--color-blue-600)",fontWeight:600},children:"transition-colors"}),e.jsx("p",{style:{fontSize:"14px",color:"var(--color-neutral-600)",margin:"8px 0"},children:"Quick color/opacity changes"}),e.jsx("code",{style:{fontSize:"11px",color:"var(--color-neutral-400)",display:"block"},children:"color, background-color, border-color @ 150ms"})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-neutral-50)",borderRadius:"8px"},children:[e.jsx("code",{style:{fontSize:"14px",color:"var(--color-blue-600)",fontWeight:600},children:"transition-hover"}),e.jsx("p",{style:{fontSize:"14px",color:"var(--color-neutral-600)",margin:"8px 0"},children:"Standard hover effects"}),e.jsx("code",{style:{fontSize:"11px",color:"var(--color-neutral-400)",display:"block"},children:"all @ 150ms ease-out"})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-neutral-50)",borderRadius:"8px"},children:[e.jsx("code",{style:{fontSize:"14px",color:"var(--color-blue-600)",fontWeight:600},children:"transition-transform"}),e.jsx("p",{style:{fontSize:"14px",color:"var(--color-neutral-600)",margin:"8px 0"},children:"Scale, translate, rotate"}),e.jsx("code",{style:{fontSize:"11px",color:"var(--color-neutral-400)",display:"block"},children:"transform @ 200ms ease-out"})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-neutral-50)",borderRadius:"8px"},children:[e.jsx("code",{style:{fontSize:"14px",color:"var(--color-blue-600)",fontWeight:600},children:"transition-modal"}),e.jsx("p",{style:{fontSize:"14px",color:"var(--color-neutral-600)",margin:"8px 0"},children:"Modal/dialog appearance"}),e.jsx("code",{style:{fontSize:"11px",color:"var(--color-neutral-400)",display:"block"},children:"opacity + transform @ 300ms emphasized"})]})]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"usage-guidelines",children:"Usage guidelines"}),`
`,e.jsx(n.h3,{id:"css-custom-properties",children:"CSS custom properties"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`/* Durations */
var(--duration-instant)     /* 0ms */
var(--duration-fastest)     /* 75ms */
var(--duration-fast)        /* 150ms */
var(--duration-normal)      /* 200ms */
var(--duration-slow)        /* 300ms */
var(--duration-slower)      /* 500ms */
var(--duration-slowest)     /* 700ms */

/* Easings */
var(--ease-linear)
var(--ease-in)
var(--ease-out)
var(--ease-in-out)
var(--ease-bounce)
var(--ease-emphasized)

/* Preset transitions */
var(--transition-colors)
var(--transition-hover)
var(--transition-transform)
var(--transition-opacity)
var(--transition-all)
`})}),`
`,e.jsx(n.h3,{id:"typescript-import",children:"TypeScript import"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { motion, duration, easing, transition } from '../src/tokens';

// Durations
duration.fast        // '150ms'
duration.normal      // '200ms'

// Easings
easing.out          // 'cubic-bezier(0, 0, 0.2, 1)'
easing.emphasized   // 'cubic-bezier(0.2, 0, 0, 1)'

// Transitions
transition.hover    // 'all 150ms cubic-bezier(0, 0, 0.2, 1)'
transition.modal    // 'opacity 200ms... transform 300ms...'
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"motion-principles",children:"Motion principles"}),`
`,e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"24px",marginTop:"24px"},children:[e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-amber-50)",borderRadius:"8px",borderLeft:"4px solid var(--color-brand-amber)"},children:[e.jsx("strong",{children:"Purposeful"}),e.jsx("p",{style:{margin:"8px 0 0 0",fontSize:"14px",color:"var(--color-neutral-700)"},children:e.jsx(n.p,{children:"Every animation should have a reason—guide attention, provide feedback, or show relationships."})})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-blue-50)",borderRadius:"8px",borderLeft:"4px solid var(--color-blue-500)"},children:[e.jsx("strong",{children:"Quick"}),e.jsx("p",{style:{margin:"8px 0 0 0",fontSize:"14px",color:"var(--color-neutral-700)"},children:e.jsx(n.p,{children:"Animations should feel responsive. Most UI transitions should be under 300ms."})})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-green-50)",borderRadius:"8px",borderLeft:"4px solid var(--color-green-500)"},children:[e.jsx("strong",{children:"Natural"}),e.jsx("p",{style:{margin:"8px 0 0 0",fontSize:"14px",color:"var(--color-neutral-700)"},children:e.jsx(n.p,{children:"Use easing curves that mimic real-world physics. Avoid linear animations for most UI."})})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-neutral-100)",borderRadius:"8px",borderLeft:"4px solid var(--color-neutral-500)"},children:[e.jsx("strong",{children:"Accessible"}),e.jsx("p",{style:{margin:"8px 0 0 0",fontSize:"14px",color:"var(--color-neutral-700)"},children:e.jsx(n.p,{children:"Respect prefers-reduced-motion. Provide instant alternatives for users who need them."})})]})]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"reduced-motion",children:"Reduced motion"}),`
`,e.jsx(n.p,{children:"Always support users who prefer reduced motion."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`})}),`
`,e.jsx(n.p,{children:"This is automatically included in the global styles."})]})}function x(r={}){const{wrapper:n}={...i(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(o,{...r})}):o(r)}export{a as DurationScale,t as EasingDemo,x as default};
