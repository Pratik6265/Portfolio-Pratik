import { useState, useEffect } from "react";
import { THEMES, NAV_LINKS } from "../data/constants";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const themeObj = THEMES[theme];

  const [active, setActive] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      if (!mobile) {
        setMobileMenu(false);
      }
    };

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

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });

    setMobileMenu(false);
  };

  return (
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
        borderBottom: "1px solid rgba(255,255,255,.08)",
        transition: "0.3s",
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
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "#7c5cff",
            letterSpacing: 1,
            userSelect: "none",
            cursor: "pointer",
          }}
        >
          Portfolio
        </div>

        {/* Desktop Links */}
        {!isMobile && (
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              gap: 28,
              alignItems: "center",
            }}
          >
            i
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
        )}

        {/* Right */}
        <div
          style={{
            marginLeft: isMobile ? "auto" : 20,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          {/* Theme */}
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
            }}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          {/* Hamburger */}
          {isMobile && (
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              style={{
                width: 44,
                height: 44,
                border: "none",
                background: "transparent",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: 5,
                padding: 0,
              }}
            >
              <span
                style={{
                  width: 24,
                  height: 2,
                  background: themeObj.text,
                  borderRadius: 5,
                  transition: ".3s",
                  transform: mobileMenu
                    ? "translateY(7px) rotate(45deg)"
                    : "none",
                }}
              />

              <span
                style={{
                  width: 24,
                  height: 2,
                  background: themeObj.text,
                  borderRadius: 5,
                  transition: ".3s",
                  opacity: mobileMenu ? 0 : 1,
                }}
              />

              <span
                style={{
                  width: 24,
                  height: 2,
                  background: themeObj.text,
                  borderRadius: 5,
                  transition: ".3s",
                  transform: mobileMenu
                    ? "translateY(-7px) rotate(-45deg)"
                    : "none",
                }}
              />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobile && (
        <div
          style={{
            maxHeight: mobileMenu ? 400 : 0,
            overflow: "hidden",
            transition: "all .35s ease",
            background: themeObj.navBg,
            borderTop: mobileMenu ? "1px solid rgba(255,255,255,.08)" : "none",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              padding: "10px 20px 15px",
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
                  padding: "16px 0",
                  cursor: "pointer",
                  fontSize: 16,
                  fontWeight: active === item.toLowerCase() ? 600 : 500,
                  color:
                    active === item.toLowerCase() ? "#8b5cf6" : themeObj.text,
                  borderBottom: "1px solid rgba(255,255,255,.05)",
                  transition: ".25s",
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
