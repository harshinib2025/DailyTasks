import { useEffect, useRef } from "react";
import { AlertCircle, Sparkles } from "lucide-react";
import { useChat } from "../context/ChatContext.jsx";
import ChatInput from "./ChatInput.jsx";
import ChatMessage from "./ChatMessage.jsx";
import WelcomeScreen from "./WelcomeScreen.jsx";

export default function ChatWindow() {
  const {
    activeConversation,
    activeConversationId,
    conversations,
    loading,
    loadingConversationId,
    error,
    clearError,
    sendMessage,
  } = useChat();
  const bottomRef = useRef(null);
  const conversation = activeConversation || conversations.find((item) => item.id === activeConversationId);
  const messages = conversation?.messages || [];
  const isWaiting = loading && loadingConversationId === activeConversationId;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, isWaiting]);

  const submit = (value) => { void sendMessage(value); };

  return (
    <div className="chat-layout">
      <div className="chat-topbar">
        <div className="topbar-context">
          <span>{conversation?.title || "New conversation"}</span>
        </div>
        <div className="model-badge"><span /> Gemini 4 Neon</div>
      </div>
      <div className={`messages-scroll ${messages.length ? "has-messages" : ""}`}>
        {messages.length === 0 ? (
          <WelcomeScreen onSelectPrompt={submit} />
        ) : (
          <div className="messages-list">
            {messages.map((message) => <ChatMessage key={message.id} message={message} />)}
            {isWaiting && (
              <div className="message-row assistant-row typing-row">
                <div className="assistant-avatar"><Sparkles size={15} /></div>
                <div className="typing-indicator" aria-label="Nexa is thinking">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={bottomRef} className="scroll-anchor" />
          </div>
        )}
      </div>
      <div className="input-dock">
        {error && (
          <div className="error-banner" role="alert">
            <AlertCircle size={16} />
            <span>{error}</span>
            <button aria-label="Dismiss error" onClick={clearError}>Dismiss</button>
          </div>
        )}
        <ChatInput onSubmit={submit} />
      </div>
    </div>
  );
}
