import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}>
      <span className="theme-toggle-icon">{isDark ? <Moon size={16} /> : <Sun size={16} />}</span>
      <span>{isDark ? "Dark appearance" : "Light appearance"}</span>
      <span className={`switch-track ${isDark ? "is-on" : ""}`} aria-hidden="true">
        <span className="switch-thumb" />
      </span>
    </button>
  );
}
