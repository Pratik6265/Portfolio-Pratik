import { useState, useEffect, useRef } from "react";
import { THEMES } from "../../data/constants";
import { useTheme } from "../../context/ThemeContext";
import { motion } from "framer-motion";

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
    <>
      <style>{`
        .portfolio-section {
          padding: 80px 24px;
          max-width: 960px;
          margin: 0 auto;
          width: 100%;
          box-sizing: border-box;
        }
        @media (max-width: 600px) {
          .portfolio-section { padding: 60px 16px; }
        }
      `}</style>
      <section id={id} ref={ref} className="portfolio-section">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={vis ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </section>
    </>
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
