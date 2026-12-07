import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "./components/Sidebar.jsx";
import ChatWindow from "./components/ChatWindow.jsx";
import { useChat } from "./context/ChatContext.jsx";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { activeConversationId } = useChat();

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button
          aria-label="Close navigation"
          className="mobile-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="main-panel">
        <header className="mobile-header">
          <button className="icon-button" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}>
            <Menu size={19} />
          </button>
          <span>Nexa AI</span>
          <span className="mobile-header-spacer" />
        </header>
        <ChatWindow key={activeConversationId || "welcome"} />
      </main>
    </div>
  );
}
