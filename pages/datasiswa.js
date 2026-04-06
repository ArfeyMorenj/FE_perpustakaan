import { useState, useEffect } from "react";
import Layout from "../components/layout";

export default function DataSiswa() {
  const [siswa, setSiswa] = useState([]);

  useEffect(() => {
    fetchSiswa();
  }, []);

  const fetchSiswa = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/getsiswa");
      const data = await res.json();
      setSiswa(data);
    } catch (error) {
      console.error("Error fetching siswa:", error);
    }
  };

  return (
    <Layout>
      <div className="container py-4">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
          <div>
            <span className="section-kicker">Overview</span>
            <h1 className="display-title fs-2">Data Siswa</h1>
            <p className="section-copy mb-0">Daftar siswa terhubung langsung dari API untuk tampilan baca-saja yang bersih dan mudah dipindai.</p>
          </div>
        </div>

        <div className="card">
          <div className="card-header">Daftar Siswa</div>
          <div className="table-responsive">
            <table className="table mb-0 align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nama Siswa</th>
                  <th>Tanggal Lahir</th>
                  <th>Gender</th>
                  <th>Alamat</th>
                  <th>No Telepon</th>
                  <th>ID Kelas</th>
                  <th>Nama Kelas</th>
                  <th>Kelompok</th>
                </tr>
              </thead>
              <tbody>
                {siswa.length > 0 ? (
                  siswa.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.nama_siswa}</td>
                      <td>{item.tanggal_lahir}</td>
                      <td>{item.gender}</td>
                      <td>{item.alamat}</td>
                      <td>{item.no_tlp}</td>
                      <td>{item.id_kelas}</td>
                      <td>{item.nama_kelas}</td>
                      <td>{item.kelompok}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="text-center py-4">Tidak ada data siswa</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}
