import React, { useContext } from 'react';
import { ChatContext } from '../context/ChatProvider';
import './TypingIndicator.css'; // Opsional: untuk styling

const TypingIndicator = () => {
  // 1. Ambil state 'isTyping' dari context
  const { isTyping } = useContext(ChatContext);

  // 2. Jika 'isTyping' bernilai false, jangan render apa-apa
  if (!isTyping) {
    return null;
  }

  // 3. Jika 'isTyping' bernilai true, tampilkan indikatornya
  return <div className="typing-indicator">typing...</div>;
};

export default TypingIndicator;