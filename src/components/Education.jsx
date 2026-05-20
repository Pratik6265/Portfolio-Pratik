import { THEMES } from "../data/constants";
import { useTheme } from "../context/ThemeContext";
import { Section, SectionTitle } from "./ui/Section";

export default function Education() {
  const { theme } = useTheme();
  const themeObj = THEMES[theme];

  return (
    <Section id="education">
      <SectionTitle>Education</SectionTitle>
      <div style={{ background: themeObj.bgSection, borderRadius: 16, padding: 32, border: "1px solid #1e1e3a", display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>🎓</div>
        <div>
          <h3 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 700, color: themeObj.text }}>Master of Computer Applications (MCA)</h3>
          <p style={{ margin: "0 0 4px", color: "#a855f7", fontWeight: 600 }}>RGPV University – Mahakal Institute of Technology & Management</p>
          <span style={{ fontSize: 13, color: themeObj.textFaint }}>2022 – 2024</span>
        </div>
      </div>
    </Section>
  );
}
