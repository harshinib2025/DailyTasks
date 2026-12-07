import { useRef, useState } from "react";
import { ArrowUp, Braces, Sparkles } from "lucide-react";
import { useChat } from "../context/ChatContext.jsx";

export default function ChatInput({ onSubmit }) {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);
  const { loading } = useChat();

  const submit = () => {
    if (!value.trim() || loading) return;
    onSubmit(value);
    setValue("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const updateValue = (event) => {
    setValue(event.target.value);
    event.target.style.height = "auto";
    event.target.style.height = `${Math.min(event.target.scrollHeight, 180)}px`;
  };

  return (
    <div className="composer-wrap">
      <form className="composer" onSubmit={(event) => { event.preventDefault(); submit(); }}>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={updateValue}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              submit();
            }
          }}
          placeholder="Message Nexa..."
          aria-label="Message Nexa AI"
          rows={1}
          maxLength={10000}
          disabled={loading}
        />
        <div className="composer-actions">
          <span className="composer-format"><Braces size={14} /> Markdown supported</span>
          <div className="composer-right">
            <span className="composer-hint"><Sparkles size={12} /> AI can make mistakes</span>
            <button type="submit" className="send-button" aria-label="Send message" disabled={!value.trim() || loading}>
              {loading ? <span className="send-spinner" /> : <ArrowUp size={19} strokeWidth={2.4} />}
            </button>
          </div>
        </div>
      </form>
      <p className="keyboard-hint"><kbd>Enter</kbd> to send <span>·</span> <kbd>Shift + Enter</kbd> for a new line</p>
    </div>
  );
}
