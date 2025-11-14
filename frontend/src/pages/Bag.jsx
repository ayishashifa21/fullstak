import { useEffect, useState } from "react";

export default function Bag() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:4000/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setOrders(data);
      } catch (error) {
        console.error("Error fetching bag:", error);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Your Bag</h2>
      {orders.length === 0 ? (
        <p>No items in your bag.</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {orders.map((order) => (
            <div key={order._id} className="border rounded-lg p-4 bg-white shadow">
              <img src={order.img} alt="Hoodie" className="w-full rounded mb-3" />
              <p><strong>Name:</strong> {order.name}</p>
              <p><strong>Color:</strong> {order.color}</p>
              <p><strong>Logo:</strong> {order.logo}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
