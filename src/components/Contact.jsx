import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { THEMES } from "../data/constants";
import { useTheme } from "../context/ThemeContext";
import { Section, SectionTitle } from "./ui/Section";

const contactCss = `
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
  .contact-form-wrap { border-radius: 16px; padding: 36px 40px; border: 1px solid #1e1e3a; }
  @media (max-width: 600px) {
    .contact-grid { grid-template-columns: 1fr !important; }
    .contact-form-wrap { padding: 24px 16px !important; }
  }
`;

const EJS_SERVICE = import.meta.env.VITE_EJS_SERVICE;
const EJS_TEMPLATE = import.meta.env.VITE_EJS_TEMPLATE;
const EJS_KEY = import.meta.env.VITE_EJS_KEY;

function ContactForm() {
  const { theme } = useTheme();
  const themeObj = THEMES[theme];
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (EJS_KEY) emailjs.init(EJS_KEY);
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email.";
    if (!form.subject.trim()) e.subject = "Subject is required.";
    if (!form.message.trim()) e.message = "Message is required.";
    else if (form.message.trim().length < 20)
      e.message = "Message must be at least 20 characters.";
    return e;
  };

  const handleChange = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setStatus("sending");
    try {
      await emailjs.send(EJS_SERVICE, EJS_TEMPLATE, {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = (key) => ({
    width: "100%",
    padding: "12px 16px",
    borderRadius: 10,
    fontSize: 15,
    background: themeObj.bg,
    color: themeObj.text,
    outline: "none",
    boxSizing: "border-box",
    border: `1.5px solid ${errors[key] ? "#ef4444" : themeObj.border}`,
    transition: "border-color 0.2s",
    fontFamily: "inherit",
  });

  const labelStyle = {
    fontSize: 13,
    fontWeight: 600,
    color: themeObj.textMuted,
    marginBottom: 6,
    display: "block",
  };

  if (status === "success")
    return (
      <div
        style={{
          background: themeObj.bgSection,
          borderRadius: 16,
          padding: "48px",
          border: "1px solid #166534",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
        <h3 style={{ color: "#4ade80", margin: "0 0 8px", fontSize: 22 }}>
          Message Sent!
        </h3>
        <p style={{ color: themeObj.textMuted, margin: "0 0 24px" }}>
          Thanks for reaching out. I'll get back to you soon!
        </p>
        <button
          onClick={() => {
            setForm({ name: "", email: "", subject: "", message: "" });
            setStatus("idle");
          }}
          style={{
            padding: "10px 28px",
            borderRadius: 8,
            background: "linear-gradient(90deg,#6366f1,#a855f7)",
            border: "none",
            color: "#fff",
            fontWeight: 700,
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          Send Another
        </button>
      </div>
    );

  return (
    <>
      <style>{contactCss}</style>
      <div
        className="contact-form-wrap"
        style={{ background: themeObj.bgSection }}
      >
        <h3
          style={{
            margin: "0 0 6px",
            fontSize: 20,
            fontWeight: 700,
            color: themeObj.text,
          }}
        >
          Send Me a Message
        </h3>
        <p
          style={{
            margin: "0 0 28px",
            color: themeObj.textFaint,
            fontSize: 14,
          }}
        >
          Open to opportunities, collaborations, or a quick hello.
        </p>
        <div className="contact-grid">
          {["name", "email"].map((k) => (
            <div key={k}>
              <label htmlFor={k} style={labelStyle}>
                {k === "name" ? "Your Name" : "Email Address"}{" "}
                <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                id={k}
                type={k === "email" ? "email" : "text"}
                placeholder={
                  k === "name" ? "e.g. John Doe" : "e.g. john@email.com"
                }
                value={form[k]}
                onChange={(e) => handleChange(k, e.target.value)}
                onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
                onBlur={(e) =>
                  (e.target.style.borderColor = errors[k]
                    ? "#ef4444"
                    : themeObj.border)
                }
                style={inputStyle(k)}
                aria-invalid={errors[k] ? "true" : "false"}
                aria-describedby={errors[k] ? `${k}-error` : undefined}
              />
              {errors[k] && (
                <p
                  id={`${k}-error`}
                  style={{ color: "#ef4444", fontSize: 12, margin: "5px 0 0" }}
                  role="alert"
                >
                  ⚠ {errors[k]}
                </p>
              )}
            </div>
          ))}
        </div>
        <div style={{ marginBottom: 20 }}>
          <label htmlFor="subject" style={labelStyle}>
            Subject <span style={{ color: "#ef4444" }}>*</span>
          </label>
          <input
            id="subject"
            type="text"
            placeholder="e.g. Hiring Inquiry / Job Opportunity"
            value={form.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
            onBlur={(e) =>
              (e.target.style.borderColor = errors.subject
                ? "#ef4444"
                : themeObj.border)
            }
            style={inputStyle("subject")}
            aria-invalid={errors.subject ? "true" : "false"}
            aria-describedby={errors.subject ? "subject-error" : undefined}
          />
          {errors.subject && (
            <p
              id="subject-error"
              style={{ color: "#ef4444", fontSize: 12, margin: "5px 0 0" }}
              role="alert"
            >
              ⚠ {errors.subject}
            </p>
          )}
        </div>
        <div style={{ marginBottom: 28 }}>
          <label htmlFor="message" style={labelStyle}>
            Message <span style={{ color: "#ef4444" }}>*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Write your message here... (min. 20 characters)"
            value={form.message}
            onChange={(e) => handleChange("message", e.target.value)}
            onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
            onBlur={(e) =>
              (e.target.style.borderColor = errors.message
                ? "#ef4444"
                : themeObj.border)
            }
            style={{
              ...inputStyle("message"),
              resize: "vertical",
              minHeight: 120,
            }}
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 5,
            }}
          >
            {errors.message ? (
              <p
                id="message-error"
                style={{ color: "#ef4444", fontSize: 12, margin: 0 }}
                role="alert"
              >
                ⚠ {errors.message}
              </p>
            ) : (
              <span />
            )}
            <span
              style={{
                fontSize: 12,
                color: form.message.length > 0 ? "#6366f1" : themeObj.textDim,
              }}
            >
              {form.message.length} chars
            </span>
          </div>
        </div>
        <button
          onClick={handleSubmit}
          disabled={status === "sending"}
          aria-label="Send message"
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: 10,
            border: "none",
            cursor: status === "sending" ? "not-allowed" : "pointer",
            background:
              status === "sending"
                ? themeObj.border
                : status === "error"
                  ? "#7f1d1d"
                  : "linear-gradient(90deg,#6366f1,#a855f7)",
            color: status === "sending" ? themeObj.textFaint : "#fff",
            fontWeight: 700,
            fontSize: 16,
            transition: "opacity 0.2s",
            letterSpacing: 0.5,
          }}
        >
          {status === "sending"
            ? "⏳ Sending..."
            : status === "error"
              ? "❌ Failed. Try Again."
              : "Send Message →"}
        </button>
      </div>
    </>
  );
}

export default function Contact() {
  const { theme } = useTheme();
  const themeObj = THEMES[theme];

  return (
    <Section id="contact">
      <SectionTitle>Contact</SectionTitle>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 32,
        }}
      >
        {[
          {
            label: "📧 Email",
            href: "mailto:rajoriyapratik@gmail.com",
            text: "rajoriyapratik@gmail.com",
            aria: "Send email to rajoriyapratik@gmail.com",
          },
          {
            label: "💼 LinkedIn",
            href: "https://www.linkedin.com/in/pratik-rajoriya-3969a9230/",
            text: "pratik-rajoriya",
            aria: "View LinkedIn profile",
          },
          {
            label: "🐙 GitHub",
            href: "https://github.com/Pratik6265/",
            text: "Pratik6265",
            aria: "View GitHub profile",
          },
        ].map((c) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noreferrer"
            aria-label={c.aria}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              padding: "16px 28px",
              borderRadius: 12,
              background: themeObj.bgSection,
              border: "1px solid #1e1e3a",
              textDecoration: "none",
              minWidth: 160,
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.borderColor = "#6366f1")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.borderColor = themeObj.border)
            }
          >
            <span style={{ fontSize: 14, color: "#a855f7", fontWeight: 600 }}>
              {c.label}
            </span>
            <span style={{ fontSize: 13, color: themeObj.textFaint }}>
              {c.text}
            </span>
          </a>
        ))}
      </div>
      <ContactForm />
    </Section>
  );
}
