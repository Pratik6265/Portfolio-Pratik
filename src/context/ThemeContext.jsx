import { createContext, useContext, useState } from "react";
import { THEMES } from "../data/constants";

export const ThemeContext = createContext("dark");
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const themeObj = THEMES[theme];

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div style={{ background: themeObj.bg, minHeight: "100vh", color: themeObj.text, transition: "background 0.3s, color 0.3s" }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
