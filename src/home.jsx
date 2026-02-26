export default function Home() {
  return (
    <div style={wrap}>
      <div style={card}>
        <h1 style={title}>Snupdrack</h1>

        <p style={subtitle}>
          Servicios digitales • Streaming • Trámites • Accesos
        </p>

        <div style={buttons}>
          <a
            href="https://wa.me/529511814732"
            target="_blank"
            style={btnPrimary}
          >
            Pedir por WhatsApp
          </a>

          <a href="/servicios" style={btnGhost}>
            Ver servicios
          </a>
        </div>
      </div>
    </div>
  );
}

const wrap = {
  minHeight: "100vh",
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background:
    "radial-gradient(circle at top left, rgba(0,255,180,0.18), transparent), radial-gradient(circle at bottom right, rgba(162,0,255,0.18), transparent), #07070b",
  color: "white",
  fontFamily: "system-ui"
};

const card = {
  border: "1px solid rgba(255,255,255,0.12)",
  background: "rgba(255,255,255,0.04)",
  padding: 50,
  borderRadius: 24,
  backdropFilter: "blur(10px)",
  textAlign: "center",
  maxWidth: 520,
  width: "100%"
};

const title = {
  fontSize: 52,
  margin: 0,
  background: "linear-gradient(90deg, #00ffb4, #a200ff)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
};

const subtitle = {
  opacity: 0.75,
  marginTop: 12
};

const buttons = {
  marginTop: 28,
  display: "flex",
  gap: 12,
  justifyContent: "center",
  flexWrap: "wrap"
};

const btnPrimary = {
  padding: "14px 22px",
  borderRadius: 16,
  background: "linear-gradient(90deg, #00ffb4, #a200ff)",
  color: "black",
  fontWeight: 900,
  textDecoration: "none"
};

const btnGhost = {
  padding: "14px 22px",
  borderRadius: 16,
  border: "1px solid rgba(255,255,255,0.25)",
  background: "transparent",
  color: "white",
  fontWeight: 700,
  textDecoration: "none"
};