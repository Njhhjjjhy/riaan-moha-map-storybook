import{R as s}from"./iframe-OBkJSqe_.js";import{C as r}from"./ChatEmpty-CCA3-aDH.js";import"./preload-helper-PPVm8Dsz.js";const o=[{id:"1",question:"What are land prices near TSMC?"},{id:"2",question:"Show traffic patterns"},{id:"3",question:"How is the rail commute?"},{id:"4",question:"What government plans affect the area?"}],c={title:"Components/Chat/ChatEmpty",component:r,parameters:{layout:"centered",docs:{description:{component:"Empty state displayed in the chat panel when no messages exist. Shows a title, subtitle, and optional default question chips."}}},tags:["autodocs"],argTypes:{title:{control:"text"},subtitle:{control:"text"},onQuestionClick:{action:"onQuestionClick"}},args:{questions:o}},e={render:({...n})=>s.createElement("div",{style:{width:360,height:400}},s.createElement(r,{...n}))},t={args:{questions:[]},render:({...n})=>s.createElement("div",{style:{width:360,height:400}},s.createElement(r,{...n}))};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: ({
    ...args
  }) => {
    return <div style={{
      width: 360,
      height: 400
    }}>
        <ChatEmpty {...args} />
      </div>;
  }
}`,...e.parameters?.docs?.source},description:{story:"The default playground for the ChatEmpty component.",...e.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    questions: []
  },
  render: ({
    ...args
  }) => <div style={{
    width: 360,
    height: 400
  }}>
      <ChatEmpty {...args} />
    </div>
}`,...t.parameters?.docs?.source},description:{story:"Without any default questions.",...t.parameters?.docs?.description}}};const p=["Playground","NoQuestions"];export{t as NoQuestions,e as Playground,p as __namedExportsOrder,c as default};
