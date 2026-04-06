import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import Layout from "../components/layout";

const Pengembalian = ({ peminjaman, pengembalian }) => {
  const router = useRouter();
  const [selectedPeminjaman, setSelectedPeminjaman] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePengembalian = async (e) => {
    e.preventDefault();

    if (!selectedPeminjaman) {
      alert("Harap pilih peminjaman yang akan dikembalikan!");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.put(
        `http://localhost:8000/api/kembalipeminjaman/${selectedPeminjaman}`
      );

      alert(response.data.message || "Pengembalian berhasil!");
      router.replace(router.asPath);
    } catch (error) {
      console.error("Error saat mengembalikan buku:", error.response?.data || error);
      alert(error.response?.data?.message || "Gagal melakukan pengembalian");
    }
    setLoading(false);
  };

  return (
    <Layout>
      <div className="container py-4">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
          <div>
            <span className="section-kicker">Transactions</span>
            <h1 className="display-title fs-2">Pengembalian Buku</h1>
            <p className="section-copy mb-0">Proses pengembalian dan pantau riwayatnya dalam satu tampilan yang lebih bersih.</p>
          </div>
        </div>

        <div className="card mb-4">
          <div className="card-header">Form Pengembalian</div>
          <div className="card-body">
            <form onSubmit={handlePengembalian} className="row g-3">
              <div className="col-12">
                <label className="form-label">Pilih Peminjaman:</label>
                <select
                  className="form-select"
                  value={selectedPeminjaman}
                  onChange={(e) => setSelectedPeminjaman(e.target.value)}
                >
                  <option value="">Pilih Peminjaman</option>
                  {peminjaman?.length > 0 ? (
                    peminjaman.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.siswa?.nama_siswa || "Nama tidak tersedia"} - {p.tanggal_pinjam || "Tanggal tidak tersedia"}
                      </option>
                    ))
                  ) : (
                    <option disabled>Data peminjaman tidak tersedia</option>
                  )}
                </select>
              </div>

              <div className="col-12 pt-2">
                <button className="btn btn-primary" type="submit" disabled={loading}>
                  {loading ? "Loading..." : "Kembalikan Buku"}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="card">
          <div className="card-header">Daftar Pengembalian</div>
          <div className="table-responsive">
            <table className="table mb-0 align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nama Siswa</th>
                  <th>Tanggal Pinjam</th>
                  <th>Tanggal Kembali</th>
                  <th>Denda</th>
                </tr>
              </thead>
              <tbody>
                {pengembalian?.length > 0 ? (
                  pengembalian.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.peminjaman?.siswa?.nama_siswa || "Tidak Ditemukan"}</td>
                      <td>{p.peminjaman?.tanggal_pinjam || "Tidak Ada Data"}</td>
                      <td>{p.tanggal_pengembalian || "Belum Dikembalikan"}</td>
                      <td>Rp {p.denda || 0}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4">
                      Tidak ada data pengembalian
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export async function getServerSideProps() {
  try {
    const peminjamanRes = await axios.get("http://127.0.0.1:8000/api/getpeminjaman");
    const pengembalianRes = await axios.get("http://127.0.0.1:8000/api/getpengembalian");

    console.log("Data Peminjaman:", peminjamanRes.data);
    console.log("Data Pengembalian:", pengembalianRes.data);

    return {
      props: {
        peminjaman: peminjamanRes.data.data || [],
        pengembalian: pengembalianRes.data.data || [],
      },
    };
  } catch (error) {
    console.error("Error fetching data:", error);
    return { props: { peminjaman: [], pengembalian: [] } };
  }
}

export default Pengembalian;
