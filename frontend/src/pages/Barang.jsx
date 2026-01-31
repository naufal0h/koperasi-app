import { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";
import { PlusIcon, PencilIcon } from "@heroicons/react/24/outline";

export default function Barang() {
  const [barang, setBarang] = useState([]);
  const [nama, setNama] = useState("");
  const [stok, setStok] = useState("");
  const [editId, setEditId] = useState(null);

  // modal transaksi
  const [showModal, setShowModal] = useState(false);
  const [jenis, setJenis] = useState("IN");
  const [jumlah, setJumlah] = useState("");
  const [selectedBarang, setSelectedBarang] = useState(null);

  useEffect(() => {
    loadBarang();
  }, []);

  const loadBarang = async () => {
    const res = await api.get("/barang");
    setBarang(res.data);
  };

  // ================= CRUD BARANG =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nama || !stok) {
      return toast.error("Lengkapi data barang");
    }

    if (editId) {
      await api.put(`/barang/${editId}`, { nama, stok });
      toast.success("Barang berhasil diupdate");
    } else {
      await api.post("/barang", { nama, stok });
      toast.success("Barang berhasil ditambahkan");
    }

    setNama("");
    setStok("");
    setEditId(null);
    loadBarang();
  };

  const editBarang = (b) => {
    setNama(b.nama);
    setStok(b.stok);
    setEditId(b.id);
  };

  const hapusBarang = async (id) => {
    if (!confirm("Hapus barang ini?")) return;

    await api.delete(`/barang/${id}`);
    toast.success("Barang berhasil dihapus");
    loadBarang();
  };

  // ================= INSTOCK / OUTSTOCK =================
  const openModal = (b, type) => {
    setSelectedBarang(b);
    setJenis(type);
    setJumlah("");
    setShowModal(true);
  };

  const submitTransaksi = async () => {
    if (!jumlah || jumlah <= 0) {
      return toast.error("Jumlah harus lebih dari 0");
    }

    if (jenis === "OUT" && jumlah > selectedBarang.stok) {
      return toast.error("Stok tidak mencukupi");
    }

    await api.post("/transaksi", {
      barang_id: selectedBarang.id,
      jenis,
      jumlah,
    });

    toast.success(
      jenis === "IN" ? "Instock berhasil" : "Outstock berhasil"
    );

    setShowModal(false);
    loadBarang();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Barang</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* PANEL INPUT */}
        <div className="card lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            {editId ? (
              <>
                <PencilIcon className="w-6 h-6 text-blue-600" />
                <h2 className="text-lg font-semibold">Edit Barang</h2>
              </>
            ) : (
              <>
                <PlusIcon className="w-6 h-6 text-blue-600" />
                <h2 className="text-lg font-semibold">Tambah Barang</h2>
              </>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-gray-600">Nama Barang</label>
              <input
                className="input mt-1"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Contoh: Beras 5kg"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Stok Awal</label>
              <input
                type="number"
                className="input mt-1"
                value={stok}
                onChange={(e) => setStok(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary w-full">
              {editId ? "Update Barang" : "Simpan Barang"}
            </button>
          </form>
        </div>

        {/* TABEL BARANG */}
        <div className="card lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4">Daftar Barang</h2>

          <table className="table">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Stok</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {barang.map((b) => (
                <tr key={b.id}>
                  <td>{b.nama}</td>
                  <td>{b.stok}</td>
                  <td className="space-x-2">
                    <button
                      type="button"
                      onClick={() => editBarang(b)}
                      className="btn btn-primary text-sm"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => openModal(b, "IN")}
                      className="btn bg-green-600 text-white hover:bg-green-700 text-sm"
                    >
                      IN
                    </button>

                    <button
                      type="button"
                      onClick={() => openModal(b, "OUT")}
                      className="btn bg-red-600 text-white hover:bg-red-700 text-sm"
                    >
                      OUT
                    </button>

                    <button
                      type="button"
                      onClick={() => hapusBarang(b.id)}
                      className="btn btn-danger text-sm"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL INSTOCK / OUTSTOCK */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
            <h2 className="text-xl font-semibold mb-4">
              {jenis === "IN" ? "Instock Barang" : "Outstock Barang"}
            </h2>

            <p className="mb-4">
              Barang: <strong>{selectedBarang?.nama}</strong>
            </p>

            <input
              type="number"
              className="input mb-4"
              placeholder="Jumlah"
              value={jumlah}
              onChange={(e) => setJumlah(e.target.value)}
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                className="btn bg-gray-300 hover:bg-gray-400"
                onClick={() => setShowModal(false)}
              >
                Batal
              </button>

              <button
                type="button"
                className={`btn text-white ${
                  jenis === "IN"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
                onClick={submitTransaksi}
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
