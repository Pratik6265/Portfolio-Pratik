import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { THEMES } from "./data/constants";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";

function MainApp() {
  const { theme } = useTheme();
  const themeObj = THEMES[theme];

  return (
    <>
      <Navbar />
      
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />

      <div style={{ textAlign: "center", padding: 24, borderTop: "1px solid #1e1e3a", color: themeObj.textDim, fontSize: 13 }}>
        © 2026 Pratik Rajoriya · Built with React
      </div>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}