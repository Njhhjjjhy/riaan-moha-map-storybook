import{R as n}from"./iframe-OBkJSqe_.js";import{C as r}from"./ChatInput-DugQp1T3.js";import"./preload-helper-PPVm8Dsz.js";const i={title:"Components/Chat/ChatInput",component:r,parameters:{layout:"padded",docs:{description:{component:"A chat text input with a send button. Supports Enter to send and disabled/loading states."}}},tags:["autodocs"],argTypes:{isLoading:{control:"boolean"},placeholder:{control:"text"},onSend:{action:"onSend"}},args:{isLoading:!1,placeholder:"Ask about Kumamoto..."}},e={render:({...a})=>n.createElement("div",{style:{maxWidth:480}},n.createElement(r,{...a}))},t={args:{isLoading:!0},render:({...a})=>n.createElement("div",{style:{maxWidth:480}},n.createElement(r,{...a}))};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: ({
    ...args
  }) => {
    return <div style={{
      maxWidth: 480
    }}>
        <ChatInput {...args} />
      </div>;
  }
}`,...e.parameters?.docs?.source},description:{story:"The default playground for the ChatInput component.",...e.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true
  },
  render: ({
    ...args
  }) => <div style={{
    maxWidth: 480
  }}>
      <ChatInput {...args} />
    </div>
}`,...t.parameters?.docs?.source},description:{story:"Input in loading/sending state.",...t.parameters?.docs?.description}}};const c=["Playground","Loading"];export{t as Loading,e as Playground,c as __namedExportsOrder,i as default};
