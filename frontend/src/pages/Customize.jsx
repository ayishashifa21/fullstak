import React, { useEffect, useRef, useState } from "react";
import { fabric } from "fabric";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Customize() {
  const fabricRef = useRef(null);
  const [color, setColor] = useState("#FFFFFF");

  const palette = [
    "#FFFFFF", // Pure White
    "#000000", // Jet Black
    "#2F2F2F", // Charcoal Grey
    "#A8A8A8", // Light Grey
    "#E6E6FA", // Lavender
    "#B0E0E6", // Powder Blue
    "#ADD8E6", // Soft Blue
    "#90EE90", // Mint Green
    "#F4A261", // Warm Orange
    "#E76F51", // Terracotta
    "#F7DC6F", // Pastel Yellow
    "#FADADD", // Baby Pink
    "#C71585", // Deep Magenta
    "#6A5ACD", // Slate Blue
    "#264653", // Deep Teal
  ];

  // Initialize Fabric Canvas
  useEffect(() => {
    const canvas = new fabric.Canvas("hoodieCanvas", { preserveObjectStacking: true });
    fabricRef.current = canvas;

    fabric.Image.fromURL(
      "/assets/hoodie_base_flat.png",
      (img) => {
        img.scaleToWidth(600);
        img.selectable = false;
        img.evented = false;
        canvas.setWidth(img.getScaledWidth());
        canvas.setHeight(img.getScaledHeight());
        canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));

        img.filters.push(
          new fabric.Image.filters.BlendColor({
            color,
            mode: "multiply",
            alpha: 1,
          })
        );
        img.applyFilters();
        canvas.renderAll();
      },
      { crossOrigin: "anonymous" }
    );

    return () => canvas.dispose();
  }, []);

  // Update hoodie color
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const hoodie = canvas.backgroundImage;
    if (!hoodie) return;

    hoodie.filters = [
      new fabric.Image.filters.BlendColor({
        color,
        mode: "multiply",
        alpha: 1,
      }),
    ];
    hoodie.applyFilters();
    canvas.renderAll();
  }, [color]);

  // Add text
  function addText() {
    const canvas = fabricRef.current;
    const txt = new fabric.IText("Your Text", {
      left: canvas.getWidth() / 2,
      top: canvas.getHeight() / 2,
      originX: "center",
      fontSize: 42,
      fill: "#000000",
      fontWeight: "bold",
    });
    canvas.add(txt).setActiveObject(txt);
  }

  // Add logo
  function addLogo(url) {
    fabric.Image.fromURL(
      url,
      (img) => {
        img.set({
          left: 150,
          top: 120,
          scaleX: 0.25,
          scaleY: 0.25,
        });
        fabricRef.current.add(img).setActiveObject(img);
      },
      { crossOrigin: "anonymous" }
    );
  }

  // ✅ Add to Bag (saves locally + backend)
  async function addToBag() {
    const canvas = fabricRef.current;
    const dataUrl = canvas.toDataURL({ format: "png" });
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please log in before adding to bag!");
      return;
    }

    try {
      // Save order to backend
      const res = await axios.post(
        "http://localhost:4000/api/orders",
        {
          name: "Custom Hoodie",
          color,
          logo: "Custom Design",
          img: dataUrl,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Save order to localStorage
      const bag = JSON.parse(localStorage.getItem("bag")) || [];
      bag.push({
        name: "Custom Hoodie",
        color,
        img: dataUrl,
        date: new Date().toISOString(),
      });
      localStorage.setItem("bag", JSON.stringify(bag));

      toast.success("✅ Added to Bag!");
      console.log("Order saved:", res.data);

      // Redirect to Bag page
      window.location.href = "/bag";
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to add to bag. Try again!");
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Customize Your Hoodie</h1>

      <div className="flex gap-10 flex-wrap">
        {/* Canvas Section */}
        <div className="bg-white p-4 rounded-xl shadow-xl">
          <canvas id="hoodieCanvas" />
        </div>

        {/* Controls Section */}
        <div className="w-96 bg-white p-5 rounded-xl shadow-xl space-y-6">
          <div>
            <h4 className="font-semibold mb-2">Colors</h4>
            <div className="flex flex-wrap gap-2">
              {palette.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  style={{ background: c }}
                  className="w-8 h-8 rounded-full border shadow-sm"
                />
              ))}
            </div>
          </div>

          <button
            onClick={addText}
            className="w-full py-2 border rounded-lg hover:bg-gray-100"
          >
            Add Text
          </button>

          <div>
            <h4 className="font-semibold mb-2">Logos</h4>
            <div className="flex gap-2 mb-2">
              <button
                onClick={() => addLogo("/assets/logo_nike.png")}
                className="px-3 py-1 border rounded"
              >
                Nike
              </button>
              <button
                onClick={() => addLogo("/assets/panda.png")}
                className="px-3 py-1 border rounded"
              >
                Panda
              </button>
              <button
                onClick={() => addLogo("/assets/logo_star.png")}
                className="px-3 py-1 border rounded"
              >
                Star
              </button>
            </div>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onload = (ev) => addLogo(ev.target.result);
                reader.readAsDataURL(file);
              }}
              className="w-full border p-2 rounded"
            />
          </div>

          {/* 🛍 Add to Bag Button */}
          <button
            onClick={addToBag}
            className="w-full py-2 bg-black text-white rounded-lg hover:opacity-80"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  );
}
