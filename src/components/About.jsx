import { THEMES } from "../data/constants";
import { useTheme } from "../context/ThemeContext";
import { Section, SectionTitle } from "./ui/Section";

export default function About() {
  const { theme } = useTheme();
  const themeObj = THEMES[theme];

  return (
    <Section id="about">
      <SectionTitle>About Me</SectionTitle>
      <div style={{ background: themeObj.bgSection, borderRadius: 16, padding: "36px 40px", border: "1px solid #1e1e3a", lineHeight: 1.9, fontSize: 16 }}>
        <p style={{ margin: "0 0 16px" }}>I'm a <strong style={{ color: "#a855f7" }}>Full Stack Developer</strong> with 2 years of experience building scalable and efficient web applications using <strong style={{ color: "#a855f7" }}>Ruby on Rails</strong> and modern frontend frameworks.</p>
        <p style={{ margin: "0 0 16px" }}>Proficient in backend development, RESTful API integration, cloud deployment on AWS, and frontend development using JavaScript and React. I enjoy solving real-world problems through clean, maintainable code.</p>
        <p style={{ margin: 0 }}>Currently working at <strong style={{ color: "#a855f7" }}>Yuvasoft Solution Pvt. Ltd., Indore</strong>, building and maintaining production-grade web applications.</p>
      </div>
    </Section>
  );
}
