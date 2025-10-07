
import React from 'react';
import ChatList from '../ui/ChatList';
import './Sidebar.css';
import Avatar from '../ui/Avatar';

const Sidebar = () => {
  // Static data for demonstration
  const chats = [
    { id: 1, name: 'React Dev', lastMessage: 'Nothing..', timestamp: '00:00 AM', avatar: null }
  ];

  return (
    <div className="sidebar">
      <header className="sidebar-header">
        <Avatar />
        <div className="sidebar-header-actions">
          {/* Icons would go here */}
        </div>
      </header>
      <div className="sidebar-search">
        <input type="text" placeholder="Search or start new chat" />
      </div>
      <ChatList chats={chats} />
    </div>
  );
};

export default Sidebar;
