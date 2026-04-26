// TODO (Lab Task): Display your new field here
// Add a line like: <p style={styles.meta}>Category: {item.fieldName}</p>

export default function ItemCard({ item, onEdit, onDelete }) {
  return (
    <div style={styles.card}>
      <div style={styles.topRow}>
        <h3 style={styles.name}>{item.name}</h3>
        <span style={item.inStock ? styles.badgeGreen : styles.badgeRed}>
          {item.inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      {item.description && (
        <p style={styles.desc}>{item.description}</p>
      )}

      <p style={styles.price}>LKR {Number(item.price).toLocaleString()}</p>
      <p style={styles.category}>Category: {Number(item.category).toLocaleString()}</p>
      <p style={styles.serialNo}>SerialNo: {Number(item.serialNo).toLocaleString()}</p>

      {/* ============================================== */}
      {/* TODO (Lab Task): Show your new field here      */}
      {/* Example: <p style={styles.meta}>Category: {item.category}</p> */}
      {/* ============================================== */}

      <p style={styles.date}>
        Added: {new Date(item.createdAt).toLocaleDateString()}
      </p>

      <div style={styles.btnRow}>
        <button onClick={() => onEdit(item)} style={styles.btnEdit}>Edit</button>
        <button onClick={() => onDelete(item._id)} style={styles.btnDelete}>Delete</button>
      </div>
    </div>
  );
}

const styles = {
  card: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 20, display: "flex", flexDirection: "column", gap: 6 },
  topRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 },
  name: { fontSize: 16, fontWeight: 600, color: "#111" },
  badgeGreen: { fontSize: 11, fontWeight: 500, background: "#dcfce7", color: "#15803d", padding: "2px 10px", borderRadius: 20, whiteSpace: "nowrap" },
  badgeRed: { fontSize: 11, fontWeight: 500, background: "#fee2e2", color: "#b91c1c", padding: "2px 10px", borderRadius: 20, whiteSpace: "nowrap" },
  desc: { fontSize: 13, color: "#6b7280", lineHeight: 1.5 },
  price: { fontSize: 15, fontWeight: 600, color: "#2563eb" },
  meta: { fontSize: 13, color: "#6b7280" },
  date: { fontSize: 11, color: "#9ca3af" },
  btnRow: { display: "flex", gap: 8, marginTop: 8 },
  btnEdit: { flex: 1, background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe", borderRadius: 6, padding: "6px 0", fontSize: 13, cursor: "pointer", fontWeight: 500 },
  btnDelete: { flex: 1, background: "#fff1f2", color: "#e11d48", border: "1px solid #fecdd3", borderRadius: 6, padding: "6px 0", fontSize: 13, cursor: "pointer", fontWeight: 500 },
};
