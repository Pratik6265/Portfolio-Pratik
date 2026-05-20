import { useState, useEffect } from "react";
import { THEMES, NAV_LINKS } from "../data/constants";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const themeObj = THEMES[theme];
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + 100;
      NAV_LINKS.forEach(n => {
        const s = document.getElementById(n.toLowerCase());
        if (s && scrollY >= s.offsetTop) setActive(n.toLowerCase());
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = id => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav style={{ position: "fixed", top: 0, width: "100%", background: themeObj.navBg, backdropFilter: "blur(10px)", zIndex: 100, borderBottom: "1px solid #1e1e3a" }}>
      <div style={{ maxWidth: 1040, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
        <span style={{ fontWeight: 800, fontSize: 20, background: "linear-gradient(90deg,#6366f1,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>PR</span>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {NAV_LINKS.map(n => (
            <button key={n} onClick={() => scrollTo(n)} style={{
              background: "none", border: "none", cursor: "pointer", padding: "6px 12px", borderRadius: 6,
              color: active === n.toLowerCase() ? "#a855f7" : themeObj.textMuted,
              fontWeight: active === n.toLowerCase() ? 700 : 400, fontSize: 14, transition: "color 0.2s",
            }}>{n}</button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginLeft: 24 }}>
          {/* Download Resume Button */}
          {/* <a href="/resume.pdf" download style={{ padding: "6px 12px", borderRadius: 6, background: "linear-gradient(90deg,#6366f1,#a855f7)", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>Resume ↓</a> */}
          {/* Theme Toggle */}
          <button onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  );
}
