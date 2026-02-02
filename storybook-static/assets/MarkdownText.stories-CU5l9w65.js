import{R as a}from"./iframe-OBkJSqe_.js";import{M as r}from"./MarkdownText-B_GCO4bE.js";import"./preload-helper-PPVm8Dsz.js";const l={title:"Components/Chat/MarkdownText",component:r,parameters:{layout:"centered",docs:{description:{component:"A simple markdown renderer for chat messages. Supports **bold** text and [links](url)."}}},tags:["autodocs"],argTypes:{content:{control:"text"},className:{control:"text"}},args:{content:"This is **bold text** and a [link](https://example.com)."}},t={render:({...o})=>a.createElement(r,{...o})},e={args:{content:`First line with **bold** text.
Second line with a [link](https://example.com).
Third line is plain text.`}},n={args:{content:"Just plain text with no formatting at all."}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: ({
    ...args
  }) => {
    return <MarkdownText {...args} />;
  }
}`,...t.parameters?.docs?.source},description:{story:`The default playground for the MarkdownText component.
Use the controls below to explore different configurations.`,...t.parameters?.docs?.description}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    content: 'First line with **bold** text.\\nSecond line with a [link](https://example.com).\\nThird line is plain text.'
  }
}`,...e.parameters?.docs?.source},description:{story:"Multi-line content with bold and links.",...e.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    content: 'Just plain text with no formatting at all.'
  }
}`,...n.parameters?.docs?.source},description:{story:"Plain text with no markdown formatting.",...n.parameters?.docs?.description}}};const d=["Playground","MultiLine","PlainText"];export{e as MultiLine,n as PlainText,t as Playground,d as __namedExportsOrder,l as default};
