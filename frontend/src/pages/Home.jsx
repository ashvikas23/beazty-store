import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { API_BASE } from "../config";
import Footer from "../components/Footer";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/products`)
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]));
  }, []);

  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-14 md:py-20">
        <h1 className="text-5xl font-extrabold tracking-tight text-[#dc2626] mb-4">
          FiveM Assets Store
        </h1>
        <p className="text-gray-400 max-w-xl">
          Premium FiveM accounts, assets and services. Instant delivery via
          Tebex & CFX.
        </p>
      </section>

      {/* PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        {products.length === 0 ? (
          <p className="text-gray-500 text-lg">
            No products available.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-[#0f0f0f] border border-[#1f1f1f] rounded-2xl overflow-hidden
                           hover:border-[#dc2626] hover:shadow-[0_0_45px_-12px_#dc2626]
                           transition-all duration-300 ease-out"
              >
                {/* IMAGE */}
                <div className="h-52 bg-black overflow-hidden">
                  <img
                    src={
                      p.images?.[0] ||
                      "https://placehold.co/600x400/000/ff0000"
                    }
                    alt={p.name}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300 ease-out"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#ef4444] mb-2">
                    {p.name}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                    {p.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">
                      {p.price}
                    </span>

                    <Link
                      to={`/product/${p.id}`}
                      className="text-sm font-semibold text-white
                                 bg-[#dc2626] hover:bg-[#b91c1c]
                                 hover:scale-[0.97] active:scale-[0.94]
                                 px-4 py-2 rounded-md transition-transform duration-200"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
}