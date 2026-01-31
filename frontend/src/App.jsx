import { useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Barang from "./pages/Barang";
import Transaksi from "./pages/Transaksi";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <Layout page={page} setPage={setPage}>
      {page === "dashboard" && <Dashboard />}
      {page === "barang" && <Barang />}
      {page === "transaksi" && <Transaksi />}
    </Layout>
  );
}

export default App;
