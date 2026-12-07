import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { sendChatMessage } from "../services/chatApi.js";

const ChatContext = createContext(null);

function loadConversations() {
  try {
    const saved = localStorage.getItem("nexa-conversations");
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not read saved conversations.", error);
    return [];
  }
}

export function ChatProvider({ children }) {
  const [conversations, setConversations] = useState(loadConversations);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [loadingConversationId, setLoadingConversationId] = useState(null);
  const [error, setError] = useState("");
  const requestInProgress = useRef(false);

  useEffect(() => {
    try {
      localStorage.setItem("nexa-conversations", JSON.stringify(conversations));
    } catch (storageError) {
      console.error("Could not save conversations.", storageError);
      setError("Your browser could not save chat history. Check available storage space.");
    }
  }, [conversations]);

  const createConversation = useCallback(() => {
    setActiveConversationId(null);
    setError("");
  }, []);

  const selectConversation = useCallback((id) => {
    setActiveConversationId(id);
    setError("");
  }, []);

  const deleteConversation = useCallback((id) => {
    setConversations((current) => current.filter((conversation) => conversation.id !== id));
    setActiveConversationId((current) => (current === id ? null : current));
    setError("");
  }, []);

  const sendMessage = useCallback(async (value) => {
    const message = value.trim();
    if (!message || requestInProgress.current) return;

    requestInProgress.current = true;
    setError("");
    const now = new Date().toISOString();
    const id = activeConversationId && conversations.some((item) => item.id === activeConversationId)
      ? activeConversationId
      : crypto.randomUUID();
    const userMessage = { id: crypto.randomUUID(), role: "user", content: message, createdAt: now };

    setActiveConversationId(id);
    setLoadingConversationId(id);
    setConversations((current) => {
      const currentConversation = current.find((item) => item.id === id);
      if (currentConversation) {
        return current.map((item) =>
          item.id === id
            ? { ...item, updatedAt: now, messages: [...item.messages, userMessage] }
            : item,
        );
      }
      return [
        {
          id,
          title: message.replace(/\s+/g, " ").slice(0, 40),
          createdAt: now,
          updatedAt: now,
          messages: [userMessage],
        },
        ...current,
      ];
    });

    try {
      const reply = await sendChatMessage(message);
      const assistantMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: reply,
        createdAt: new Date().toISOString(),
      };
      setConversations((current) =>
        current.map((item) =>
          item.id === id
            ? { ...item, updatedAt: assistantMessage.createdAt, messages: [...item.messages, assistantMessage] }
            : item,
        ),
      );
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Something went wrong. Please try again.");
    } finally {
      requestInProgress.current = false;
      setLoadingConversationId(null);
    }
  }, [activeConversationId, conversations]);

  const value = useMemo(() => ({
    conversations,
    activeConversationId,
    activeConversation: conversations.find((item) => item.id === activeConversationId) || null,
    loading: loadingConversationId !== null,
    loadingConversationId,
    error,
    clearError: () => setError(""),
    createConversation,
    selectConversation,
    deleteConversation,
    sendMessage,
  }), [
    conversations,
    activeConversationId,
    loadingConversationId,
    error,
    createConversation,
    selectConversation,
    deleteConversation,
    sendMessage,
  ]);

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) throw new Error("useChat must be used within ChatProvider.");
  return context;
}

