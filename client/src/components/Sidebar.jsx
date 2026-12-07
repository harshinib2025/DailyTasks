import { useCallback, useEffect, useState } from "react";
import { Bot, MessageSquarePlus, MoreHorizontal, Settings2, Trash2, X } from "lucide-react";
import { useChat } from "../context/ChatContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { Button } from "./ui/button.jsx";

function formatConversationDate(value) {
  const date = new Date(value);
  const today = new Date();
  const sameDay = date.toDateString() === today.toDateString();
  return sameDay ? "Today" : date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export default function Sidebar({ open, onClose }) {
  const {
    conversations,
    activeConversationId,
    createConversation,
    selectConversation,
    deleteConversation,
  } = useChat();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const startNewChat = useCallback(() => {
    createConversation();
    onClose();
  }, [createConversation, onClose]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        startNewChat();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [startNewChat]);

  return (
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="sidebar-top">
        <a className="brand" href="#" onClick={(event) => event.preventDefault()} aria-label="Nexa AI home">
          <span className="brand-mark"><Bot size={19} strokeWidth={2.2} /></span>
          <span className="brand-name">nexa<span>ai</span></span>
        </a>
        <button className="icon-button sidebar-close" aria-label="Close navigation" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <Button variant="outline" className="new-chat-button" onClick={startNewChat}>
        <MessageSquarePlus size={17} />
        <span>New chat</span>
        <span className="new-chat-shortcut">Ctrl K</span>
      </Button>

      <div className="history-heading">
        <span>Your conversations</span>
        <span className="history-count">{conversations.length || ""}</span>
      </div>
      <div className="conversation-list">
        {conversations.length === 0 ? (
          <p className="history-empty">Your recent chats will show up here.</p>
        ) : conversations.map((conversation) => (
          <div
            className={`conversation-row ${activeConversationId === conversation.id ? "conversation-active" : ""}`}
            key={conversation.id}
          >
            <button
              className="conversation-select"
              onClick={() => {
                selectConversation(conversation.id);
                onClose();
              }}
              title={conversation.title}
            >
              <span className="conversation-title">{conversation.title || "New conversation"}</span>
              <span className="conversation-date">{formatConversationDate(conversation.updatedAt)}</span>
            </button>
            <button
              className="conversation-delete"
              aria-label={`Delete ${conversation.title || "conversation"}`}
              title="Delete conversation"
              onClick={() => deleteConversation(conversation.id)}
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        {settingsOpen && (
          <div className="settings-popover">
            <div className="settings-title">Appearance</div>
            <ThemeToggle />
          </div>
        )}
        <button className={`settings-button ${settingsOpen ? "settings-active" : ""}`} onClick={() => setSettingsOpen((value) => !value)}>
          <Settings2 size={17} />
          <span>Settings</span>
          <MoreHorizontal className="settings-more" size={18} />
        </button>
        <div className="user-profile">
          <div className="avatar">N</div>
          <div className="profile-copy">
            <span className="profile-name">Nexa workspace</span>
            <span className="profile-plan">Personal</span>
          </div>
          <span className="profile-status" title="Ready" />
        </div>
      </div>
    </aside>
  );
}
