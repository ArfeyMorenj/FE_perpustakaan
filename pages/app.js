import Layout from '../components/layout';

export default function AppPage() {
  return (
    <Layout>
      <div className="container py-4">
        <div className="hero-panel">
          <span className="section-kicker">System overview</span>
          <h1 className="display-title">Aplikasi Perpustakaan</h1>
          <p className="section-copy">
            Halaman ini menampilkan inti sistem perpustakaan dengan navigasi, data siswa, buku, peminjaman, dan pengembalian dalam satu alur.
          </p>
          <div className="hero-metrics">
            <div className="metric-card">
              <span className="metric-label">Modul aktif</span>
              <strong>4</strong>
            </div>
            <div className="metric-card">
              <span className="metric-label">Gaya UI</span>
              <strong>Clean & modern</strong>
            </div>
            <div className="metric-card">
              <span className="metric-label">Responsif</span>
              <strong>Mobile first</strong>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
