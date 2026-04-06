// pages/siswa.js

import { useState, useEffect } from 'react';
import Layout from '../components/layout';

export default function SiswaPage() {
  const [siswa, setSiswa] = useState([]);
  const [form, setForm] = useState({
    nama_siswa: '',
    tanggal_lahir: '',
    gender: '',
    alamat: '',
    no_tlp: '',
    id_kelas: ''
  });
  const [message, setMessage] = useState('');
  // State untuk mode editing
  const [editing, setEditing] = useState(false);
  // Menyimpan id siswa yang sedang diedit
  const [editId, setEditId] = useState(null);
  // State untuk menyimpan data detail siswa (getsiswaid)
  const [detail, setDetail] = useState(null);

  // Ambil data siswa dari API Laravel
  useEffect(() => {
    fetchSiswa();
  }, []);

  const fetchSiswa = async () => {
    try {
      const res = await fetch('http://127.0.0.1:8000/api/getsiswa');
      const data = await res.json();
      setSiswa(data);
    } catch (error) {
      console.error('Error fetching siswa:', error);
    }
  };

  // Tangani perubahan input form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Reset form dan mode editing
  const resetForm = () => {
    setForm({
      nama_siswa: '',
      tanggal_lahir: '',
      gender: '',
      alamat: '',
      no_tlp: '',
      id_kelas: ''
    });
    setEditing(false);
    setEditId(null);
  };

  // Submit form untuk tambah atau update siswa
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editing) {
      console.log("Mengirim update untuk ID:", editId, "dengan data:", form);
    }

    if (editing) {
      // Update siswa (PUT)
      try {
        const res = await fetch(`http://localhost:8000/api/updatesiswa/${editId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });

        const result = await res.json();
        console.log("Response dari server:", result);
        if (result.status) {
          setMessage(result.message);
          resetForm();
          fetchSiswa();
        } else {
          setMessage(result.message || 'Gagal update siswa');
        }
      } catch (error) {
        console.error('Error saat update siswa:', error);
        setMessage('Terjadi error pada server');
      }
    } else {
      // Create siswa (POST)
      try {
        const res = await fetch('http://localhost:8000/api/createsiswa', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
        const result = await res.json();
        if (result.status) {
          setMessage(result.message);
          resetForm();
          fetchSiswa();
        } else {
          setMessage(result.message || 'Gagal menambah siswa');
        }
      } catch (error) {
        console.error('Error saat menambah siswa:', error);
        setMessage('Terjadi error pada server');
      }
    }
  };

  // Hapus siswa
  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus siswa ini?")) return;
    try {
      const res = await fetch(`http://localhost:8000/api/deletesiswa/${id}`, {
        method: 'DELETE'
      });
      const result = await res.json();
      if (result.status) {
        setMessage(result.message);
        fetchSiswa();
      } else {
        setMessage(result.message);
      }
    } catch (error) {
      console.error('Error saat menghapus siswa:', error);
      setMessage('Terjadi error pada server');
    }
  };

  // Aktifkan mode edit dan isi form dengan data siswa yang dipilih
  const handleEdit = (item) => {
    setEditing(true);
    setEditId(item.id);
    setForm({
      nama_siswa: item.nama_siswa,
      tanggal_lahir: item.tanggal_lahir,
      gender: item.gender,
      alamat: item.alamat,
      no_tlp: item.no_tlp,
      id_kelas: item.id_kelas
    });
    setMessage('');
  };

  // Ambil detail siswa menggunakan endpoint getsiswaid
  const handleDetail = async (id_siswa) => {
    try {
      const res = await fetch(`http://localhost:8000/api/getsiswaid/${id_siswa}`);
      const data = await res.json();
      setDetail(data);
    } catch (error) {
      console.error('Error fetching detail siswa:', error);
      setMessage('Terjadi error pada server saat mengambil detail');
    }
  };

  return (
    <Layout>
      <div className="container py-4">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
          <div>
            <span className="section-kicker">CRUD module</span>
            <h1 className="display-title fs-2">CRUD Siswa</h1>
            <p className="section-copy mb-0">Kelola data siswa, edit detail, dan lihat informasi lengkap dalam tampilan yang lebih rapi.</p>
          </div>
        </div>
        {message && <div className="alert alert-info">{message}</div>}

        <div className="card mb-4">
          <div className="card-header">{editing ? 'Update Siswa' : 'Tambah Siswa'}</div>
          <div className="card-body">
            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-12 col-md-6">
                <label htmlFor="nama_siswa" className="form-label">Nama Siswa</label>
                <input
                  type="text"
                  className="form-control"
                  id="nama_siswa"
                  name="nama_siswa"
                  value={form.nama_siswa}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="tanggal_lahir" className="form-label">Tanggal Lahir</label>
                <input
                  type="date"
                  className="form-control"
                  id="tanggal_lahir"
                  name="tanggal_lahir"
                  value={form.tanggal_lahir}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="gender" className="form-label">Gender</label>
                <select
                  className="form-select"
                  id="gender"
                  name="gender"
                  value={form.gender}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Pilih Gender</option>
                  <option value="L">Laki-Laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="id_kelas" className="form-label">ID Kelas</label>
                <input
                  type="number"
                  className="form-control"
                  id="id_kelas"
                  name="id_kelas"
                  value={form.id_kelas}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="alamat" className="form-label">Alamat</label>
                <input
                  type="text"
                  className="form-control"
                  id="alamat"
                  name="alamat"
                  value={form.alamat}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="no_tlp" className="form-label">No Telepon</label>
                <input
                  type="text"
                  className="form-control"
                  id="no_tlp"
                  name="no_tlp"
                  value={form.no_tlp}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12 d-flex flex-wrap gap-2 pt-2">
                <button type="submit" className="btn btn-primary">
                  {editing ? 'Update Siswa' : 'Tambah Siswa'}
                </button>
                {editing && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="card">
          <div className="card-header">Data Siswa</div>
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
                  <th>Aksi</th>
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
                      <td>
                        <div className="d-flex flex-wrap gap-2">
                          <button
                            className="btn btn-info btn-sm"
                            onClick={() => handleDetail(item.id)}
                          >
                            Detail
                          </button>
                          <button
                            className="btn btn-warning btn-sm"
                            onClick={() => handleEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(item.id)}
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" className="text-center py-4">Tidak ada data siswa</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {detail && (
          <div className="card mt-4">
            <div className="card-header">
              Detail Siswa (ID: {detail.id})
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-12 col-md-6"><strong>Nama:</strong> {detail.nama_siswa}</div>
                <div className="col-12 col-md-6"><strong>Tanggal Lahir:</strong> {detail.tanggal_lahir}</div>
                <div className="col-12 col-md-6"><strong>Gender:</strong> {detail.gender}</div>
                <div className="col-12 col-md-6"><strong>ID Kelas:</strong> {detail.id_kelas}</div>
                <div className="col-12"><strong>Alamat:</strong> {detail.alamat}</div>
                <div className="col-12 col-md-6"><strong>No Telepon:</strong> {detail.no_tlp}</div>
                <div className="col-12 col-md-6"><strong>Nama Kelas:</strong> {detail.nama_kelas}</div>
                <div className="col-12 col-md-6"><strong>Kelompok:</strong> {detail.kelompok}</div>
              </div>
              <button className="btn btn-secondary mt-3" onClick={() => setDetail(null)}>
                Tutup Detail
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
