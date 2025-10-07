import React from 'react';
import './App.css';
import Sidebar from './components/layout/Sidebar';
import ChatWindow from './components/layout/ChatWindow';
import { ChatProvider } from './context/ChatProvider';

function App() {
  return (
    <ChatProvider>
      <div className="app">
        <div className="main-content">
          <Sidebar />
          <ChatWindow />
        </div>
      </div>
    </ChatProvider>
  );
}

export default App;