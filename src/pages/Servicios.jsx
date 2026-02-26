import { useEffect, useMemo, useState } from "react";

const WHATSAPP = "529511814732";

export default function Servicios() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    fetch("/content/servicios.json")
      .then((r) => r.json())
      .then((data) => setItems(data.items || []))
      .catch(() => setItems([]));
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return items;
    return items.filter((x) =>
      String(x.servicio || "").toLowerCase().includes(query)
    );
  }, [items, q]);

  function waLink(item) {
    const msg = `Hola, quiero comprar este servicio ✅

Servicio: ${item.servicio || ""}
Duración: ${item.duracion || ""}
Dispositivos: ${item.dispositivos ?? ""}
Precio: $${item.precio ?? ""}

¿Disponible? ¿Cómo sería la entrega?`;

    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  }

  return (
    <div style={wrap}>
      <div style={container}>
        <div style={topBar}>
          <h1 style={title}>Servicios</h1>

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar servicio…"
            style={search}
          />
        </div>

        <div style={grid}>
          {filtered.map((s, i) => (
            <div key={i} style={card}>
              <div style={row}>
                <strong style={{ maxWidth: 220 }}>{s.servicio}</strong>
                <strong>${s.precio}</strong>
              </div>

              <div style={meta}>
                {s.duracion ? <span>⏱ {s.duracion}</span> : null}
                {s.dispositivos ? <span>📱 {s.dispositivos} disp.</span> : null}
              </div>

              {s.entrega ? <div style={desc}>📦 {s.entrega}</div> : null}
              {s.comentario ? <div style={desc}>📝 {s.comentario}</div> : null}

              {s.imagen ? (
                <img src={s.imagen} alt={s.servicio} style={img} loading="lazy" />
              ) : null}

              <a href={waLink(s)} target="_blank" rel="noreferrer" style={btn}>
                Lo quiero (WhatsApp)
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const wrap = {
  minHeight: "100vh",
  width: "100%",
  background:
    "radial-gradient(circle at top left, rgba(0,255,180,0.18), transparent), radial-gradient(circle at bottom right, rgba(162,0,255,0.18), transparent), #07070b",
  color: "white",
  padding: 26,
  fontFamily: "system-ui",
};

const container = { maxWidth: 1100, margin: "0 auto" };

const topBar = {
  display: "flex",
  gap: 12,
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
};

const title = {
  fontSize: 42,
  margin: 0,
  background: "linear-gradient(90deg, #00ffb4, #a200ff)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const search = {
  padding: "10px 12px",
  borderRadius: 14,
  border: "1px solid rgba(255,255,255,0.18)",
  background: "rgba(0,0,0,0.25)",
  color: "white",
  outline: "none",
  minWidth: 260,
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: 14,
  marginTop: 18,
};

const card = {
  border: "1px solid rgba(255,255,255,0.12)",
  background: "rgba(255,255,255,0.04)",
  padding: 16,
  borderRadius: 18,
  backdropFilter: "blur(8px)",
};

const row = { display: "flex", justifyContent: "space-between", gap: 12 };

const meta = {
  display: "flex",
  gap: 10,
  opacity: 0.8,
  marginTop: 8,
  fontSize: 13,
  flexWrap: "wrap",
};

const desc = { opacity: 0.8, marginTop: 8, fontSize: 13 };

const img = {
  width: "100%",
  marginTop: 12,
  borderRadius: 14,
  border: "1px solid rgba(255,255,255,0.12)",
};

const btn = {
  display: "block",
  marginTop: 14,
  width: "100%",
  textAlign: "center",
  padding: 12,
  borderRadius: 14,
  background: "linear-gradient(90deg, #00ffb4, #a200ff)",
  fontWeight: 900,
  color: "black",
  textDecoration: "none",
};