// pages/buku.js

import { useState, useEffect } from 'react';
import Layout from '../components/layout';

export default function BukuPage() {
  const [buku, setBuku] = useState([]);
  const [form, setForm] = useState({
    judul_buku: '',
    penulis: '',
    penerbit: '',
    kategori: '',
  });
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  // State untuk mode editing
  const [editing, setEditing] = useState(false);
  // Menyimpan id buku yang sedang diedit
  const [editId, setEditId] = useState(null);
  // State untuk menyimpan data detail buku
  const [detail, setDetail] = useState(null);

  // Ambil data buku dari API Laravel
  useEffect(() => {
    fetchBuku();
  }, []);

  const fetchBuku = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/getbuku');
      const data = await res.json();
      setBuku(data);
    } catch (error) {
      console.error('Error fetching buku:', error);
    }
  };

  // Tangani perubahan input teks pada form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Tangani perubahan input file
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  // Reset form dan mode editing
  const resetForm = () => {
    setForm({
      judul_buku: '',
      penulis: '',
      penerbit: '',
      kategori: '',
    });
    setFile(null);
    setEditing(false);
    setEditId(null);
  };

  // Submit form untuk tambah atau update buku dengan unggahan file
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Gunakan FormData untuk mengirim data teks dan file
    const formData = new FormData();
    formData.append('judul_buku', form.judul_buku);
    formData.append('penulis', form.penulis);
    formData.append('penerbit', form.penerbit);
    formData.append('kategori', form.kategori);
    if (file) {
      formData.append('gambar_buku', file);
    }

    if (editing) {
      // Update buku (gunakan method POST atau PUT; pada file upload, seringkali POST lebih mudah di-handle)
      formData.append('_method', 'PUT');
      try {
        const res = await fetch(`http://localhost:8000/api/updatebuku/${editId}`, {
          method: 'POST', // atau 'PUT' jika backend mendukungnya
          body: formData, // jangan set header Content-Type agar browser mengatur multipart/form-data
        });
        const result = await res.json();
        if (result.status) {
          setMessage(result.message);
          resetForm();
          fetchBuku();
        } else {
          setMessage(result.message || 'Gagal update buku');
        }
      } catch (error) {
        console.error('Error saat update buku:', error);
        setMessage('Terjadi error pada server');
      }
    } else {
      // Create buku
      try {
        const res = await fetch('http://localhost:8000/api/createbuku', {
          method: 'POST',
          body: formData,
        });
        const result = await res.json();
        if (result.status) {
          setMessage(result.message);
          resetForm();
          fetchBuku();
        } else {
          setMessage(result.message || 'Gagal menambah buku');
        }
      } catch (error) {
        console.error('Error saat menambah buku:', error);
        setMessage('Terjadi error pada server');
      }
    }
  };

  // Hapus buku
  const handleDelete = async (id_buku) => {
    if (!confirm("Yakin ingin menghapus buku ini?")) return;
    try {
      const res = await fetch(`http://localhost:8000/api/deletebuku/${id_buku}`, {
        method: 'DELETE'
      });
      const result = await res.json();
      if (result.status) {
        setMessage(result.message);
        fetchBuku();
      } else {
        setMessage(result.message);
      }
    } catch (error) {
      console.error('Error saat menghapus buku:', error);
      setMessage('Terjadi error pada server');
    }
  };

  // Aktifkan mode edit dan isi form dengan data buku yang dipilih
  const handleEdit = (item) => {
    setEditing(true);
    setEditId(item.id_buku); // Pastikan struktur sesuai, misalnya id_buku
    setForm({
      judul_buku: item.judul_buku,
      penulis: item.penulis,
      penerbit: item.penerbit,
      kategori: item.kategori,
    });
    // Untuk file, karena tidak bisa memuat file dari URL, biarkan file null
    setFile(null);
    setMessage('');
  };

  // Ambil detail buku menggunakan endpoint getbukuid
  const handleDetail = async (id_buku) => {
    try {
      const res = await fetch(`http://localhost:8000/api/getbukuid/${id_buku}`);
      const data = await res.json();
      setDetail(data);
    } catch (error) {
      console.error('Error fetching detail buku:', error);
      setMessage('Terjadi error pada server saat mengambil detail');
    }
  };

  return (
    <Layout>
      <div className="container py-4">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
          <div>
            <span className="section-kicker">Inventory</span>
            <h1 className="display-title fs-2">CRUD Buku</h1>
            <p className="section-copy mb-0">Kelola koleksi buku, gambar sampul, dan detail bibliografi dalam layout yang lebih elegan.</p>
          </div>
        </div>
        {message && <div className="alert alert-info">{message}</div>}

        <div className="card mb-4">
          <div className="card-header">{editing ? 'Update Buku' : 'Tambah Buku'}</div>
          <div className="card-body">
            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-12 col-md-6">
                <label htmlFor="judul_buku" className="form-label">Judul Buku</label>
                <input
                  type="text"
                  className="form-control"
                  id="judul_buku"
                  name="judul_buku"
                  value={form.judul_buku}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="penulis" className="form-label">Penulis</label>
                <input
                  type="text"
                  className="form-control"
                  id="penulis"
                  name="penulis"
                  value={form.penulis}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="penerbit" className="form-label">Penerbit</label>
                <input
                  type="text"
                  className="form-control"
                  id="penerbit"
                  name="penerbit"
                  value={form.penerbit}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="kategori" className="form-label">Kategori</label>
                <select
                  className="form-select"
                  id="kategori"
                  name="kategori"
                  value={form.kategori}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Pilih Kategori</option>
                  <option value="Pemrograman">Pemrograman</option>
                  <option value="Sosial">Sosial</option>
                  <option value="Politik">Politik</option>
                </select>
              </div>
              <div className="col-12">
                <label htmlFor="gambar_buku" className="form-label">Gambar Buku</label>
                <input
                  type="file"
                  className="form-control"
                  id="gambar_buku"
                  name="gambar_buku"
                  onChange={handleFileChange}
                  accept="image/*"
                />
              </div>
              <div className="col-12 d-flex flex-wrap gap-2 pt-2">
                <button type="submit" className="btn btn-primary">
                  {editing ? 'Update Buku' : 'Tambah Buku'}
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
          <div className="card-header">Daftar Buku</div>
          <div className="table-responsive">
            <table className="table mb-0 align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Judul Buku</th>
                  <th>Penulis</th>
                  <th>Penerbit</th>
                  <th>Kategori</th>
                  <th>Gambar</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {buku.length > 0 ? (
                  buku.map((item) => (
                    <tr key={item.id_buku}>
                      <td>{item.id_buku}</td>
                      <td>{item.judul_buku}</td>
                      <td>{item.penulis}</td>
                      <td>{item.penerbit}</td>
                      <td>{item.kategori}</td>
                      <td>
                        {item.gambar_buku ? (
                          <img
                            src={item.gambar_buku}
                            alt={item.judul_buku}
                            style={{ width: '84px', height: '112px', objectFit: 'cover', borderRadius: '0.85rem' }}
                          />
                        ) : (
                          'No Image'
                        )}
                      </td>
                      <td>
                        <div className="d-flex flex-wrap gap-2">
                          <button
                            className="btn btn-info btn-sm"
                            onClick={() => handleDetail(item.id_buku)}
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
                            onClick={() => handleDelete(item.id_buku)}
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-4">Tidak ada data buku</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {detail && (
          <div className="card mt-4">
            <div className="card-header">
              Detail Buku (ID: {detail.id_buku})
            </div>
            <div className="card-body">
              <div className="row g-3 align-items-start">
                <div className="col-12 col-md-8">
                  <p className="mb-2"><strong>Judul:</strong> {detail.judul_buku}</p>
                  <p className="mb-2"><strong>Penulis:</strong> {detail.penulis}</p>
                  <p className="mb-2"><strong>Penerbit:</strong> {detail.penerbit}</p>
                  <p className="mb-2"><strong>Kategori:</strong> {detail.kategori}</p>
                </div>
                <div className="col-12 col-md-4">
                  <p className="mb-2"><strong>Gambar Buku:</strong></p>
                  {detail.gambar_buku && (
                    <img
                      src={detail.gambar_buku}
                      alt={detail.judul_buku}
                      style={{ width: '100%', maxWidth: '220px', height: 'auto', borderRadius: '1rem' }}
                    />
                  )}
                </div>
              </div>
              <button
                className="btn btn-secondary mt-3"
                onClick={() => setDetail(null)}
              >
                Tutup Detail
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
