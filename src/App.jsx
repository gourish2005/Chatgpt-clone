import { useEffect, useRef, useState } from 'react'
import gptLogo from './assets/chatgpt.svg'
import addbtn from './assets/add-30.png'
import msgicon from './assets/message.svg'
import Home from './assets/home.svg'
import rocket from './assets/rocket.svg'
import saved from './assets/bookmark.svg'
import send from './assets/send.svg'
import gpticon from './assets/chatgptLogo.svg'
import usericon from './assets/user-icon.png'
  import { sendMsgToOpenAI } from './openai.jsx';



import './App.css'

function App() {
  const msgEnd=useRef(null);
const [input,setInput]=useState("");
const  [messages,setMessages]=useState([{
  text:"hello,I am chatgpt ",
  isBot:true,
}
]);

useEffect(()=>{
  msgEnd.current.scrollIntoView();
},[messages])

const handleQuery= async(e)=>{
  const text=e.target.value;
  
  setMessages([
    ...messages,
    {text, isBot:false}
   ]);

  const res=await sendMsgToOpenAI(input);
  setMessages([...messages,{
    text,isBot:false},
    {text:res,isBot:true}
  ])

}

const handleSend = async()=>{
  const text=input;
  setInput('');
  setMessages([
    ...messages,
    {text, isBot:false}
   ]);

  const res=await sendMsgToOpenAI(input);
  setMessages([...messages,{
    text,isBot:false},
    {text:res,isBot:true}
  ])
}
const handleEnter= async(e)=>{
  if(e.key === 'Enter')  await handleSend();
}


  return (<div className="app">
    <div className="sidebar">
      <div className="upperside">
        <div className="uppersidetop"><img className='logo' src={gptLogo} alt="logo" /><span className='brand'>ChatGpt</span>
        
        </div>
        <div className="uppersidebottom">
          <button onClick={()=>{window.location.reload}} className="midbtn"><img src={addbtn} alt="addbtn" className="addbtn" />New Chat</button>
          <button className="query" onClick={handleQuery}  value={"What is programming?"}><img src={msgicon} alt="msg" />What is programming?</button>
            <button className="query" onClick={handleQuery} value={"How to use an Api?"}><img src={msgicon} alt="msg" />What is programming?</button>
        </div>
      
      </div>

      <div className="lowerside">
        <div className="listitems"><img src={Home} alt="" className="listitemsimg" />Home</div>
         <div className="listitems"><img src={saved} alt="" className="listitemsimg" />Saved</div>
          <div className="listitems"><img src={rocket} alt="" className="listitemsimg" />Upgrade To Pro</div>
      </div>
    </div>

    <div className="main">
      <div className="chats">
        
         {messages.map((message,i)=>
        <div key={i} className={message.isBot?"chat bot":"chat"}>
          <img src={message.isBot?gpticon:usericon} className='chatimg' alt="" /><p className="txt">{message.text}</p>
        </div>
         )}
         <div ref={msgEnd}/>
      </div>
      <div className="chatfooter"><div className="inp"><input type="text" placeholder='Send a message' value={input} onKeyDown={handleEnter} onChange={(e)=>setInput(e.target.value)}/><button className="send" onClick={handleSend}><img src={send} alt="" /></button></div>
    </div>
    <p className='last'>By messaging ChatGPT, you agree to our Terms and have read our Privacy Policy. See Cookie Preferences.</p></div>
  </div>
 
    
  )
}

export default App;

