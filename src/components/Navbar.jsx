import { useState, useEffect } from "react";
import { THEMES, NAV_LINKS } from "../data/constants";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const themeObj = THEMES[theme];

  const [active, setActive] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      const scrollPos = window.scrollY + 120;
      NAV_LINKS.forEach((item) => {
        const section = document.getElementById(item.toLowerCase());
        if (
          section &&
          scrollPos >= section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          setActive(item.toLowerCase());
        }
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenu(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollToSection = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };

  return (
    <>
      <style>{`
        .navbar-desktop-links { display: flex; }
        .navbar-hamburger { display: none; }

        @media (max-width: 767px) {
          .navbar-desktop-links { display: none !important; }
          .navbar-hamburger { display: flex !important; }
        }
      `}</style>

      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          width: "100%",
          zIndex: 999,
          background: themeObj.navBg,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,.08)",
          transition: "box-shadow 0.3s",
          boxShadow: scrolled ? "0 10px 30px rgba(0,0,0,.12)" : "none",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            maxWidth: 1150,
            margin: "0 auto",
            height: 65,
            padding: "0 20px",
            display: "flex",
            alignItems: "center",
          }}
        >
          {/* Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: "#7c5cff",
              letterSpacing: 1,
              userSelect: "none",
              cursor: "pointer",
            }}
          >
            {/* add the logo here  */}
            <img src="" alt="" />
          </div>

          {/* Desktop Links */}
          <div
            className="navbar-desktop-links"
            style={{
              marginLeft: "auto",
              gap: 28,
              alignItems: "center",
            }}
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 15,
                  fontWeight: active === item.toLowerCase() ? 600 : 500,
                  color:
                    active === item.toLowerCase()
                      ? "#8b5cf6"
                      : themeObj.textMuted,
                  paddingBottom: 4,
                  borderBottom:
                    active === item.toLowerCase()
                      ? "2px solid #8b5cf6"
                      : "2px solid transparent",
                  transition: ".25s",
                }}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Right Controls */}
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "none",
                background: "#7c5cff",
                color: "#fff",
                cursor: "pointer",
                fontSize: 18,
                flexShrink: 0,
              }}
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>

            {/* Hamburger Button — CSS controls visibility */}
            <button
              className="navbar-hamburger"
              onClick={() => setMobileMenu((prev) => !prev)}
              aria-label="Toggle menu"
              style={{
                width: 44,
                height: 44,
                border: "none",
                background: "transparent",
                cursor: "pointer",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: 5,
                padding: 0,
              }}
            >
              {/* Line 1 */}
              <span
                style={{
                  display: "block",
                  width: 24,
                  height: 2.5,
                  background: themeObj.text,
                  borderRadius: 5,
                  transition: "transform .3s, opacity .3s",
                  transform: mobileMenu
                    ? "translateY(7.5px) rotate(45deg)"
                    : "none",
                }}
              />
              {/* Line 2 */}
              <span
                style={{
                  display: "block",
                  width: 24,
                  height: 2.5,
                  background: themeObj.text,
                  borderRadius: 5,
                  transition: "transform .3s, opacity .3s",
                  opacity: mobileMenu ? 0 : 1,
                }}
              />
              {/* Line 3 */}
              <span
                style={{
                  display: "block",
                  width: 24,
                  height: 2.5,
                  background: themeObj.text,
                  borderRadius: 5,
                  transition: "transform .3s, opacity .3s",
                  transform: mobileMenu
                    ? "translateY(-7.5px) rotate(-45deg)"
                    : "none",
                }}
              />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          style={{
            maxHeight: mobileMenu ? 500 : 0,
            overflow: "hidden",
            transition: "max-height .35s ease",
            background: themeObj.navBg,
            borderTop: mobileMenu ? "1px solid rgba(255,255,255,.08)" : "none",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              padding: "8px 20px 16px",
            }}
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                style={{
                  width: "100%",
                  background: "transparent",
                  border: "none",
                  textAlign: "left",
                  padding: "14px 0",
                  cursor: "pointer",
                  fontSize: 16,
                  fontWeight: active === item.toLowerCase() ? 600 : 500,
                  color:
                    active === item.toLowerCase() ? "#8b5cf6" : themeObj.text,
                  borderBottom: "1px solid rgba(255,255,255,.05)",
                  transition: ".2s",
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
