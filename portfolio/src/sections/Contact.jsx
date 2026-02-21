import { useState } from "react";
import FadeIn from "../components/FadeIn";
import portfolioData from "../data/portfolioData";

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactLinks = [
    {
      label: "Email",
      value: portfolioData.contact.email,
      action: copyEmail,
      hint: copied ? "Copied!" : "Click to copy",
    },
    {
      label: "GitHub",
      value: portfolioData.contact.github,
      href: `https://${portfolioData.contact.github}`,
    },
    {
      label: "LinkedIn",
      value: portfolioData.contact.linkedin,
      href: `https://${portfolioData.contact.linkedin}`,
    },
    {
      label: "Twitter",
      value: portfolioData.contact.twitter,
    },
  ];

  return (
    <section
      id="contact"
      style={{
        padding: "100px clamp(24px, 5vw, 80px) 80px",
        background: "#1a1814",
        color: "#fcfcfa",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <FadeIn>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.75rem",
              color: "#666",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            04 — Contact
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 5vw, 4rem)",
              fontWeight: 700,
              color: "#fcfcfa",
              lineHeight: 1.1,
              marginBottom: "20px",
            }}
          >
            Let's work together.
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1.05rem",
              color: "#aaa",
              lineHeight: 1.7,
              maxWidth: "480px",
              marginBottom: "56px",
            }}
          >
            I'm always open to new opportunities and interesting conversations.
            Say hello!
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "60px",
            }}
          >
            {contactLinks.map((item) => (
              <a
                key={item.label}
                href={item.href || undefined}
                onClick={item.action}
                target={item.href ? "_blank" : undefined}
                rel="noreferrer"
                className="contact-link"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "20px 28px",
                  border: "1px solid #333",
                  borderRadius: "3px",
                  textDecoration: "none",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  minWidth: "180px",
                }}
              >
                <span
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "0.7rem",
                    color: "#666",
                    letterSpacing: "0.1em",
                    marginBottom: "8px",
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.88rem",
                    color: "#fcfcfa",
                  }}
                >
                  {item.hint && (
                    <span style={{ fontSize: "0.75rem", color: "#777" }}>
                      {item.hint} ·{" "}
                    </span>
                  )}
                  {item.value}
                </span>
              </a>
            ))}
          </div>
        </FadeIn>

        <div
          style={{
            borderTop: "1px solid #2a2820",
            paddingTop: "32px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.75rem",
              color: "#555",
            }}
          >
            © 2025 {portfolioData.name}
          </span>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "0.9rem",
              color: "#555",
              fontStyle: "italic",
            }}
          >
            Designed & built with care.
          </span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
