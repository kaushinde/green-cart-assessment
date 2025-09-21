import { useState } from "react";
import api from "../services/api";

export default function Simulation() {
  const [drivers, setDrivers] = useState(5);
  const [startTime, setStartTime] = useState("09:00");
  const [maxHours, setMaxHours] = useState(8);
  const [result, setResult] = useState(null);

  const runSimulation = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/simulation", {
        numberOfDrivers: drivers,
        routeStartTime: startTime,
        maxHoursPerDriver: maxHours
      });
      setResult(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Error running simulation");
    }
  };

  return (
    <div className="p-6">
      <form onSubmit={runSimulation} className="space-y-4 max-w-md">
        <input type="number" value={drivers} onChange={e => setDrivers(e.target.value)}
          className="w-full p-2 border rounded" placeholder="Drivers" />
        <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)}
          className="w-full p-2 border rounded" />
        <input type="number" value={maxHours} onChange={e => setMaxHours(e.target.value)}
          className="w-full p-2 border rounded" placeholder="Max Hours/Driver" />
        <button className="bg-green-600 text-white px-4 py-2 rounded">Run Simulation</button>
      </form>

      {result && (
        <div className="mt-6 bg-white p-4 rounded shadow">
          <h3 className="text-lg font-bold">Results</h3>
          <p>Total Profit: ₹{result.totalProfit}</p>
          <p>Efficiency: {result.efficiency}%</p>
          <p>On-time: {result.onTimeDeliveries}/{result.totalDeliveries}</p>
        </div>
      )}
    </div>
  );
}
