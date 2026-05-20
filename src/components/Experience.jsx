import { THEMES, EXPERIENCE } from "../data/constants";
import { useTheme } from "../context/ThemeContext";
import { Section, SectionTitle } from "./ui/Section";

export default function Experience() {
  const { theme } = useTheme();
  const themeObj = THEMES[theme];

  return (
    <Section id="experience">
      <SectionTitle>Work Experience</SectionTitle>
      <div style={{ background: themeObj.bgSection, borderRadius: 16, padding: 32, border: "1px solid #1e1e3a", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: "linear-gradient(180deg,#6366f1,transparent)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
          <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: themeObj.text }}>{EXPERIENCE.role}</h3>
          <span style={{ fontSize: 13, color: "#6366f1", fontWeight: 600 }}>{EXPERIENCE.duration}</span>
        </div>
        <p style={{ margin: "0 0 20px", color: "#a855f7", fontWeight: 600 }}>{EXPERIENCE.company} — {EXPERIENCE.location}</p>
        <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
          {EXPERIENCE.points.map((pt, i) => (
            <li key={i} style={{ fontSize: 15, lineHeight: 1.7, color: themeObj.textMuted }}>{pt}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
