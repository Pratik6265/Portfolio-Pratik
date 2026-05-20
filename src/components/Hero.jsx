import { THEMES } from "../data/constants";
import { useTheme } from "../context/ThemeContext";

export default function Hero() {
  const { theme } = useTheme();
  const themeObj = THEMES[theme];
  const scrollTo = id => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 24px", background: themeObj.heroRadial }}>
      <div style={{ width: 90, height: 90, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: 800, color: "#fff", marginBottom: 24, boxShadow: "0 0 40px #6366f155" }}>PR</div>
      <h1 style={{ fontSize: 52, fontWeight: 800, margin: "0 0 8px", background: "linear-gradient(90deg,#e2e8f0,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Pratik Rajoriya</h1>
      <p style={{ fontSize: 22, color: "#a855f7", fontWeight: 600, margin: "0 0 16px" }}>Full Stack Developer</p>
      <p style={{ fontSize: 16, color: themeObj.textMuted, maxWidth: 560, lineHeight: 1.7, margin: "0 0 32px" }}>
        Building scalable, efficient web applications with Ruby on Rails and modern frontend frameworks. Passionate about clean code, RESTful APIs, and cloud deployment.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
        <button onClick={() => scrollTo("projects")} style={{ padding: "12px 28px", borderRadius: 8, background: "linear-gradient(90deg,#6366f1,#a855f7)", border: "none", color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>View Projects</button>
        <button onClick={() => scrollTo("contact")}  style={{ padding: "12px 28px", borderRadius: 8, background: "transparent", border: "2px solid #6366f1", color: "#a5b4fc", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Contact Me</button>
      </div>
      <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
        {["Indore, MP", "rajoriyapratik@gmail.com"].map(t => (
          <span key={t} style={{ fontSize: 13, color: themeObj.textFaint, padding: "4px 12px", borderRadius: 20, border: "1px solid #1e1e3a" }}>{t}</span>
        ))}
      </div>
    </div>
  );
}
