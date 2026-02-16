import { useEffect, useState } from "react";

const API = "http://127.0.0.1:8001";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    id: "",
    name: "",
    description: "",
    price: "",
    buy_link: "",
    images: "",
    video_url: "",
  });

  const loadProducts = () => {
    fetch(`${API}/api/products`)
      .then((res) => res.json())
      .then(setProducts);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const saveProduct = () => {
    const product = {
      ...form,
      images: form.images.split(",").map((i) => i.trim()),
    };

    const method = form.id ? "PUT" : "POST";
    const url = form.id
      ? `${API}/api/products/${form.id}`
      : `${API}/api/products`;

    if (!form.id) product.id = crypto.randomUUID();

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    }).then(() => {
      setForm({
        id: "",
        name: "",
        description: "",
        price: "",
        buy_link: "",
        images: "",
        video_url: "",
      });
      loadProducts();
    });
  };

  const editProduct = (p) => {
    setForm({
      ...p,
      images: p.images.join(", "),
    });
  };

  const deleteProduct = (id) => {
    fetch(`${API}/api/products/${id}`, { method: "DELETE" }).then(loadProducts);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ color: "#dc2626" }}>Admin Dashboard</h1>

      <h2>{form.id ? "Edit Product" : "Add Product"}</h2>

      <input placeholder="Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} /><br /><br />

      <input placeholder="Description" value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })} /><br /><br />

      <input placeholder="Price" value={form.price}
        onChange={e => setForm({ ...form, price: e.target.value })} /><br /><br />

      <input placeholder="Buy Link (CFX / FiveM)" value={form.buy_link}
        onChange={e => setForm({ ...form, buy_link: e.target.value })} /><br /><br />

      <input placeholder="Images (comma separated URLs)" value={form.images}
        onChange={e => setForm({ ...form, images: e.target.value })} /><br /><br />

      <input placeholder="YouTube Embed URL" value={form.video_url}
        onChange={e => setForm({ ...form, video_url: e.target.value })} /><br /><br />

      <button onClick={saveProduct}>
        {form.id ? "Update Product" : "Add Product"}
      </button>

      <hr style={{ margin: "40px 0" }} />

      <h2>Products</h2>
      {products.map((p) => (
        <div key={p.id} style={{ borderBottom: "1px solid #333", padding: "10px 0" }}>
          <strong>{p.name}</strong> — {p.price}
          <br />
          <button onClick={() => editProduct(p)}>Edit</button>
          <button onClick={() => deleteProduct(p.id)} style={{ marginLeft: "10px" }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
