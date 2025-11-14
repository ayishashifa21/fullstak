import React from "react";
import HoodieCard from "../components/HoodieCard";

export default function Home() {
  const hoodies = [
    {
      id: 1,
      name: "Roadster",
      desc: "Bold logo, premium fit",
      img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRAN2HvwDQRiNFWBW34jLAOHlNBjpAxe5gInlb3iUdeNDPbpu1VbULvVBcXyjy2R8Nr2vfIf_W3Tg9DPxht64hPaTgtjP_aeh0PTlmKBs-Uy901crSxTgXWgTrgZZyziI4NsPKt1g&usqp=CAc"
    },
    {
      id: 2,
      name: "Puma",
      desc: "Minimal lightweight fabric",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkzvgl0JAbLVU0q4fJ6Sex2pCZUCE4kh2eKg&s"
    },
    {
      id: 3,
      name: "Nike",
      desc: "Classic premium cut",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTptlrOZBQXosSuMRbGXEOlthxZfrtoP5M6VQ&s"
    },
    {
      id: 4,
      name: "Adidas",
      desc: "Versatile everyday hoodie",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQboTTcrHeZE3l-KfkeGcu0WXEbkJaLNLHJ2g&s"
    }
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-gray-100 to-white">

      {/* ✅ HEADER AREA — Modern, animated */}
      <header className="max-w-7xl mx-auto px-6 pt-14 pb-12">
        <div className="animate-fadeIn">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 drop-shadow-sm">
            Hoodie Store
          </h1>
          <p className="mt-3 text-gray-600 text-xl font-light">
            Premium minimal hoodies & custom designs crafted for you.
          </p>

          <a
            href="/customize"
            className="mt-6 inline-block px-7 py-3 text-lg font-medium bg-black text-white rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-[2px] transition-all"
          >
            Customize Your Hoodie →
          </a>
        </div>
      </header>

      {/* ✅ FLOATING DECORATIVE ELEMENTS */}
      <div className="absolute top-20 right-20 w-48 h-48 bg-white/60 backdrop-blur-2xl rounded-full shadow-xl blur-2xl"></div>
      <div className="absolute top-80 left-10 w-32 h-32 bg-white/50 backdrop-blur-xl rounded-full shadow-md blur-xl"></div>

      {/* ✅ COLLECTION SECTION (Glass Card) */}
      <section className="max-w-7xl mx-auto px-6 mb-14">
        <div className="p-10 rounded-3xl shadow-xl bg-white/40 backdrop-blur-2xl border border-white/30">
          <h2 className="text-3xl font-semibold mb-8 text-gray-800">
            Hoodies Collection
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {hoodies.map((h) => (
              <div className="hover:scale-[1.03] transition-transform">
                <HoodieCard key={h.id} item={h} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ USER CUSTOM HOODIES SECTION */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="p-10 rounded-3xl shadow-lg bg-gradient-to-br from-white to-gray-100 border border-gray-200">
          <h2 className="text-3xl font-semibold mb-8 text-gray-900">
            Pre-made Hoodies (User Images)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <HoodieCard
              item={{
                name: "Puma",
                desc: "Uploaded hoodie",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgl5wRvU47AefIqoS4KqtQuezKAJZRTgP9VFXTWGBDzg&s"
              }}
            />
            <HoodieCard
              item={{
                name: "Essentials",
                desc: "Uploaded hoodie",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEEXv_ujvljca9L1_IWOdwhnkX81hdruRNZh4hXQ5SfQ&"
              }}
            />
            <HoodieCard
              item={{
                name: "Adidas",
                desc: "Uploaded hoodie",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXhVNsMcGYx6mCjUZLMLYFPxLaakPWpT3-_g&s"
              }}
            />
            <HoodieCard
              item={{
                name: "Roadster",
                desc: "Uploaded hoodie",
                img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSzc-mO3MPO2s-isLHlpO68E2jsQoIqXFqFlS6wwKwk_uAi9rt8WLQomZ9IcxcHeoDexH3xwoQ7F-6Z8rkibZ_DG4YlFcaEXKPUpFFNM-vH9_tohY-yUSNQkDLPGfpijdxmWzYo9TSq&usqp=CAc"
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
