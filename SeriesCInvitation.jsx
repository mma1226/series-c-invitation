import { useState, useRef, useEffect } from "react";

const PAPER = "#efece4";
const PLATE = "#f1eee7";
const TEXT = "#e4e0d6";
const INK = "#3a352c";
const SOFT = "#b6b0a1";

const EMB = {
  color: TEXT,
  textShadow:
    "var(--hlx) var(--hly) 1.4px rgba(255,255,255,.95), var(--shx) var(--shy) 1.6px rgba(60,52,38,.30)",
};

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function SeriesCInvitation() {
  const [rsvp, setRsvp] = useState("idle");
  const [name, setName] = useState("");
  const [plusOne, setPlusOne] = useState(false);
  const [hint, setHint] = useState(true);
  const rootRef = useRef(null);
  const sheetRef = useRef(null);
  const lightRef = useRef(null);

  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href =
      "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Fraunces:ital,opsz,wght@1,9..144,400..500&display=swap";
    document.head.appendChild(l);
    const t = setTimeout(() => setHint(false), 4500);
    return () => {
      clearTimeout(t);
      try { document.head.removeChild(l); } catch (e) {}
    };
  }, []);

  const onMove = (e) => {
    const s = sheetRef.current, r = rootRef.current;
    if (!s || !r) return;
    const rect = s.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const clamp = (v) => Math.max(-1, Math.min(1, v));
    const lx = clamp((e.clientX - cx) / (rect.width / 2));
    const ly = clamp((e.clientY - cy) / (rect.height / 2) - 0.4);
    const k = 1.9;
    r.style.setProperty("--hlx", (lx * k).toFixed(2) + "px");
    r.style.setProperty("--hly", (ly * k).toFixed(2) + "px");
    r.style.setProperty("--shx", (-lx * k).toFixed(2) + "px");
    r.style.setProperty("--shy", (-ly * k).toFixed(2) + "px");
    s.style.transition = "none";
    s.style.transform = `perspective(1500px) rotateX(${(-ly * 4).toFixed(2)}deg) rotateY(${(lx * 4.5).toFixed(2)}deg)`;
    if (lightRef.current) {
      lightRef.current.style.background =
        `radial-gradient(420px circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(255,255,255,.55), rgba(255,255,255,0) 60%)`;
    }
    if (hint) setHint(false);
  };

  const onLeave = () => {
    const s = sheetRef.current, r = rootRef.current;
    if (r) {
      r.style.setProperty("--hlx", "0px"); r.style.setProperty("--hly", "-1.7px");
      r.style.setProperty("--shx", "0px"); r.style.setProperty("--shy", "1.7px");
    }
    if (s) { s.style.transition = "transform .7s cubic-bezier(.2,.8,.2,1)"; s.style.transform = "perspective(1500px) rotateX(0deg) rotateY(0deg)"; }
    if (lightRef.current) lightRef.current.style.background = "transparent";
  };

  const markFilter =
    "drop-shadow(var(--hlx) var(--hly) 1px rgba(255,255,255,.95)) drop-shadow(var(--shx) var(--shy) 1.2px rgba(60,52,38,.3))";

  const recessed = {
    background: PAPER, border: "none", borderRadius: 9,
    boxShadow: "inset 0 2px 4px rgba(60,52,38,.18), inset 0 -1px 1px rgba(255,255,255,.55)",
    fontFamily: "'Inter', system-ui, sans-serif", color: INK,
  };

  return (
    <div
      ref={rootRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        position: "relative", width: "100%", height: "100vh", minHeight: 660, overflow: "hidden",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 40,
        background: "radial-gradient(130% 130% at 50% 38%, #242322 0%, #131211 55%, #090807 100%)",
        fontFamily: "'Inter', system-ui, sans-serif", userSelect: "none",
        "--hlx": "0px", "--hly": "-1.7px", "--shx": "0px", "--shy": "1.7px",
      }}
    >
      <div
        ref={sheetRef}
        style={{
          position: "relative", width: "min(500px,92vw)", height: "min(82vh,700px)",
          background: PAPER, borderRadius: 3, overflow: "hidden", transformStyle: "preserve-3d",
          transform: "perspective(1500px)",
          boxShadow: "0 55px 110px -28px rgba(0,0,0,.85), 0 18px 44px -18px rgba(0,0,0,.55), 0 1px 0 rgba(255,255,255,.15)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36,
        }}
      >
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.05, mixBlendMode: "multiply", backgroundImage: NOISE }} />
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", boxShadow: "inset 0 0 160px rgba(60,52,38,.10)" }} />
        <div ref={lightRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "soft-light", background: "transparent" }} />

        {/* debossed plaque */}
        <div style={{
          width: "min(380px,80%)", padding: "32px 38px", borderRadius: 22, background: PLATE,
          display: "flex", alignItems: "center", gap: 22,
          boxShadow: "inset 0 3px 7px rgba(60,52,38,.11), inset 0 -3px 7px rgba(255,255,255,.6), 0 2px 6px -3px rgba(60,52,38,.12)",
        }}>
          <div style={{
            width: 16, height: 16, borderRadius: "50%", flexShrink: 0, background: PAPER,
            boxShadow: "inset 0 2px 3px rgba(60,52,38,.32), inset 0 -1px 1px rgba(255,255,255,.5)",
          }} />
          <div style={{ textAlign: "left", lineHeight: 1.34 }}>
            <div style={{ ...EMB, fontSize: 25, fontWeight: 600, letterSpacing: 1.5 }}>SERIES&nbsp;C</div>
            <div style={{ ...EMB, fontSize: 19, fontWeight: 500, letterSpacing: 1.2 }}>25.06.2026 &middot; 18:30</div>
            <div style={{ ...EMB, fontSize: 15, fontWeight: 500, letterSpacing: 1.5 }}>LEGION OF HONOR, SF</div>
          </div>
        </div>

        <div style={{ ...EMB, color: "#dad5c9", fontFamily: "'Fraunces', Georgia, serif", fontStyle: "italic", fontSize: 22, textAlign: "center" }}>
          Come think with us.
        </div>

        <div style={{ minHeight: 34, display: "flex", alignItems: "center" }}>
          {rsvp === "idle" && (
            <button onClick={() => setRsvp("form")} style={{
              background: "none", border: "none", cursor: "pointer", padding: 6,
              ...EMB, color: SOFT, fontFamily: "'Inter', sans-serif",
              fontSize: 12, fontWeight: 500, letterSpacing: 4, textTransform: "uppercase",
            }}>RSVP &rarr;</button>
          )}
          {rsvp === "form" && (
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name"
                style={{ ...recessed, padding: "8px 12px", fontSize: 13, letterSpacing: 1, outline: "none", width: 150, textAlign: "center" }} />
              <button onClick={() => setPlusOne(!plusOne)} style={{
                ...recessed, cursor: "pointer", padding: "8px 12px", fontSize: 12, letterSpacing: 1,
                boxShadow: plusOne ? "inset 0 2px 5px rgba(60,52,38,.28)" : recessed.boxShadow,
                color: plusOne ? INK : SOFT,
              }}>{plusOne ? "+1 \u2713" : "+1?"}</button>
              <button onClick={() => name.trim() && setRsvp("done")} disabled={!name.trim()} style={{
                background: PLATE, border: "none", borderRadius: 9, cursor: name.trim() ? "pointer" : "default",
                padding: "9px 16px", fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: 2,
                color: name.trim() ? INK : SOFT, textTransform: "uppercase",
                boxShadow: "0 1px 2px rgba(60,52,38,.15), inset 0 -2px 3px rgba(60,52,38,.08), inset 0 1px 1px rgba(255,255,255,.7)",
              }}>Reply</button>
            </div>
          )}
          {rsvp === "done" && (
            <div style={{ ...EMB, color: "#dad5c9", fontFamily: "'Fraunces', Georgia, serif", fontStyle: "italic", fontSize: 17, textAlign: "center" }}>
              Wonderful{name ? `, ${name.trim()}` : ""}{plusOne ? " (and guest)" : ""}. See you on the 25th.
            </div>
          )}
        </div>

        {/* ---- Official Modal lockup, flattened to the paper tone and embossed into the sheet ---- */}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: "8%", display: "flex", flexDirection: "column", alignItems: "center", gap: 13 }}>
          <img src="modal-logo-mono.svg" alt="Modal" width={170} height={32} style={{ display: "block", width: 170, height: "auto", filter: markFilter }} />
          <div style={{ ...EMB, color: SOFT, fontSize: 9, fontWeight: 500, letterSpacing: 5, fontFamily: "'Inter', sans-serif" }}>SERIES&nbsp;C</div>
        </div>
      </div>

      {hint && (
        <div style={{
          position: "absolute", bottom: 24, left: 0, right: 0, textAlign: "center",
          fontFamily: "'Inter', sans-serif", fontSize: 10, letterSpacing: 3, textTransform: "uppercase",
          color: "rgba(255,255,255,.4)", transition: "opacity .6s",
        }}>Move your cursor to catch the light</div>
      )}
    </div>
  );
}
