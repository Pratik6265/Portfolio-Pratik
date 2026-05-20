import { THEMES, SKILLS } from "../data/constants";
import { useTheme } from "../context/ThemeContext";
import { Section, SectionTitle } from "./ui/Section";

export default function Skills() {
  const { theme } = useTheme();
  const themeObj = THEMES[theme];

  return (
    <Section id="skills">
      <SectionTitle>Technical Skills</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
        {Object.entries(SKILLS).map(([cat, items]) => (
          <div key={cat} style={{ background: themeObj.bgSection, borderRadius: 14, padding: 24, border: "1px solid #1e1e3a" }}>
            <h3 style={{ margin: "0 0 16px", fontSize: 13, fontWeight: 700, color: "#a855f7", textTransform: "uppercase", letterSpacing: 1 }}>{cat}</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {items.map(s => (
                <span key={s} style={{ fontSize: 13, padding: "5px 12px", borderRadius: 20, background: themeObj.bgTag, color: themeObj.tagColor, border: "1px solid #2e2060" }}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
