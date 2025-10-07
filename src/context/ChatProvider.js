import React, { createContext, useState, useMemo, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import useWebSocket from '../hooks/useWebSocket';

export const ChatContext = createContext();

// It's best practice to store URLs in environment variables
const WS_URL = process.env.REACT_APP_WS_URL || 'ws://localhost:8080/v1/ws';

// In a real app, this would come from an auth context/storage after login
// Store the raw token value
const AUTH_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJwb3J0Zm9saW8tY2hhdC1haS1nbyIsInN1YiI6IjZhNmRkMTAxLWY5MWYtNGY4ZS05ZjI0LWYyODZkY2Q2N2JlNiIsImF1ZCI6WyJ1c2VycyJdLCJleHAiOjE3NTk4NDM0NzEsImlhdCI6MTc1OTc1NzA3MX0.A3t7fND7BxVTjJIPwrRf98-Bjd94FhVc0pPa9ZdTYxo'; // Example Token
const CURRENT_USER_ID = '6a6dd101-f91f-4f8e-9f24-f286dcd67be6'; // This should come from your auth context

/**
 * Cleans the message content by removing specific pointer patterns.
 * @param {string} content The raw message content.
 * @returns {string} The cleaned message content.
 */
const cleanMessageContent = (content) => {
  if (typeof content !== 'string') return content;

  // 1. Split the content by "---" and take the first part to remove explanations.
  const mainContent = content.split('---')[0];

  // 2. Remove leading "***" pointers and trim whitespace.
  const cleanedContent = mainContent.replace(/^\*\*/, '').trim();
  return cleanedContent;
};

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [activeChat, setActiveChat] = useState({ id: 1, name: 'React Dev', avatar: null });
  const [isTyping, setIsTyping] = useState(false);

  // Construct WebSocket URL with query parameters for room ID and token
  const wsUrlWithParams = useMemo(() => {
    if (activeChat?.id && AUTH_TOKEN) {
      // The server will need to parse the "token" query param and validate it.
      const bearerToken = `${AUTH_TOKEN}`;
      return `${WS_URL}?roomId=${activeChat.id}&token=${encodeURIComponent(bearerToken)}`;
    }
    return null;
  }, [activeChat?.id]);

  const handleWebSocketMessage = useCallback((event) => {
    // On new message from WebSocket. Servers often send JSON data.
    try {
      const data = JSON.parse(event.data);
      // console.log("Received WebSocket message:", data); // You can disable this if it's too noisy
      // Use a switch to handle different message types from the backend
      switch (data.type) {
        case 'typing_indicator':
          console.log("Executing: typing_indicator", data.is_typing);
          setIsTyping(data.is_typing);
          break;
        
        // Default case handles new chat messages
        default:
          // Ensure the message has content before processing
          // And check if the message is from another user. If it's an echo of our own message, we ignore it
          // because we've already optimistically added it to the UI.
          console.log("Executing: default message handler");
          // Add validation to ensure the message has all the required fields
          const isValidMessage = data.id && data.content && data.created_at;

          if (isValidMessage && data.user_id !== CURRENT_USER_ID) {
            const newMessage = {
              id: data.id, // Use the ID from the server
              text: cleanMessageContent(data.content),
              sender: 'other', // Assuming all incoming messages are from the other user
              timestamp: new Date(data.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prevMessages => {
              // Avoid adding duplicate messages
              return prevMessages.some(msg => msg.id === newMessage.id) ? prevMessages : [...prevMessages, newMessage];
            });
          } else if (data.content) {

            if(String(data.content).includes('```json { "content"')) {
              console.log("Ignoring system message:", data.content);
              break;
            }

            // Handle simple greeting messages that don't have a full structure
            const greetingMessage = {
              id: uuidv4(),
              text: cleanMessageContent(data.content),
              sender: 'other',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            // Add the greeting only if it's not already there
            setMessages(prev => prev.length === 0 ? [greetingMessage] : prev);
          }
          break;
      }
    } catch (error) {
      console.error("Failed to parse or handle incoming message:", event.data, error);
    }
  }, []); // setIsTyping and setMessages are stable and don't need to be in the dependency array

  const { readyState, sendMessage } = useWebSocket(wsUrlWithParams, handleWebSocketMessage);

  const handleSendMessage = useCallback((text) => {
    if (!text.trim()) return; // Don't send empty messages

    const newMessage = {
      id: uuidv4(), // Use uuid for a unique ID
      text,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prevMessages => [...prevMessages, newMessage]);

    // Only send if the connection is open
    if (readyState === 1) { // WebSocket.OPEN
      // Send a structured JSON message to the server
      const messagePayload = JSON.stringify({
        content: text,
      });
      sendMessage(messagePayload);
    } else {
      console.error("Cannot send message, WebSocket is not open. Current state:", readyState);
    }
  }, [sendMessage, readyState]);

  const value = useMemo(() => ({
    messages,
    activeChat,
    isTyping,
    readyState,
    onSendMessage: handleSendMessage,
    setActiveChat,
  }), [messages, activeChat, isTyping, readyState, handleSendMessage, setActiveChat]);

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};