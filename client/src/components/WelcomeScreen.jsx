import { ArrowUpRight, Braces, Lightbulb, Sparkles, WandSparkles } from "lucide-react";

const suggestions = [
  { icon: Braces, title: "Explain a programming concept", detail: "Make a tricky idea easy to understand.", prompt: "Explain a programming concept in a clear, beginner-friendly way. Include a small example." },
  { icon: WandSparkles, title: "Help me write code", detail: "Turn a rough idea into working code.", prompt: "Help me write code for a useful small feature. Ask me what language or context you need." },
  { icon: Lightbulb, title: "Generate project ideas", detail: "Find a fresh idea worth building.", prompt: "Suggest five creative project ideas I could build, with a short description and a good starting point for each." },
  { icon: Sparkles, title: "Explain complex topics simply", detail: "Get to the heart of a difficult subject.", prompt: "Explain a complex topic simply, using an everyday analogy and a few clear steps." },
];

export default function WelcomeScreen({ onSelectPrompt }) {
  return (
    <section className="welcome-screen">
      <div className="welcome-eyebrow"><span className="eyebrow-dot" /> A little clarity, on demand</div>
      <h1>What can I help<br className="mobile-break" /> you with<span>?</span></h1>
      <p className="welcome-description">A space to think out loud, explore an idea, or make something great.</p>
      <div className="suggestion-grid">
        {suggestions.map(({ icon: Icon, title, detail, prompt }, index) => (
          <button className="suggestion-card" key={title} onClick={() => onSelectPrompt(prompt)}>
            <span className={`suggestion-icon suggestion-icon-${index}`}><Icon size={18} /></span>
            <span className="suggestion-copy">
              <span className="suggestion-title">{title}</span>
              <span className="suggestion-detail">{detail}</span>
            </span>
            <ArrowUpRight size={16} className="suggestion-arrow" />
          </button>
        ))}
      </div>
      <div className="welcome-footnote"><Sparkles size={13} /> Thoughtful answers, powered by Gemini</div>
    </section>
  );
}
