export default function ErrorMessage({ msg }) {
  if (!msg) return null;
  return <p style={{ color: "red", textAlign: "center" }}>{msg}</p>;
}
