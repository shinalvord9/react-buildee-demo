import { useState } from 'react';
import './App.css';

// BƯỚC 3: Sidebar với State Management và Event Handling
function Sidebar({ menuItems, title, activeItem, onItemClick }) {
  return (
    <div className="sidebar">
      <h3>{title}</h3>
      {menuItems.map((item) => (
        <div 
          key={item.id} 
          className={`menu-item ${activeItem === item.id ? 'active' : ''}`}
          onClick={() => onItemClick(item.id)}
        >
          {item.icon} {item.label}
        </div>
      ))}
    </div>
  );
}

// Component chính để hiển thị sidebar
function App() {
  // BƯỚC 2: Tạo array data cho menu items
  const navigationMenu = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'about', label: 'About Us', icon: 'ℹ️' },
    { id: 'services', label: 'Services', icon: '🛠️' },
    { id: 'contact', label: 'Contact', icon: '📞' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <div className="app-container">
      {/* BƯỚC 2: Truyền props xuống Sidebar component */}
      <Sidebar 
        menuItems={navigationMenu} 
        title="Navigation Menu" 
      />
      <div className="main-content">
        <h1>Welcome to My App</h1>
        <p>This is the main content area.</p>
      </div>
    </div>
  );
}

export default App;
