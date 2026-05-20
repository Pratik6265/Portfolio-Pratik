import { THEMES, PROJECTS } from "../data/constants";
import { useTheme } from "../context/ThemeContext";
import { Section, SectionTitle } from "./ui/Section";

export default function Projects() {
  const { theme } = useTheme();
  const themeObj = THEMES[theme];

  return (
    <Section id="projects">
      <SectionTitle>Projects</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {PROJECTS.map((p, i) => (
          <div key={i} style={{ background: themeObj.bgSection, borderRadius: 16, padding: 32, border: `1px solid ${p.color}33`, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: `linear-gradient(180deg,${p.color},transparent)` }} />
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: themeObj.text }}>{p.name}</h3>
              {p.live && (
                <a href={p.link} target="_blank" rel="noreferrer" style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#052e16", color: "#4ade80", border: "1px solid #166534", fontWeight: 700, textDecoration: "none" }}>● LIVE</a>
              )}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
              {p.stack.map(t => (
                <span key={t} style={{ fontSize: 12, padding: "3px 10px", borderRadius: 20, background: themeObj.bg, color: themeObj.textMuted, border: "1px solid #1e1e3a" }}>{t}</span>
              ))}
            </div>
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
              {p.points.map((pt, j) => (
                <li key={j} style={{ fontSize: 15, lineHeight: 1.7, color: themeObj.textMuted }}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
