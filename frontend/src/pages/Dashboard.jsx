import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [data, setData] = useState({
    totalBarang: 0,
    totalStok: 0,
    totalIn: 0,
    totalOut: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    const res = await api.get("/dashboard");
    setData(res.data);
  };

  const Card = ({ title, value, color }) => (
    <div className={`p-6 rounded shadow text-white ${color}`}>
      <h2 className="text-lg">{title}</h2>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );

  return (
  <div>
    <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="card border-l-4 border-blue-600">
        <p className="text-gray-500">Total Barang</p>
        <p className="text-3xl font-bold">{data.totalBarang}</p>
      </div>

      <div className="card border-l-4 border-indigo-600">
        <p className="text-gray-500">Total Stok</p>
        <p className="text-3xl font-bold">{data.totalStok}</p>
      </div>

      <div className="card border-l-4 border-green-600">
        <p className="text-gray-500">Total IN</p>
        <p className="text-3xl font-bold">{data.totalIn}</p>
      </div>

      <div className="card border-l-4 border-red-600">
        <p className="text-gray-500">Total OUT</p>
        <p className="text-3xl font-bold">{data.totalOut}</p>
      </div>
    </div>
  </div>
);

}
