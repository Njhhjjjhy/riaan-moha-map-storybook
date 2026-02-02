import{r as g,R as e}from"./iframe-OBkJSqe_.js";import{C as v}from"./ChatMessage-ZcvvyN4f.js";import{C as E}from"./ChatInput-DugQp1T3.js";import{C as M}from"./ChatEmpty-CCA3-aDH.js";import"./preload-helper-PPVm8Dsz.js";import"./MarkdownText-B_GCO4bE.js";const s=g.forwardRef(({messages:t,isLoading:o=!1,defaultQuestions:a=[],onSendMessage:C,onDefaultQuestionClick:d,onMessageAction:h,inputPlaceholder:w},i)=>{const f=g.useRef(null),r=e.useMemo(()=>{const n=new Set(t.filter(c=>c.role==="user").map(c=>c.content.toLowerCase()));return a.filter(c=>!n.has(c.question.toLowerCase()))},[t,a]);return g.useEffect(()=>{f.current?.scrollIntoView({behavior:"smooth"})},[t]),e.createElement("div",{ref:i,className:"chat-container"},e.createElement("div",{className:"chat-container__messages"},t.length===0?e.createElement(M,{questions:a,onQuestionClick:d}):e.createElement(e.Fragment,null,e.createElement("div",{className:"chat-container__message-list"},t.map(n=>e.createElement(v,{key:n.id,message:n,onAction:h}))),o&&e.createElement("div",{className:"chat-container__loading"},e.createElement("span",{className:"chat-container__loading-dot"}),e.createElement("span",{className:"chat-container__loading-dot"}),e.createElement("span",{className:"chat-container__loading-dot"})),r.length>0&&!o&&e.createElement("div",{className:"chat-container__suggestions"},r.map(n=>e.createElement("button",{key:n.id,onClick:()=>d?.(n),className:"chat-container__suggestion-btn"},n.question)))),e.createElement("div",{ref:f})),e.createElement("div",{className:"chat-container__input-area"},e.createElement(E,{isLoading:o,placeholder:w,onSend:C})))});s.displayName="ChatContainer";s.__docgenInfo={description:"",methods:[],displayName:"ChatContainer",props:{messages:{required:!0,tsType:{name:"Array",elements:[{name:"ChatMessageData"}],raw:"ChatMessageData[]"},description:"Array of chat messages to display"},isLoading:{required:!1,tsType:{name:"boolean"},description:"Whether a message is currently being sent/loading",defaultValue:{value:"false",computed:!1}},defaultQuestions:{required:!1,tsType:{name:"Array",elements:[{name:"DefaultQuestion"}],raw:"DefaultQuestion[]"},description:"Default questions to display as chips (shown in empty state and as remaining questions)",defaultValue:{value:"[]",computed:!1}},onSendMessage:{required:!1,tsType:{name:"signature",type:"function",raw:"(message: string) => void",signature:{arguments:[{type:{name:"string"},name:"message"}],return:{name:"void"}}},description:"Callback when a message is sent via the input"},onDefaultQuestionClick:{required:!1,tsType:{name:"signature",type:"function",raw:"(question: DefaultQuestion) => void",signature:{arguments:[{type:{name:"DefaultQuestion"},name:"question"}],return:{name:"void"}}},description:"Callback when a default question chip is clicked"},onMessageAction:{required:!1,tsType:{name:"signature",type:"function",raw:"(type: ChatAction['type'], payload?: string) => void",signature:{arguments:[{type:{name:"ChatAction['type']",raw:"ChatAction['type']"},name:"type"},{type:{name:"string"},name:"payload"}],return:{name:"void"}}},description:"Callback when an action option in a message is clicked"},inputPlaceholder:{required:!1,tsType:{name:"string"},description:"Placeholder text for the chat input"}}};const y=[{id:"1",question:"What are land prices near TSMC?"},{id:"2",question:"Show traffic patterns"},{id:"3",question:"How is the rail commute?"},{id:"4",question:"What government plans affect the area?"}],b=[{id:"msg-1",role:"user",content:"What are land prices near TSMC?",timestamp:new Date},{id:"msg-2",role:"assistant",content:"Land prices near **TSMC Fab 1** in Kikuyo have risen significantly. The average price per tsubo is around **¥350,000**, representing a **+12% YoY** increase. Properties within 5km of the factory have seen the strongest appreciation.",timestamp:new Date},{id:"msg-3",role:"user",content:"How is the rail commute?",timestamp:new Date},{id:"msg-4",role:"assistant",content:"The main rail line is the **JR Hohi Line**, connecting Kumamoto Station to Ozu and Kikuyo areas. Average commute time is about **25 minutes** from Ozu Station.",timestamp:new Date}],T={title:"Components/Chat/ChatContainer",component:s,parameters:{layout:"centered",docs:{description:{component:"The main chat container that composes ChatMessage, ChatInput, and ChatEmpty. Displays message history, a loading indicator, remaining default question chips, and a text input."}}},tags:["autodocs"],argTypes:{isLoading:{control:"boolean"},inputPlaceholder:{control:"text"},onSendMessage:{action:"onSendMessage"},onDefaultQuestionClick:{action:"onDefaultQuestionClick"},onMessageAction:{action:"onMessageAction"}},args:{messages:b,defaultQuestions:y,isLoading:!1}},l={render:({...t})=>e.createElement("div",{style:{width:400,height:600,border:"1px solid #ddd",borderRadius:12}},e.createElement(s,{...t}))},m={args:{messages:[],defaultQuestions:y},render:({...t})=>e.createElement("div",{style:{width:400,height:600,border:"1px solid #ddd",borderRadius:12}},e.createElement(s,{...t}))},u={args:{messages:[{id:"msg-1",role:"user",content:"What are land prices near TSMC?",timestamp:new Date}],isLoading:!0,defaultQuestions:y},render:({...t})=>e.createElement("div",{style:{width:400,height:600,border:"1px solid #ddd",borderRadius:12}},e.createElement(s,{...t}))},p={args:{defaultQuestions:y},render:({defaultQuestions:t})=>{const[o,a]=g.useState([]),[C,d]=g.useState(!1),h=i=>{const f={id:`msg-${Date.now()}`,role:"user",content:i,timestamp:new Date};a(r=>[...r,f]),d(!0),setTimeout(()=>{const r={id:`msg-${Date.now()+1}`,role:"assistant",content:`You asked: **${i}**. This is a simulated response.`,timestamp:new Date};a(n=>[...n,r]),d(!1)},1500)},w=i=>{h(i.question)};return e.createElement("div",{style:{width:400,height:600,border:"1px solid #ddd",borderRadius:12}},e.createElement(s,{messages:o,isLoading:C,defaultQuestions:t,onSendMessage:h,onDefaultQuestionClick:w}))}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: ({
    ...args
  }) => {
    return <div style={{
      width: 400,
      height: 600,
      border: '1px solid #ddd',
      borderRadius: 12
    }}>
        <ChatContainer {...args} />
      </div>;
  }
}`,...l.parameters?.docs?.source},description:{story:`The default playground for the ChatContainer component.
Use the controls below to explore different configurations.`,...l.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    messages: [],
    defaultQuestions: sampleQuestions
  },
  render: ({
    ...args
  }) => <div style={{
    width: 400,
    height: 600,
    border: '1px solid #ddd',
    borderRadius: 12
  }}>
      <ChatContainer {...args} />
    </div>
}`,...m.parameters?.docs?.source},description:{story:"Empty state with no messages — shows the ChatEmpty component.",...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    messages: [{
      id: 'msg-1',
      role: 'user',
      content: 'What are land prices near TSMC?',
      timestamp: new Date()
    }],
    isLoading: true,
    defaultQuestions: sampleQuestions
  },
  render: ({
    ...args
  }) => <div style={{
    width: 400,
    height: 600,
    border: '1px solid #ddd',
    borderRadius: 12
  }}>
      <ChatContainer {...args} />
    </div>
}`,...u.parameters?.docs?.source},description:{story:"Shows the loading indicator after the last message.",...u.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    defaultQuestions: sampleQuestions
  },
  render: ({
    defaultQuestions: dqs
  }) => {
    const [messages, setMessages] = useState<ChatMessageData[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const handleSend = (text: string) => {
      const userMsg: ChatMessageData = {
        id: \`msg-\${Date.now()}\`,
        role: 'user',
        content: text,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, userMsg]);
      setIsLoading(true);
      setTimeout(() => {
        const assistantMsg: ChatMessageData = {
          id: \`msg-\${Date.now() + 1}\`,
          role: 'assistant',
          content: \`You asked: **\${text}**. This is a simulated response.\`,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, assistantMsg]);
        setIsLoading(false);
      }, 1500);
    };
    const handleQuestionClick = (q: {
      id: string;
      question: string;
    }) => {
      handleSend(q.question);
    };
    return <div style={{
      width: 400,
      height: 600,
      border: '1px solid #ddd',
      borderRadius: 12
    }}>
        <ChatContainer messages={messages} isLoading={isLoading} defaultQuestions={dqs} onSendMessage={handleSend} onDefaultQuestionClick={handleQuestionClick} />
      </div>;
  }
}`,...p.parameters?.docs?.source},description:{story:"Interactive demo with local state to simulate sending messages.",...p.parameters?.docs?.description}}};const x=["Playground","Empty","Loading","Interactive"];export{m as Empty,p as Interactive,u as Loading,l as Playground,x as __namedExportsOrder,T as default};
