import{j as e,M as s}from"./blocks-yo-MLa4c.js";import{useMDXComponents as o}from"./index-CfTqfN2b.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-OBkJSqe_.js";import"./index-D4Hk3hMM.js";function i(n){const r={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",p:"p",pre:"pre",strong:"strong",...o(),...n.components};return e.jsxs(e.Fragment,{children:[`
`,`
`,e.jsx(s,{title:"Foundations/Interaction"}),`
`,e.jsx(r.h1,{id:"interaction",children:"Interaction"}),`
`,e.jsx(r.p,{children:"Interaction patterns define how users engage with the interface. Consistent interactive states create predictable, trustworthy experiences."}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"interactive-states",children:"Interactive states"}),`
`,e.jsxs(r.p,{children:["Every interactive element should communicate its current state. See the ",e.jsx(r.strong,{children:"Components"})," section for specific implementations with correct visual treatments."]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"state-definitions",children:"State definitions"}),`
`,e.jsxs(r.p,{children:[`| State | Description | Visual Treatment |
|-------|-------------|------------------|
| `,e.jsx(r.strong,{children:"Default"}),` | Resting state | Base colors, no effects |
| `,e.jsx(r.strong,{children:"Hover"}),` | Pointer over element | Slightly darker/lighter, subtle shadow |
| `,e.jsx(r.strong,{children:"Active/Pressed"}),` | Currently being clicked | Darker color, inset shadow |
| `,e.jsx(r.strong,{children:"Focus"}),` | Keyboard focus | Focus ring (2px offset, brand color) |
| `,e.jsx(r.strong,{children:"Disabled"}),` | Cannot interact | Muted colors, reduced opacity, cursor: not-allowed |
| `,e.jsx(r.strong,{children:"Loading"})," | Processing action | Spinner or pulse animation |"]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"focus-management",children:"Focus management"}),`
`,e.jsx(r.p,{children:"Accessible focus indicators ensure keyboard users can navigate effectively."}),`
`,e.jsx(r.h3,{id:"focus-ring-specification",children:"Focus ring specification"}),`
`,e.jsxs(r.p,{children:[`| Type | Color | Hex | Usage |
|------|-------|-----|-------|
| `,e.jsx(r.strong,{children:"Default"}),` | Blue | #3B82F6 | Standard keyboard focus |
| `,e.jsx(r.strong,{children:"Error"}),` | Red | #D03131 | Focus on elements in error state |
| `,e.jsx(r.strong,{children:"Success"})," | Green | #19B64E | Focus on elements in success state |"]}),`
`,e.jsx(r.p,{children:"Focus rings use a 2px offset (white gap) followed by a 4px colored ring."}),`
`,e.jsx(r.h3,{id:"focus-ring-css",children:"Focus ring CSS"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-css",children:`/* Default focus style */
:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--color-base-white),
              0 0 0 4px var(--color-blue-500);
}

/* Error state focus */
.input-error:focus-visible {
  box-shadow: 0 0 0 2px var(--color-base-white),
              0 0 0 4px var(--color-interaction-error);
}
`})}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"cursor-states",children:"Cursor states"}),`
`,e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"16px",marginTop:"24px"},children:[e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-neutral-50)",borderRadius:"8px",textAlign:"center",cursor:"pointer"},children:[e.jsx("div",{style:{fontSize:"24px",marginBottom:"8px"},children:"👆"}),e.jsx("code",{style:{fontSize:"12px"},children:"pointer"}),e.jsx("div",{style:{fontSize:"11px",color:"var(--color-neutral-500)",marginTop:"4px"},children:"Clickable"})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-neutral-50)",borderRadius:"8px",textAlign:"center",cursor:"text"},children:[e.jsx("div",{style:{fontSize:"24px",marginBottom:"8px"},children:"📝"}),e.jsx("code",{style:{fontSize:"12px"},children:"text"}),e.jsx("div",{style:{fontSize:"11px",color:"var(--color-neutral-500)",marginTop:"4px"},children:"Editable"})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-neutral-50)",borderRadius:"8px",textAlign:"center",cursor:"not-allowed"},children:[e.jsx("div",{style:{fontSize:"24px",marginBottom:"8px"},children:"🚫"}),e.jsx("code",{style:{fontSize:"12px"},children:"not-allowed"}),e.jsx("div",{style:{fontSize:"11px",color:"var(--color-neutral-500)",marginTop:"4px"},children:"Disabled"})]}),e.jsxs("div",{style:{padding:"24px",backgroundColor:"var(--color-neutral-50)",borderRadius:"8px",textAlign:"center",cursor:"grab"},children:[e.jsx("div",{style:{fontSize:"24px",marginBottom:"8px"},children:"✋"}),e.jsx("code",{style:{fontSize:"12px"},children:"grab"}),e.jsx("div",{style:{fontSize:"11px",color:"var(--color-neutral-500)",marginTop:"4px"},children:"Draggable"})]})]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"clicktap-targets",children:"Click/tap targets"}),`
`,e.jsx(r.p,{children:"Ensure interactive elements are large enough for comfortable interaction."}),`
`,e.jsxs("div",{style:{marginTop:"24px",padding:"24px",backgroundColor:"var(--color-neutral-50)",borderRadius:"8px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"32px"},children:[e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"32px",height:"32px",backgroundColor:"var(--color-neutral-300)",borderRadius:"4px",display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx("span",{style:{fontSize:"10px"},children:"32"})}),e.jsx("div",{style:{fontSize:"11px",color:"var(--color-neutral-500)",marginTop:"8px"},children:"Minimum"})]}),e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"44px",height:"44px",backgroundColor:"var(--color-amber-400)",borderRadius:"4px",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:600},children:e.jsx("span",{style:{fontSize:"12px"},children:"44"})}),e.jsx("div",{style:{fontSize:"11px",color:"var(--color-neutral-500)",marginTop:"8px"},children:"Recommended"})]}),e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"48px",height:"48px",backgroundColor:"var(--color-green-400)",borderRadius:"4px",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:600,color:"white"},children:e.jsx("span",{style:{fontSize:"12px"},children:"48"})}),e.jsx("div",{style:{fontSize:"11px",color:"var(--color-neutral-500)",marginTop:"8px"},children:"Comfortable"})]})]}),e.jsx("div",{style:{marginTop:"16px",fontSize:"14px",color:"var(--color-neutral-600)"},children:e.jsx(r.p,{children:"Target sizes in pixels. WCAG recommends minimum 44x44px for touch targets."})})]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"feedback-patterns",children:"Feedback patterns"}),`
`,e.jsx(r.h3,{id:"loading-states",children:"Loading states"}),`
`,e.jsxs("div",{style:{display:"flex",gap:"32px",marginTop:"24px",alignItems:"center"},children:[e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"32px",height:"32px",border:"3px solid var(--color-neutral-200)",borderTopColor:"var(--color-amber-400)",borderRadius:"50%",animation:"spin 1s linear infinite"}}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-500)",marginTop:"8px"},children:"Spinner"})]}),e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"120px",height:"12px",backgroundColor:"var(--color-neutral-200)",borderRadius:"6px",animation:"pulse 2s ease-in-out infinite"}}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-500)",marginTop:"8px"},children:"Skeleton"})]}),e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"120px",height:"8px",backgroundColor:"var(--color-neutral-200)",borderRadius:"4px",overflow:"hidden"},children:e.jsx("div",{style:{width:"60%",height:"100%",backgroundColor:"var(--color-amber-400)",borderRadius:"4px"}})}),e.jsx("div",{style:{fontSize:"12px",color:"var(--color-neutral-500)",marginTop:"8px"},children:"Progress"})]})]}),`
`,e.jsx(r.h3,{id:"successerror-feedback",children:"Success/error feedback"}),`
`,e.jsxs("div",{style:{display:"flex",gap:"24px",marginTop:"24px"},children:[e.jsxs("div",{style:{padding:"16px 24px",backgroundColor:"var(--color-green-50)",borderRadius:"8px",borderLeft:"4px solid var(--color-interaction-success)",display:"flex",alignItems:"center",gap:"12px"},children:[e.jsx("span",{style:{color:"var(--color-interaction-success)",fontSize:"20px"},children:"✓"}),e.jsx("span",{style:{fontWeight:500},children:"Success message"})]}),e.jsxs("div",{style:{padding:"16px 24px",backgroundColor:"var(--color-orange-50)",borderRadius:"8px",borderLeft:"4px solid var(--color-interaction-error)",display:"flex",alignItems:"center",gap:"12px"},children:[e.jsx("span",{style:{color:"var(--color-interaction-error)",fontSize:"20px"},children:"✕"}),e.jsx("span",{style:{fontWeight:500},children:"Error message"})]})]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"interaction-colors",children:"Interaction colors"}),`
`,e.jsxs(r.p,{children:[`| Color | Hex | Use Case |
|-------|-----|----------|
| `,e.jsx(r.strong,{children:"Error"})," | ",e.jsx(r.code,{children:"#D03131"}),` | Destructive actions, validation errors |
| `,e.jsx(r.strong,{children:"Success"})," | ",e.jsx(r.code,{children:"#19B64E"}),` | Confirmations, positive outcomes |
| `,e.jsx(r.strong,{children:"Disabled"})," | ",e.jsx(r.code,{children:"#8E8F8F"}),` | Inactive/unavailable elements |
| `,e.jsx(r.strong,{children:"Hyperlink"})," | ",e.jsx(r.code,{children:"#1282C0"})," | Text links, navigation |"]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"best-practices",children:"Best practices"}),`
`,e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px",marginTop:"24px"},children:[e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-green-50)",borderRadius:"8px",borderLeft:"4px solid var(--color-green-500)"},children:[e.jsx("strong",{style:{color:"var(--color-green-700)"},children:"Do"}),e.jsxs("ul",{style:{margin:"12px 0 0 0",paddingLeft:"20px",color:"var(--color-neutral-700)",fontSize:"14px"},children:[e.jsx("li",{children:"Provide visible focus states"}),e.jsx("li",{children:"Use consistent state colors"}),e.jsx("li",{children:"Give immediate feedback on actions"}),e.jsx("li",{children:"Make targets at least 44x44px"}),e.jsx("li",{children:"Show loading states for async actions"})]})]}),e.jsxs("div",{style:{padding:"20px",backgroundColor:"var(--color-orange-50)",borderRadius:"8px",borderLeft:"4px solid var(--color-interaction-error)"},children:[e.jsx("strong",{style:{color:"var(--color-interaction-error)"},children:"Don't"}),e.jsxs("ul",{style:{margin:"12px 0 0 0",paddingLeft:"20px",color:"var(--color-neutral-700)",fontSize:"14px"},children:[e.jsx("li",{children:"Remove focus outlines without replacement"}),e.jsx("li",{children:"Use color alone to convey state"}),e.jsx("li",{children:"Leave users uncertain about action results"}),e.jsx("li",{children:"Create tiny click targets"}),e.jsx("li",{children:"Block interactions during loading"})]})]})]})]})}function x(n={}){const{wrapper:r}={...o(),...n.components};return r?e.jsx(r,{...n,children:e.jsx(i,{...n})}):i(n)}export{x as default};
