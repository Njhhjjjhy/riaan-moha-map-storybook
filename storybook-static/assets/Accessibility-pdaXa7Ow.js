import{j as e,M as s}from"./blocks-yo-MLa4c.js";import{useMDXComponents as o}from"./index-CfTqfN2b.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-OBkJSqe_.js";import"./index-D4Hk3hMM.js";function i(n){const r={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...o(),...n.components};return e.jsxs(e.Fragment,{children:[`
`,`
`,e.jsx(s,{title:"Guidelines/Accessibility"}),`
`,e.jsx(r.h1,{id:"accessibility",children:"Accessibility"}),`
`,e.jsx(r.p,{children:"Accessibility ensures everyone can use the Moha Map application effectively. We follow WCAG 2.1 AA standards as our baseline."}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"quick-reference",children:"Quick reference"}),`
`,e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"16px",marginTop:"24px"},children:[e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-blue-50)",borderRadius:"8px",textAlign:"center"},children:[e.jsx("div",{style:{fontSize:"32px",fontWeight:700,color:"var(--color-blue-600)"},children:"4.5:1"}),e.jsx("div",{style:{fontSize:"14px",color:"var(--color-neutral-600)",marginTop:"4px"},children:"Normal text contrast"})]}),e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-blue-50)",borderRadius:"8px",textAlign:"center"},children:[e.jsx("div",{style:{fontSize:"32px",fontWeight:700,color:"var(--color-blue-600)"},children:"3:1"}),e.jsx("div",{style:{fontSize:"14px",color:"var(--color-neutral-600)",marginTop:"4px"},children:"Large text contrast"})]}),e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-blue-50)",borderRadius:"8px",textAlign:"center"},children:[e.jsx("div",{style:{fontSize:"32px",fontWeight:700,color:"var(--color-blue-600)"},children:"44px"}),e.jsx("div",{style:{fontSize:"14px",color:"var(--color-neutral-600)",marginTop:"4px"},children:"Min touch target"})]}),e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-blue-50)",borderRadius:"8px",textAlign:"center"},children:[e.jsx("div",{style:{fontSize:"32px",fontWeight:700,color:"var(--color-blue-600)"},children:"AA"}),e.jsx("div",{style:{fontSize:"14px",color:"var(--color-neutral-600)",marginTop:"4px"},children:"WCAG target level"})]})]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"color-contrast",children:"Color contrast"}),`
`,e.jsx(r.h3,{id:"text-contrast-requirements",children:"Text contrast requirements"}),`
`,e.jsx(r.p,{children:`| Text Type | Minimum Ratio | Example Use |
|-----------|---------------|-------------|
| Normal text (under 18px) | 4.5 to 1 | Body copy, labels |
| Large text (18px bold or 24px+) | 3 to 1 | Headlines, buttons |
| UI components | 3 to 1 | Icons, borders, focus rings |`}),`
`,e.jsx(r.h3,{id:"our-colors-meet-standards",children:"Our colors meet standards"}),`
`,e.jsx("div",{style:{marginTop:"16px"},children:e.jsxs("div",{style:{display:"flex",gap:"16px",flexWrap:"wrap"},children:[e.jsxs("div",{style:{padding:"16px 24px",backgroundColor:"var(--color-base-black)",color:"var(--color-base-white)",borderRadius:"8px"},children:[e.jsx("div",{style:{fontWeight:600},children:"Black on White"}),e.jsx("div",{style:{fontSize:"12px",opacity:.8},children:"Ratio: 17.7:1 ✓"})]}),e.jsxs("div",{style:{padding:"16px 24px",backgroundColor:"var(--color-base-white)",color:"var(--color-neutral-600)",borderRadius:"8px",border:"1px solid var(--color-neutral-200)"},children:[e.jsx("div",{style:{fontWeight:600},children:"Neutral-600 on White"}),e.jsx("div",{style:{fontSize:"12px"},children:"Ratio: 5.7:1 ✓"})]}),e.jsxs("div",{style:{padding:"16px 24px",backgroundColor:"var(--color-amber-400)",color:"var(--color-base-black)",borderRadius:"8px"},children:[e.jsx("div",{style:{fontWeight:600},children:"Black on Amber-400"}),e.jsx("div",{style:{fontSize:"12px"},children:"Ratio: 9.1:1 ✓"})]})]})}),`
`,e.jsx(r.h3,{id:"dont-rely-on-color-alone",children:"Don't rely on color alone"}),`
`,e.jsx(r.p,{children:"Always provide additional visual cues beyond color."}),`
`,e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px",marginTop:"16px"},children:[e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-green-50)",borderRadius:"8px"},children:[e.jsx("strong",{style:{color:"var(--color-green-700)"},children:"Good"}),e.jsxs("div",{style:{marginTop:"12px",display:"flex",gap:"12px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx("span",{style:{color:"var(--color-green-500)"},children:"✓"}),e.jsx("span",{style:{color:"var(--color-green-700)"},children:"Success"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx("span",{style:{color:"var(--color-interaction-error)"},children:"✕"}),e.jsx("span",{style:{color:"var(--color-interaction-error)"},children:"Error"})]})]}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-600)",marginTop:"8px"},children:"Color + icon + text"})]}),e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-orange-50)",borderRadius:"8px"},children:[e.jsx("strong",{style:{color:"var(--color-interaction-error)"},children:"Avoid"}),e.jsxs("div",{style:{marginTop:"12px",display:"flex",gap:"12px"},children:[e.jsx("div",{style:{width:"16px",height:"16px",backgroundColor:"var(--color-green-500)",borderRadius:"50%"}}),e.jsx("div",{style:{width:"16px",height:"16px",backgroundColor:"var(--color-interaction-error)",borderRadius:"50%"}})]}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-600)",marginTop:"8px"},children:"Color only"})]})]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"keyboard-navigation",children:"Keyboard navigation"}),`
`,e.jsx(r.p,{children:"All interactive elements must be accessible via keyboard."}),`
`,e.jsx(r.h3,{id:"focus-order",children:"Focus order"}),`
`,e.jsx(r.p,{children:"Focus should follow a logical, predictable order (typically left-to-right, top-to-bottom)."}),`
`,e.jsx(r.h3,{id:"focus-indicators",children:"Focus indicators"}),`
`,e.jsx(r.p,{children:"All focusable elements need visible focus states. Focus ring specifications:"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Default focus"}),": 2px offset ring in Blue (#3B82F6)"]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Error state focus"}),": 2px offset ring in Red (#D03131)"]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Success state focus"}),": 2px offset ring in Green (#19B64E)"]}),`
`]}),`
`,e.jsxs(r.p,{children:["See the ",e.jsx(r.strong,{children:"Components"})," section for specific button and input focus state implementations."]}),`
`,e.jsx(r.h3,{id:"keyboard-shortcuts",children:"Keyboard shortcuts"}),`
`,e.jsxs(r.p,{children:[`| Key | Action |
|-----|--------|
| `,e.jsx(r.code,{children:"Tab"}),` | Move to next focusable element |
| `,e.jsx(r.code,{children:"Shift + Tab"}),` | Move to previous focusable element |
| `,e.jsx(r.code,{children:"Enter"})," / ",e.jsx(r.code,{children:"Space"}),` | Activate buttons, links |
| `,e.jsx(r.code,{children:"Escape"}),` | Close modals, dismiss dropdowns |
| `,e.jsx(r.code,{children:"Arrow keys"})," | Navigate within components |"]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"screen-readers",children:"Screen readers"}),`
`,e.jsx(r.h3,{id:"semantic-html",children:"Semantic HTML"}),`
`,e.jsx(r.p,{children:"Use proper HTML elements for their intended purpose."}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-html",children:`<!-- Good -->
<button>Save</button>
<nav>...</nav>
<main>...</main>
<h1>Page Title</h1>

<!-- Avoid -->
<div onclick="...">Save</div>
<div class="nav">...</div>
<div class="main">...</div>
<div class="title">Page Title</div>
`})}),`
`,e.jsx(r.h3,{id:"aria-labels",children:"ARIA labels"}),`
`,e.jsx(r.p,{children:"Provide context when visual meaning isn't clear."}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-html",children:`<!-- Icon-only button -->
<button aria-label="Close dialog">
  <CloseIcon />
</button>

<!-- Form field -->
<input
  type="text"
  aria-label="Search properties"
  aria-describedby="search-hint"
/>
<span id="search-hint">Enter address or property ID</span>
`})}),`
`,e.jsx(r.h3,{id:"live-regions",children:"Live regions"}),`
`,e.jsx(r.p,{children:"Announce dynamic content changes."}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-html",children:`<!-- Success message -->
<div role="status" aria-live="polite">
  Property saved successfully
</div>

<!-- Error message -->
<div role="alert" aria-live="assertive">
  Unable to save. Please try again.
</div>
`})}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"motion-and-animation",children:"Motion and animation"}),`
`,e.jsx(r.h3,{id:"reduced-motion",children:"Reduced motion"}),`
`,e.jsx(r.p,{children:"Respect user preferences for reduced motion."}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-css",children:`@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`})}),`
`,e.jsx(r.h3,{id:"animation-guidelines",children:"Animation guidelines"}),`
`,e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px",marginTop:"16px"},children:[e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-green-50)",borderRadius:"8px"},children:[e.jsx("strong",{style:{color:"var(--color-green-700)"},children:"Safe animations"}),e.jsxs("ul",{style:{margin:"12px 0 0 0",paddingLeft:"20px",color:"var(--color-neutral-700)",fontSize:"14px"},children:[e.jsx("li",{children:"Opacity fades"}),e.jsx("li",{children:"Small transforms (<16px movement)"}),e.jsx("li",{children:"Color transitions"}),e.jsx("li",{children:"Scale changes under 10%"})]})]}),e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-orange-50)",borderRadius:"8px"},children:[e.jsx("strong",{style:{color:"var(--color-interaction-error)"},children:"Use caution"}),e.jsxs("ul",{style:{margin:"12px 0 0 0",paddingLeft:"20px",color:"var(--color-neutral-700)",fontSize:"14px"},children:[e.jsx("li",{children:"Parallax effects"}),e.jsx("li",{children:"Auto-playing video"}),e.jsx("li",{children:"Flashing content (>3 flashes/sec)"}),e.jsx("li",{children:"Continuous animations"})]})]})]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"forms",children:"Forms"}),`
`,e.jsx(r.h3,{id:"labels",children:"Labels"}),`
`,e.jsx(r.p,{children:"Every input must have an associated label."}),`
`,e.jsxs("div",{style:{marginTop:"16px",maxWidth:"400px"},children:[e.jsxs("div",{style:{marginBottom:"16px"},children:[e.jsx("label",{style:{display:"block",marginBottom:"6px",fontWeight:500},children:"Property Name"}),e.jsx("input",{type:"text",style:{width:"100%",padding:"12px",border:"1px solid var(--color-neutral-300)",borderRadius:"8px"}})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",marginBottom:"6px",fontWeight:500},children:e.jsxs(r.p,{children:["Price ",e.jsx("span",{style:{color:"var(--color-interaction-error)"},children:"*"})]})}),e.jsx("input",{type:"text",style:{width:"100%",padding:"12px",border:"1px solid var(--color-neutral-300)",borderRadius:"8px"}}),e.jsx("span",{style:{fontSize:"12px",color:"var(--color-neutral-500)",marginTop:"4px",display:"block"},children:e.jsx(r.p,{children:"Enter value in Japanese Yen"})})]})]}),`
`,e.jsx(r.h3,{id:"error-messages",children:"Error Messages"}),`
`,e.jsx(r.p,{children:"Clearly indicate what went wrong and how to fix it."}),`
`,e.jsxs("div",{style:{marginTop:"16px",maxWidth:"400px"},children:[e.jsx("label",{style:{display:"block",marginBottom:"6px",fontWeight:500,color:"var(--color-interaction-error)"},children:e.jsx(r.p,{children:"Email Address"})}),e.jsx("input",{type:"email",value:"invalid-email","aria-invalid":"true","aria-describedby":"email-error",style:{width:"100%",padding:"12px",border:"2px solid var(--color-interaction-error)",borderRadius:"8px"}}),e.jsx("div",{id:"email-error",style:{color:"var(--color-interaction-error)",fontSize:"14px",marginTop:"6px",display:"flex",alignItems:"center",gap:"6px"},children:e.jsxs(r.p,{children:[e.jsx("span",{children:"✕"})," Please enter a valid email address"]})})]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"checklist",children:"Checklist"}),`
`,e.jsx(r.h3,{id:"before-launch",children:"Before launch"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"[ ] All images have alt text"}),`
`,e.jsx(r.li,{children:"[ ] Color contrast meets 4.5:1 minimum"}),`
`,e.jsx(r.li,{children:"[ ] All interactive elements are keyboard accessible"}),`
`,e.jsx(r.li,{children:"[ ] Focus order is logical"}),`
`,e.jsx(r.li,{children:"[ ] Focus indicators are visible"}),`
`,e.jsx(r.li,{children:"[ ] Form fields have labels"}),`
`,e.jsx(r.li,{children:"[ ] Error messages are clear and specific"}),`
`,e.jsx(r.li,{children:"[ ] Animations respect reduced motion preference"}),`
`,e.jsx(r.li,{children:"[ ] Headings follow proper hierarchy (h1 → h2 → h3)"}),`
`,e.jsx(r.li,{children:"[ ] Page has a descriptive title"}),`
`,e.jsx(r.li,{children:"[ ] Language is set on the html element"}),`
`]}),`
`,e.jsx(r.h3,{id:"testing-tools",children:"Testing tools"}),`
`,e.jsxs(r.p,{children:[`| Tool | Purpose |
|------|---------|
| `,e.jsx(r.strong,{children:"axe DevTools"}),` | Automated accessibility testing |
| `,e.jsx(r.strong,{children:"WAVE"}),` | Visual accessibility feedback |
| `,e.jsx(r.strong,{children:"Lighthouse"}),` | Performance and a11y audit |
| `,e.jsx(r.strong,{children:"VoiceOver / NVDA"}),` | Screen reader testing |
| `,e.jsx(r.strong,{children:"Keyboard only"})," | Tab through entire interface |"]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"resources",children:"Resources"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"https://www.w3.org/WAI/WCAG21/quickref/",rel:"nofollow",children:"WCAG 2.1 Guidelines"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"https://webaim.org/resources/contrastchecker/",rel:"nofollow",children:"WebAIM Contrast Checker"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"https://www.a11yproject.com/checklist/",rel:"nofollow",children:"A11y Project Checklist"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"https://inclusivedesignprinciples.org/",rel:"nofollow",children:"Inclusive Design Principles"})}),`
`]})]})}function x(n={}){const{wrapper:r}={...o(),...n.components};return r?e.jsx(r,{...n,children:e.jsx(i,{...n})}):i(n)}export{x as default};
