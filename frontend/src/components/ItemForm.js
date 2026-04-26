import { useState, useEffect } from "react";

// TODO (Lab Task): Add your new field to this form
// 1. Add it to initialState below
// 2. Add an <input> or <select> for it inside the form JSX
// 3. Make sure it's included in the onSubmit call

const initialState = {
  name: "",
  description: "",
  price: "",
  inStock: true,
  category: "General",
  serialNo: " ",
  // ADD YOUR NEW FIELD HERE: fieldName: ""
};

export default function ItemForm({ onSubmit, editItem, onCancel }) {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editItem) {
      setForm({
        name: editItem.name || "",
        description: editItem.description || "",
        price: editItem.price || "",
        inStock: editItem.inStock ?? true,
        category: editItem.category || "General",
        serialNo: editItem.serialNo || "",
        // ADD YOUR NEW FIELD HERE: fieldName: editItem.fieldName || ""
      });
    } else {
      setForm(initialState);
    }
  }, [editItem]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim()) return setError("Name is required.");
    if (form.price === "" || isNaN(form.price)) return setError("Valid price is required.");
    setLoading(true);
    try {
      await onSubmit({ ...form, price: Number(form.price) });
      setForm(initialState);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.heading}>{editItem ? "Edit Item" : "Add New Item"}</h2>

      {error && <div style={styles.error}>{error}</div>}

      <div style={styles.field}>
        <label style={styles.label}>Name *</label>
        <input
          style={styles.input}
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter item name"
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Description</label>
        <textarea
          style={{ ...styles.input, height: 80, resize: "vertical" }}
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Enter description"
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Price (LKR) *</label>
        <input
          style={styles.input}
          name="price"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={handleChange}
          placeholder="0.00"
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Category</label>
        <select
          style={styles.input}
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="General">General</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Serial Number</label>
        <input
          style={styles.input}
          name="serialNo"
          type="number"
          value={form.serialNo}
          onChange={handleChange}
          placeholder="Enter serial number"
        />
      </div>

      {/* ================================================ */}
      {/* TODO (Lab Task): Add your new field input below  */}
      {/* ================================================ */}

      <div style={styles.checkRow}>
        <input
          type="checkbox"
          name="inStock"
          checked={form.inStock}
          onChange={handleChange}
          id="inStock"
        />
        <label htmlFor="inStock" style={{ fontSize: 14 }}>In Stock</label>
      </div>

      <div style={styles.btnRow}>
        <button type="submit" style={styles.btnPrimary} disabled={loading}>
          {loading ? "Saving..." : editItem ? "Update Item" : "Add Item"}
        </button>
        {editItem && (
          <button type="button" onClick={onCancel} style={styles.btnSecondary}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

const styles = {
  form: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 24, marginBottom: 24 },
  heading: { fontSize: 18, fontWeight: 600, marginBottom: 16, color: "#111" },
  field: { marginBottom: 14 },
  label: { display: "block", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 6 },
  input: { width: "100%", padding: "8px 12px", border: "1px solid #d1d5db", borderRadius: 6, fontSize: 14, outline: "none", boxSizing: "border-box" },
  checkRow: { display: "flex", alignItems: "center", gap: 8, marginBottom: 16 },
  btnRow: { display: "flex", gap: 10 },
  btnPrimary: { background: "#2563eb", color: "#fff", border: "none", borderRadius: 6, padding: "9px 20px", fontSize: 14, cursor: "pointer", fontWeight: 500 },
  btnSecondary: { background: "#f3f4f6", color: "#374151", border: "1px solid #d1d5db", borderRadius: 6, padding: "9px 20px", fontSize: 14, cursor: "pointer" },
  error: { background: "#fef2f2", border: "1px solid #fca5a5", color: "#b91c1c", borderRadius: 6, padding: "8px 12px", fontSize: 13, marginBottom: 12 },
};
