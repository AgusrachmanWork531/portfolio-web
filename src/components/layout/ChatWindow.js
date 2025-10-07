
import React, { useContext, useEffect, useRef } from 'react';
import { ChatContext } from '../../context/ChatProvider';
import ChatHeader from './ChatHeader';
import ChatMessage from '../ui/ChatMessage';
import MessageInput from '../ui/MessageInput';
import './ChatWindow.css';

const ChatWindow = () => {
  const { messages, onSendMessage } = useContext(ChatContext);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="chat-window">
      <ChatHeader />
      <div className="chat-messages">
        {messages.map(msg => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      <MessageInput onSend={onSendMessage} />
    </div>
  );
};

export default ChatWindow;
