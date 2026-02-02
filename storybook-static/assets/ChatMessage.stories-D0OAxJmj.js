import{R as e}from"./iframe-OBkJSqe_.js";import{C as o}from"./ChatMessage-ZcvvyN4f.js";import"./preload-helper-PPVm8Dsz.js";import"./MarkdownText-B_GCO4bE.js";const m={title:"Components/Chat/ChatMessage",component:o,parameters:{layout:"padded",docs:{description:{component:"A chat message bubble component supporting user and assistant roles, markdown content, and action options."}}},tags:["autodocs"],argTypes:{onAction:{action:"onAction"}},args:{message:{id:"1",role:"assistant",content:"This is an **assistant** message with a [link](https://example.com).",timestamp:new Date}}},t={render:({...a})=>e.createElement("div",{style:{maxWidth:480}},e.createElement(o,{...a}))},n={args:{message:{id:"2",role:"user",content:"What are the land prices near TSMC?",timestamp:new Date}},render:({...a})=>e.createElement("div",{style:{maxWidth:480}},e.createElement(o,{...a}))},s={args:{message:{id:"3",role:"assistant",content:"I can show you several data layers. Which would you like to see?",timestamp:new Date,options:[{label:"Show traffic",action:{type:"set_layer",payload:"traffic"}},{label:"Show employment",action:{type:"set_layer",payload:"employment"}},{label:"Pan to Kikuyo",action:{type:"pan_to",payload:"kikuyo"}}]}},render:({...a})=>e.createElement("div",{style:{maxWidth:480}},e.createElement(o,{...a}))};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: ({
    ...args
  }) => {
    return <div style={{
      maxWidth: 480
    }}>
        <ChatMessage {...args} />
      </div>;
  }
}`,...t.parameters?.docs?.source},description:{story:"The default playground for the ChatMessage component.",...t.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    message: {
      id: '2',
      role: 'user',
      content: 'What are the land prices near TSMC?',
      timestamp: new Date()
    }
  },
  render: ({
    ...args
  }) => <div style={{
    maxWidth: 480
  }}>
      <ChatMessage {...args} />
    </div>
}`,...n.parameters?.docs?.source},description:{story:"A message from the user.",...n.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    message: {
      id: '3',
      role: 'assistant',
      content: 'I can show you several data layers. Which would you like to see?',
      timestamp: new Date(),
      options: [{
        label: 'Show traffic',
        action: {
          type: 'set_layer',
          payload: 'traffic'
        }
      }, {
        label: 'Show employment',
        action: {
          type: 'set_layer',
          payload: 'employment'
        }
      }, {
        label: 'Pan to Kikuyo',
        action: {
          type: 'pan_to',
          payload: 'kikuyo'
        }
      }]
    }
  },
  render: ({
    ...args
  }) => <div style={{
    maxWidth: 480
  }}>
      <ChatMessage {...args} />
    </div>
}`,...s.parameters?.docs?.source},description:{story:"An assistant message with action options.",...s.parameters?.docs?.description}}};const p=["Playground","UserMessage","WithOptions"];export{t as Playground,n as UserMessage,s as WithOptions,p as __namedExportsOrder,m as default};
