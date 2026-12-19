import { useState } from 'react';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! 👋 Welcome to YatriMitra AI. How can I help you?'
    }
  ]);
async function handleSend(e) {
  e.preventDefault();

  if (!message.trim()) return;

  const userMessage = message.trim();

  setMessages((prev) => [
    ...prev,
    { sender: 'user', text: userMessage }
  ]);

  setMessage('');

  try {
    const response = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message: userMessage })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Chatbot error');
    }

    setMessages((prev) => [
      ...prev,
      { sender: 'bot', text: data.reply }
    ]);

  } catch (error) {
    setMessages((prev) => [
      ...prev,
      {
        sender: 'bot',
        text: 'Sorry! Unable to connect. Please try again.'
      }
    ]);
  }
}
  return (
    <div style={{
      position: 'fixed',
      bottom: '25px',
      right: '25px',
      zIndex: 10000
    }}>

      {isOpen && (
        <div style={{
          width: '330px',
          height: '430px',
          background: 'white',
          borderRadius: '15px',
          boxShadow: '0 5px 25px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          marginBottom: '12px'
        }}>

          <div style={{
            background: '#12345a',
            color: 'white',
            padding: '16px',
            fontWeight: 'bold'
          }}>
            🤖 YatriMitra AI Assistant
          </div>

          <div style={{
            flex: 1,
            padding: '12px',
            overflowY: 'auto',
            background: '#f8fafc'
          }}>
            {messages.map((msg, index) => (
              <div key={index} style={{
                background: msg.sender === 'user' ? '#dbeafe' : 'white',
                padding: '10px',
                borderRadius: '10px',
                marginBottom: '10px',
                maxWidth: '85%',
                marginLeft: msg.sender === 'user' ? 'auto' : '0'
              }}>
                {msg.text}
              </div>
            ))}
          </div>

          <form
  onSubmit={handleSend}
  style={{ display: 'flex', padding: '10px', gap: '6px' }}
>
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask something..."
              style={{
                flex: 1,
                minWidth: 0,
                padding: '10px',
                border: '1px solid #cbd5e1',
                borderRadius: '8px'
              }}
            />

            <button type="submit">Send</button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          border: 'none',
          background: '#12345a',
          color: 'white',
          fontSize: '25px',
          cursor: 'pointer'
        }}
      >
        {isOpen ? '✕' : '💬'}
      </button>

    </div>
  );
}

export default Chatbot;