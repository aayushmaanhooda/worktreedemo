import { useState } from "react";

export default function App() {
  const [fortune, setFortune] = useState("Click the button to reveal your fortune.");
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);

  async function getFortune() {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/fortune");
      const data = await res.json();
      setFortune(data.fortune);
      setCount((c) => c + 1);
    } catch {
      setFortune("Could not reach the backend. Is it running on port 8000?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>🥠 Random Fortune</h1>
        <p style={styles.fortune}>{fortune}</p>
        <button style={styles.button} onClick={getFortune} disabled={loading}>
          {loading ? "Reading the stars..." : "Get Fortune"}
        </button>
        <p style={styles.count}>Fortunes revealed: {count}</p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "system-ui, sans-serif",
    background: "#0f172a",
  },
  card: {
    background: "#1e293b",
    padding: "2.5rem",
    borderRadius: "16px",
    textAlign: "center",
    maxWidth: "420px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
  },
  title: { color: "#f8fafc", marginBottom: "1rem" },
  fortune: { color: "#cbd5e1", fontSize: "1.1rem", minHeight: "3rem" },
  count: { color: "#64748b", fontSize: "0.9rem", marginTop: "1rem" },
  button: {
    marginTop: "1.5rem",
    padding: "0.75rem 1.5rem",
    fontSize: "1rem",
    border: "none",
    borderRadius: "8px",
    background: "#6366f1",
    color: "white",
    cursor: "pointer",
  },
};
