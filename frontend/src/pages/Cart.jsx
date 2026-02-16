import Navbar from "../components/Navbar";

export default function Cart() {
  return (
    <div style={{ background: "#0b0b0b", minHeight: "100vh", color: "#fff" }}>
      <Navbar />
      <div style={{ padding: "60px" }}>
        <h1 style={{ color: "#dc2626" }}>Cart</h1>
        <p>Cart functionality will redirect to Tebex / CFX.</p>
      </div>
    </div>
  );
}
