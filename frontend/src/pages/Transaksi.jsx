import { useEffect, useState } from "react";
import api from "../services/api";

export default function Transaksi() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadTransaksi();
  }, []);

  const loadTransaksi = async () => {
    const res = await api.get("/transaksi");
    setData(res.data);
  };

  const formatTanggal = (tgl) => {
    return new Date(tgl).toLocaleString("id-ID");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Riwayat Transaksi</h1>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Tanggal</th>
            <th className="border p-2">Barang</th>
            <th className="border p-2">Jenis</th>
            <th className="border p-2">Jumlah</th>
          </tr>
        </thead>
        <tbody>
          {data.map((t) => (
            <tr key={t.id}>
              <td className="border p-2">{formatTanggal(t.tanggal)}</td>
              <td className="border p-2">{t.nama_barang}</td>
              <td className="border p-2">
                <span
                  className={`px-2 py-1 rounded text-white ${
                    t.jenis === "IN" ? "bg-green-600" : "bg-red-600"
                  }`}
                >
                  {t.jenis}
                </span>
              </td>
              <td className="border p-2">{t.jumlah}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
