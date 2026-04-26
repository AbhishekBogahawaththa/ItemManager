import { useState, useEffect, useCallback } from "react";
import ItemForm from "./components/ItemForm";
import ItemCard from "./components/ItemCard";
import { getItems, createItem, updateItem, deleteItem } from "./api/itemApi";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getItems();
      setItems(res.data.data);
    } catch (err) {
      setError("Failed to load items. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleSubmit = async (formData) => {
    if (editItem) {
      await updateItem(editItem._id, formData);
      setEditItem(null);
    } else {
      await createItem(formData);
    }
    fetchItems();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    await deleteItem(id);
    fetchItems();
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.logo}>Item Manager</h1>
        <span style={styles.count}>{items.length} items</span>
      </header>

      <main style={styles.main}>
        <div style={styles.left}>
          <ItemForm
            onSubmit={handleSubmit}
            editItem={editItem}
            onCancel={() => setEditItem(null)}
          />
        </div>

        <div style={styles.right}>
          {loading && <p style={styles.msg}>Loading items...</p>}
          {error && <p style={styles.errMsg}>{error}</p>}
          {!loading && !error && items.length === 0 && (
            <p style={styles.msg}>No items yet. Add your first item!</p>
          )}
          <div style={styles.grid}>
            {items.map((item) => (
              <ItemCard
                key={item._id}
                item={item}
                onEdit={setEditItem}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#f9fafb", fontFamily: "system-ui, sans-serif" },
  header: { background: "#fff", borderBottom: "1px solid #e5e7eb", padding: "16px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  logo: { fontSize: 22, fontWeight: 700, color: "#111" },
  count: { fontSize: 13, color: "#6b7280", background: "#f3f4f6", padding: "4px 12px", borderRadius: 20 },
  main: { display: "flex", gap: 32, padding: 32, maxWidth: 1100, margin: "0 auto", flexWrap: "wrap" },
  left: { flex: "0 0 340px", minWidth: 280 },
  right: { flex: 1, minWidth: 280 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 },
  msg: { color: "#6b7280", fontSize: 14, textAlign: "center", padding: 40 },
  errMsg: { color: "#b91c1c", fontSize: 14, textAlign: "center", padding: 20, background: "#fef2f2", borderRadius: 8 },
};

export default App;
