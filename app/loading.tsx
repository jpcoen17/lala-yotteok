export default function Loading() {
  return (
    <div style={{ minHeight: "100vh", background: "#FFF6EF", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 14, animation: "floatY 1s ease-in-out infinite" }}>🍜</div>
        <p className="font-heading" style={{ fontWeight: 700, fontSize: 20, color: "#2B2B2B", marginBottom: 6 }}>Loading...</p>
        <p style={{ color: "#705C50", fontSize: 14 }}>Menyiapkan Korean goodness untuk kamu ᕱ ᕱ</p>
      </div>
    </div>
  );
}
