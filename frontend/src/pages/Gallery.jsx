import React from "react";
import HoodieCard from "../components/HoodieCard";

export default function Gallery() {
  const items = [
    { id: 1, name: "Hoodie 1", desc: "Provided image", img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRAN2HvwDQRiNFWBW34jLAOHlNBjpAxe5gInlb3iUdeNDPbpu1VbULvVBcXyjy2R8Nr2vfIf_W3Tg9DPxht64hPaTgtjP_aeh0PTlmKBs-Uy901crSxTgXWgTrgZZyziI4NsPKt1g&usqp=CAc" },
    { id: 2, name: "Hoodie 2", desc: "Provided image", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkzvgl0JAbLVU0q4fJ6Sex2pCZUCE4kh2eKg&s" },
    { id: 3, name: "Hoodie 3", desc: "Provided image", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTptlrOZBQXosSuMRbGXEOlthxZfrtoP5M6VQ&s" },
    { id: 4, name: "Hoodie 4", desc: "Provided image", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQboTTcrHeZE3l-KfkeGcu0WXEbkJaLNLHJ2g&s" },
    { id: 5, name: "Hoodie 5", desc: "Provided image", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgl5wRvU47AefIqoS4KqtQuezKAJZRTgP9VFXTWGBDzg&s" },
    { id: 6, name: "Hoodie 6", desc: "Provided image", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEEXv_ujvljca9L1_IWOdwhnkX81hdruRNZh4hXQ5SfQ&" },
    { id: 7, name: "Hoodie 7", desc: "Provided image", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXhVNsMcGYx6mCjUZLMLYFPxLaakPWpT3-_g&s" },
    { id: 8, name: "Hoodie 8", desc: "Provided image", img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSzc-mO3MPO2s-isLHlpO68E2jsQoIqXFqFlS6wwKwk_uAi9rt8WLQomZ9IcxcHeoDexH3xwoQ7F-6Z8rkibZ_DG4YlFcaEXKPUpFFNM-vH9_tohY-yUSNQkDLPGfpijdxmWzYo9TSq&usqp=CAc" },
    { id: 9, name: "Hoodie 9", desc: "Provided image", img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSIfzhytXg2zpGHGDigjW1uuDXe2kU1BBoS3JkDy5cqLKOW0aFt4GYtmhH_rzF3CSS9UUQ3M2ntC_rUh7m_EmoqMe2IVoTJ9DjdNJTSQGz_9qmZV_nO0YvjNsyd_gYPOtsl03V61oSo&usqp=CAc" },
    { id: 10, name: "Hoodie 10", desc: "Provided image", img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTTE2EYAxRFcegiYHzqubBd8WmiweXK8dA_UIo46cFCmes6MDFPCRI96weVowxPo1lRjIclsBMJSpYzD3Kw_FftWFKv0kyKkte21kulUro5wNHMgYjOp_GM" }
  ];

  return (
    <div className="relative p-6 max-w-7xl mx-auto">

      {/* Soft floating background blur */}
      <div className="fixed top-20 left-20 w-56 h-56 bg-gray-200/40 blur-3xl rounded-full pointer-events-none" />
      <div className="fixed bottom-20 right-16 w-40 h-40 bg-gray-300/30 blur-2xl rounded-full pointer-events-none" />

      {/* Page Title */}
      <h1 className="text-4xl font-extrabold mb-8 tracking-tight text-gray-900 animate-fadeIn">
        Community Gallery
      </h1>

      {/* Masonry-like Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 animate-fadeUp">
        {items.map((i) => (
          <div key={i.id} className="transform transition-all hover:scale-[1.03] hover:-translate-y-1">
            <HoodieCard item={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
