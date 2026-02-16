import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { API_BASE } from "../config";
import Footer from "../components/Footer";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/products`)
      .then((res) => res.json())
      .then((data) => {
        const found = Array.isArray(data)
          ? data.find((p) => p.id === id)
          : null;
        setProduct(found);
      });
  }, [id]);

  if (!product) {
    return (
      <div className="bg-black min-h-screen text-white">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-24">
          <p className="text-gray-400">Loading product…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#dc2626] mb-6">
          {product.name}
        </h1>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          
          {/* LEFT — IMAGES */}
          <div className="space-y-6">
            {product.images && product.images.length > 0 ? (
              product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt=""
                  className="w-full rounded-2xl border border-[#1f1f1f]"
                />
              ))
            ) : (
              <img
                src="https://placehold.co/800x500/000/ff0000"
                className="w-full rounded-2xl border border-[#1f1f1f]"
                alt=""
              />
            )}
          </div>

          {/* RIGHT — INFO */}
          <div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {product.description}
            </p>

            <div className="text-3xl font-bold mb-8">
              {product.price}
            </div>

            <button
              onClick={() => window.open(product.buy_link, "_blank")}
              className="bg-[#dc2626] hover:bg-[#b91c1c]
                         px-8 py-4 rounded-lg
                         font-bold tracking-wide
                         transition"
            >
              Buy via Tebex / CFX
            </button>
          </div>
        </div>

        {/* VIDEO */}
        {product.video_url && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-[#ef4444] mb-6">
              Preview
            </h2>
            <div className="aspect-video rounded-2xl overflow-hidden border border-[#1f1f1f]">
              <iframe
                src={product.video_url}
                className="w-full h-full"
                allowFullScreen
                title="Product video"
              />
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}