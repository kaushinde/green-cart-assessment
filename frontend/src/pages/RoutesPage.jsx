import { useEffect, useState } from "react";
import api from "../services/api";

export default function RoutesPage() {
  const [routes, setRoutes] = useState([]);
  const [form, setForm] = useState({ routeId: "", distance: "", traffic: "", baseTime: "" });

  const load = async () => {
    const res = await api.get("/routes");
    setRoutes(res.data);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    await api.post("/routes", form);
    setForm({ routeId: "", distance: "", traffic: "", baseTime: "" });
    load();
  };

  const del = async (id) => {
    await api.delete(`/routes/${id}`);
    load();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Routes</h2>
      <div className="mb-4">
        <input placeholder="Route ID" value={form.routeId} onChange={e => setForm({ ...form, routeId: e.target.value })} className="p-2 border mr-2" />
        <input placeholder="Distance (km)" value={form.distance} onChange={e => setForm({ ...form, distance: e.target.value })} className="p-2 border mr-2" />
        <input placeholder="Traffic (Low/High)" value={form.traffic} onChange={e => setForm({ ...form, traffic: e.target.value })} className="p-2 border mr-2" />
        <input placeholder="Base Time (mins)" value={form.baseTime} onChange={e => setForm({ ...form, baseTime: e.target.value })} className="p-2 border mr-2" />
        <button onClick={save} className="bg-green-600 text-white px-3 py-1 rounded">Add</button>
      </div>

      <table className="min-w-full bg-white">
        <thead>
          <tr><th>ID</th><th>Distance</th><th>Traffic</th><th>Base Time</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {routes.map(r => (
            <tr key={r._id}>
              <td>{r.routeId}</td>
              <td>{r.distance}</td>
              <td>{r.traffic}</td>
              <td>{r.baseTime}</td>
              <td><button onClick={() => del(r._id)} className="text-red-600">Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
