import { THEMES } from "../data/constants";
import { useTheme } from "../context/ThemeContext";
import { motion } from "framer-motion";
const name = "Pratik Rajoriya";
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.55,
    },
  },
};
const letterVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.8,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const greetingVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.25 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 1.2 } },
};

export default function Hero() {
  const { theme } = useTheme();
  const themeObj = THEMES[theme];

  const scrollTo = (id) =>
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "0 24px",
        background: themeObj.heroRadial,
      }}
    >
      {/* Avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.6,
          type: "spring",
        }}
        style={{
          width: 90,
          height: 90,
          borderRadius: "50%",
          background: "linear-gradient(135deg,#6366f1,#a855f7)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: 36,
          fontWeight: 800,
          color: "#fff",
          marginBottom: 20,
          boxShadow: "0 0 40px rgba(99,102,241,.35)",
        }}
      >
        PR
      </motion.div>

      {/* "Hi, I'm" intro line */}
      <motion.p
        variants={greetingVariants}
        initial="hidden"
        animate="visible"
        style={{
          fontSize: "clamp(15px, 2vw, 18px)",
          fontWeight: 600,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          color: themeObj.textMuted,
          margin: "0 0 6px 0",
        }}
      >
        Hi, I'm
      </motion.p>

      {/* Animated Name */}
      <motion.h1
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          fontSize: "clamp(40px,6vw,60px)",
          fontWeight: 800,
          margin: 0,
          lineHeight: 1.2,
        }}
      >
        {name.split("").map((char, index) => (
          <motion.span
            key={index}
            variants={letterVariants}
            style={{
              display: "inline-block",
              whiteSpace: "pre",
              background: "linear-gradient(135deg,#ACCBF3 0%, #732BC4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
        {/* blinking cursor, matches gradient end color */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: 0.55 + name.length * 0.06 + 0.2,
            times: [0, 0.1, 0.5, 0.6],
          }}
          style={{
            display: "inline-block",
            width: "0.05em",
            marginLeft: 4,
            background: "#732BC4",
          }}
        >
          |
        </motion.span>
      </motion.h1>

      {/* Role */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        style={{
          fontSize: 22,
          color: "#a855f7",
          fontWeight: 600,
          marginTop: 14,
          marginBottom: 16,
        }}
      >
        Full Stack Developer
      </motion.p>

      {/* Description */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7, delay: 1.4 }}
        style={{
          fontSize: 16,
          color: themeObj.textMuted,
          maxWidth: 620,
          lineHeight: 1.8,
          marginBottom: 36,
        }}
      >
        Building scalable, efficient web applications with Ruby on Rails,
        React.js, RESTful APIs, PostgreSQL, and cloud technologies. Passionate
        about writing clean, maintainable code and creating exceptional user
        experiences.
      </motion.p>

      {/* Buttons */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7, delay: 1.6 }}
        style={{
          display: "flex",
          gap: 14,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <motion.button
          onClick={() => scrollTo("projects")}
          whileHover={{
            scale: 1.05,
            y: -2,
          }}
          whileTap={{
            scale: 0.96,
          }}
          transition={{ duration: 0.2 }}
          style={{
            padding: "13px 30px",
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 15,
            color: "#fff",
            background: "linear-gradient(90deg,#6366f1,#a855f7)",
            boxShadow: "0 10px 25px rgba(99,102,241,.25)",
          }}
        >
          View Projects
        </motion.button>

        <motion.button
          onClick={() => scrollTo("contact")}
          whileHover={{
            scale: 1.05,
            y: -2,
          }}
          whileTap={{
            scale: 0.96,
          }}
          transition={{ duration: 0.2 }}
          style={{
            padding: "13px 30px",
            borderRadius: 10,
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 15,
            background: "transparent",
            border: "2px solid #6366f1",
            color: themeObj.text,
          }}
        >
          Contact Me
        </motion.button>
      </motion.div>

      {/* Chips */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7, delay: 1.8 }}
        style={{
          marginTop: 28,
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {["📍 Indore, MP", "✉️ rajoriyapratik@gmail.com"].map((item) => (
          <span
            key={item}
            style={{
              padding: "8px 16px",
              borderRadius: 30,
              border: "1px solid rgba(99,102,241,.2)",
              color: themeObj.textMuted,
              fontSize: 14,
              background: "rgba(99,102,241,.05)",
            }}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
