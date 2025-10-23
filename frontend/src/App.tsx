import { useEffect, useRef, useState } from 'react'
import './index.css'

function App() {

const [messages,setMessage] =useState("hi there");
const wsRef = useRef();

useEffect(()=>{
    const ws = new WebSocket("http://localhost:8080")
    ws.onmessage=(event)=>{
      setMessage(m=>[...m,event.data])
    }
    wsRef.current = ws;
    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: "join",
        payload: {
          roomId: "red"
        }
      }))
    }
  })

  return (
    <div className='w-screen h-screen bg-black'>
      <br /><br />
      <div className='h-[95vh]'>
        {messages.map(message =>
        <div className='m-8'>
            <span className='bg-white rounded text-black p-4 '>{message}</span>
        </div>)}
      </div>
      <div className='w-full bg-white flex p-4'><input id='message' className='flex-1' type='text'></input></div>
      <button onClick={()=>{
        const message = document.getElementById("message")?.value;
        wsRef.current.send(JSON.stringify({
          type: "chat",
          payload: {
            message:message
          }
        }))
      }} className='bg-purple-300 '>Send message</button>
    </div>
  )
}

export default App
