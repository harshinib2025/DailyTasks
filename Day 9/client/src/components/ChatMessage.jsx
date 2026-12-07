import { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

export function formatTime(value) {
  return new Date(value).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

export default function ChatMessage({ message }) {
  const [copyState, setCopyState] = useState("idle");
  const isAssistant = message.role === "assistant";

  const copyResponse = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 1600);
    } catch (error) {
      console.error("Could not copy the response.", error);
      setCopyState("failed");
      window.setTimeout(() => setCopyState("idle"), 2200);
    }
  };

  return (
    <article className={`message-row ${isAssistant ? "assistant-row" : "user-row"}`}>
      {isAssistant && <div className="assistant-avatar"><Sparkles size={15} /></div>}
      <div className={`message-column ${isAssistant ? "assistant-column" : "user-column"}`}>
        <div className="message-label">
          <span>{isAssistant ? "Nexa" : "You"}</span>
          <time dateTime={message.createdAt}>{formatTime(message.createdAt)}</time>
        </div>
        <div className={`message-content ${isAssistant ? "assistant-content" : "user-content"}`}>
          {isAssistant ? (
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
              {message.content}
            </ReactMarkdown>
          ) : <p>{message.content}</p>}
        </div>
        {isAssistant && (
          <button className="copy-button" onClick={copyResponse} aria-label="Copy response">
            {copyState === "copied" ? <Check size={14} /> : <Copy size={14} />}
            <span>{copyState === "copied" ? "Copied" : copyState === "failed" ? "Copy failed" : "Copy"}</span>
          </button>
        )}
      </div>
    </article>
  );
}
