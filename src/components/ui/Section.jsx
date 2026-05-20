import { useState, useEffect, useRef } from "react";
import { THEMES } from "../../data/constants";
import { useTheme } from "../../context/ThemeContext";

export function useVisible(ref) {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return vis;
}

export function Section({ id, children }) {
  const ref = useRef();
  const vis = useVisible(ref);
  return (
    <section id={id} ref={ref} style={{ padding: "80px 24px", maxWidth: 960, margin: "0 auto", opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(40px)", transition: "opacity 0.7s ease, transform 0.7s ease" }}>
      {children}
    </section>
  );
}

export function SectionTitle({ children }) {
  const { theme } = useTheme();
  const themeObj = THEMES[theme];
  return (
    <div style={{ marginBottom: 40, textAlign: "center" }}>
      <h2 style={{ fontSize: 32, fontWeight: 700, color: themeObj.text, margin: 0 }}>{children}</h2>
      <div style={{ width: 60, height: 4, background: "linear-gradient(90deg,#6366f1,#a855f7)", borderRadius: 2, margin: "12px auto 0" }} />
    </div>
  );
}
