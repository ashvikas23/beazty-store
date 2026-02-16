import { useEffect, useState } from "react";

const API_BASE = "http://127.0.0.1:8001";
const ADMIN_KEY = "b3azty-admin-2026";

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [images, setImages] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [buyLink, setBuyLink] = useState("");
  const [loading, setLoading] = useState(false);

  const loadProducts = async () => {
    const res = await fetch(`${API_BASE}/api/products`);
    const data = await res.json();
    setProducts(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProduct = async () => {
    if (!name || !price || !buyLink) {
      alert("Name, price and buy link required");
      return;
    }

    setLoading(true);
    await fetch(`${API_BASE}/api/admin/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Admin-Key": ADMIN_KEY,
      },
      body: JSON.stringify({
        name,
        description,
        price,
        images: images.split(",").map(i => i.trim()).filter(Boolean),
        buy_link: buyLink,
        video_url: videoUrl || null,
      }),
    });

    setName("");
    setDescription("");
    setPrice("");
    setImages("");
    setVideoUrl("");
    setBuyLink("");
    setLoading(false);
    loadProducts();
  };

  const deleteProduct = async (id) => {
    if (!confirm("Delete this product?")) return;

    await fetch(`${API_BASE}/api/admin/products/${id}`, {
      method: "DELETE",
      headers: {
        "X-Admin-Key": ADMIN_KEY,
      },
    });

    loadProducts();
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-extrabold text-[#dc2626] mb-10">
          Admin Panel
        </h1>

        {/* ADD PRODUCT */}
        <div className="bg-[#0f0f0f] border border-[#1f1f1f] rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold mb-6">Add Product</h2>

          <FormInput label="Name" value={name} onChange={setName} />
          <FormTextarea label="Description" value={description} onChange={setDescription} />
          <FormInput label="Price" value={price} onChange={setPrice} />
          <FormInput label="Images (comma separated)" value={images} onChange={setImages} />
          <FormInput label="Video Embed URL" value={videoUrl} onChange={setVideoUrl} />
          <FormInput label="Tebex / CFX Buy Link" value={buyLink} onChange={setBuyLink} />

          <button
            onClick={addProduct}
            disabled={loading}
            className="mt-6 w-full bg-[#dc2626] hover:bg-[#b91c1c]
                       py-4 rounded-lg font-bold transition disabled:opacity-50"
          >
            {loading ? "Adding…" : "Add Product"}
          </button>
        </div>

        {/* PRODUCT LIST */}
        <h2 className="text-2xl font-bold mb-6">Existing Products</h2>

        {products.length === 0 ? (
          <p className="text-gray-400">No products yet.</p>
        ) : (
          <div className="space-y-4">
            {products.map(p => (
              <div
                key={p.id}
                className="flex items-center justify-between
                           bg-[#0f0f0f] border border-[#1f1f1f]
                           rounded-xl px-6 py-4"
              >
                <div>
                  <p className="font-bold text-[#ef4444]">{p.name}</p>
                  <p className="text-sm text-gray-400">{p.price}</p>
                </div>

                <button
                  onClick={() => deleteProduct(p.id)}
                  className="text-sm bg-[#7f1d1d] hover:bg-[#991b1b]
                             px-4 py-2 rounded-md transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

/* ---------- helpers ---------- */

function FormInput({ label, value, onChange }) {
  return (
    <div className="mb-4">
      <label className="block text-sm text-gray-400 mb-1">{label}</label>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-black border border-[#1f1f1f]
                   rounded-lg px-4 py-3 focus:outline-none
                   focus:border-[#dc2626]"
      />
    </div>
  );
}

function FormTextarea({ label, value, onChange }) {
  return (
    <div className="mb-4">
      <label className="block text-sm text-gray-400 mb-1">{label}</label>
      <textarea
        rows={4}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-black border border-[#1f1f1f]
                   rounded-lg px-4 py-3 focus:outline-none
                   focus:border-[#dc2626]"
      />
    </div>
  );
}