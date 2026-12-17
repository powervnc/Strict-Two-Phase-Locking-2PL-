export default function StatusBar({ status }) {
  return <div style={{ fontWeight: "bold", margin: "10px 0" }}>Transaction Status: {status || "Idle"}</div>;
}
