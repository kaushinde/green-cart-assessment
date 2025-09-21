import { useEffect, useState } from "react";
import api from "../services/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ orderId: "", value_rs: "", route: "", timestamp: "" });

  const load = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    await api.post("/orders", form);
    setForm({ orderId: "", value_rs: "", route: "", timestamp: "" });
    load();
  };

  const del = async (id) => {
    await api.delete(`/orders/${id}`);
    load();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Orders</h2>
      <div className="mb-4">
        <input placeholder="Order ID" value={form.orderId} onChange={e => setForm({ ...form, orderId: e.target.value })} className="p-2 border mr-2" />
        <input placeholder="Value (₹)" value={form.value_rs} onChange={e => setForm({ ...form, value_rs: e.target.value })} className="p-2 border mr-2" />
        <input placeholder="Route ID" value={form.route} onChange={e => setForm({ ...form, route: e.target.value })} className="p-2 border mr-2" />
        <input type="datetime-local" value={form.timestamp} onChange={e => setForm({ ...form, timestamp: e.target.value })} className="p-2 border mr-2" />
        <button onClick={save} className="bg-green-600 text-white px-3 py-1 rounded">Add</button>
      </div>

      <table className="min-w-full bg-white">
        <thead>
          <tr><th>ID</th><th>Value</th><th>Route</th><th>Timestamp</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o._id}>
              <td>{o.orderId}</td>
              <td>₹{o.value_rs}</td>
              <td>{o.route}</td>
              <td>{new Date(o.timestamp).toLocaleString()}</td>
              <td><button onClick={() => del(o._id)} className="text-red-600">Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
