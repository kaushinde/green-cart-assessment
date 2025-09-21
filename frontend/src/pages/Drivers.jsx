import { useEffect, useState } from "react";
import api from "../services/api";

export default function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [name, setName] = useState("");

  const load = async () => {
    const res = await api.get("/drivers");
    setDrivers(res.data);
  };
  useEffect(() => { load(); }, []);

  const add = async () => {
    await api.post("/drivers", { name });
    setName("");
    load();
  };

  const del = async (id) => {
    await api.delete(`/drivers/${id}`);
    load();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Drivers</h2>
      <div className="mb-4">
        <input value={name} onChange={e => setName(e.target.value)}
          className="p-2 border mr-2" placeholder="Driver Name" />
        <button onClick={add} className="bg-blue-600 text-white px-4 py-2 rounded">Add</button>
      </div>
      <table className="min-w-full bg-white">
        <thead>
          <tr><th className="p-2">Name</th><th className="p-2">Actions</th></tr>
        </thead>
        <tbody>
          {drivers.map(d => (
            <tr key={d._id}>
              <td className="p-2">{d.name}</td>
              <td className="p-2">
                <button onClick={() => del(d._id)} className="text-red-600">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

