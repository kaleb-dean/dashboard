import { useState, useEffect, FormEvent, useRef } from 'react'
import { supabase } from '@/app/utils/supabase'
import { ArrowRightIcon } from '@heroicons/react/24/outline';

export default function Messaging() {
    interface IMessage {
    sender: string,
    content: string,
  }
  const [messages, setMessages] = useState<IMessage[]>([])
  const [text, setText] = useState<string>('')
  const [user, setUser] = useState<string>('guest')
  const [lastUser, setLastUser] = useState<string>('')
  const [changeUser, setChangeUser] = useState<boolean>(false)
  
  const onMessageChange = (content: string) => setText(content)
  const onSenderChange = (u: string) => {
    setUser(u)
  }
  const onSend = (e: FormEvent) => {
    e.preventDefault()
    const m: IMessage = {
      sender: user,
      content: text,
    }
    setMessages([...messages, m])
    setText('')
  }

  const onSetUser = () => {
    setMessages(messages.map(m => {
      if (m.sender === lastUser) m.sender = user
      return m
    }))
    
    setChangeUser(false)
    setLastUser(user)
  }

  const fetchMessages = () => {
    fetch('/json/messages.json')
    .then(async (response) => response.json())
    .then(data => setMessages(data))
  }
  useEffect(() => {
    fetchMessages()
  }, [])

  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth'})
  }, [messages.length])

  return (
    <article className='messaging'>
      <h2 className='text-blue-500'>Direct Messaging <span className="sender"><UpdateUser changeUser={changeUser} onSenderChange={onSenderChange} user={user} onSetUser={onSetUser} setChangeUser={setChangeUser} setMessages={setMessages} /></span></h2>
      <section className="messages">
        { messages.map((m: IMessage) => {
          if (m.sender === user) {
            return <li key={messages.indexOf(m)} className='bg-blue-500 sent'>{m.content}</li>
          }
          return <li key={messages.indexOf(m)} className='message'><span>{m.sender}</span> {m.content}</li> 
        })}

        <div ref={messagesEndRef} />
      </section>
      <form onSubmit={(e) => onSend(e)} className="messaging flex rounded-lg bg-blue-400">
        <input value={text || ''} onChange={(e) => onMessageChange(e.target.value)} />
        <button className='pr-8 text-white'>send</button>
      </form>
    </article>
  )
}

function UpdateUser({ onSenderChange, changeUser, user, onSetUser, setChangeUser, setMessages }: { onSenderChange: Function, changeUser: boolean, user: string, onSetUser: Function, setChangeUser: Function, setMessages: Function }) {
  if (changeUser) return (
    <form className='user' onSubmit={() => onSetUser()}>
      <input className='user' value={user || ''} onChange={(e) => setTimeout(onSenderChange(e.target.value), 100)} />
      <button className='user rounded-lg bg-blue-400 pr-4 pl-4 text-white'><ArrowRightIcon className="w-5 md:w-6" /></button>
    </form>
  )
  return (
    <section className="controls">
      <button onClick={() => setChangeUser(true)} className="set-user text-blue-500 hover:text-blue-300">message as {user}</button>
      <button onClick={() => setMessages([])}>clear</button>
    </section>
  )
}