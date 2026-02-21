import portfolioData from "../data/portfolioData";

function Nav({ active }) {
  const links = ["About", "Skills", "Projects", "Contact"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "rgba(252,252,250,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #ece9e3",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 clamp(24px, 5vw, 80px)",
        height: "64px",
      }}
    >
      <span
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "1.15rem",
          fontWeight: 700,
          color: "#1a1814",
          letterSpacing: "-0.01em",
        }}
      >
        {portfolioData.name}
      </span>
      <div style={{ display: "flex", gap: "36px" }}>
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.88rem",
              color: active === l.toLowerCase() ? "#1a1814" : "#888",
              fontWeight: active === l.toLowerCase() ? 600 : 400,
              textDecoration: "none",
              transition: "color 0.2s",
              letterSpacing: "0.02em",
            }}
          >
            {l}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Nav;
