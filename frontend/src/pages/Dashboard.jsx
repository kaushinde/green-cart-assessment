import { useEffect, useState } from "react";
import api from "../services/api"; // axios instance
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from "recharts";

const COLORS = ["#4ade80", "#f87171"];

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/kpis") // backend endpoint
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!data) return <div className="p-6">Loading...</div>;

  const onTimeLate = [
    { name: "On Time", value: data.onTimeDeliveries },
    { name: "Late", value: data.lateDeliveries }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* KPI Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white shadow rounded">
          <h4>Total Profit</h4>
          <p className="text-2xl font-bold">₹{data.totalProfit}</p>
        </div>
        <div className="p-4 bg-white shadow rounded">
          <h4>Efficiency</h4>
          <p className="text-2xl font-bold">{data.efficiency}%</p>
        </div>
        <div className="p-4 bg-white shadow rounded">
          <h4>Total Deliveries</h4>
          <p className="text-2xl font-bold">{data.totalDeliveries}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white shadow rounded p-4">
          <h4>On-time vs Late</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={onTimeLate} dataKey="value" nameKey="name" outerRadius={80}>
                {onTimeLate.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h4>Fuel Cost Breakdown</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.fuelCostByRoute}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="routeId" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="fuelCost" fill="#60a5fa" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
