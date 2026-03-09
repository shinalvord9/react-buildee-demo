import './App.css';

// BƯỚC 1: Tạo component Sidebar với JSX structure cơ bản
function Sidebar() {
  return (
    <div className="sidebar">
      <h3>Menu</h3>
      <div className="menu-item">🏠 Home</div>
      <div className="menu-item">ℹ️ About</div>
      <div className="menu-item">📞 Contact</div>
      <div className="menu-item">⚙️ Settings</div>
    </div>
  );
}

// Component chính để hiển thị sidebar
function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <h1>Welcome to My App</h1>
        <p>This is the main content area.</p>
      </div>
    </div>
  );
}

export default App;
