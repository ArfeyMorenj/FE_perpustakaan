import Layout from '../components/layout';

export default function Home({ data }) {
  return (
    <Layout>
      <div className="container py-4">
        <div className="hero-panel mb-4">
          <span className="section-kicker">Dashboard</span>
          <h1 className="display-title">Selamat Datang di Perpustakaan Kami</h1>
          <p className="section-copy">
            Nikmati akses koleksi buku fisik dan digital, kelola data siswa, dan pantau peminjaman dalam satu sistem yang rapi.
          </p>
          <div className="hero-metrics">
            <div className="metric-card">
              <span className="metric-label">Akses</span>
              <strong>Online</strong>
            </div>
            <div className="metric-card">
              <span className="metric-label">Koleksi</span>
              <strong>Terstruktur</strong>
            </div>
            <div className="metric-card">
              <span className="metric-label">Pengelolaan</span>
              <strong>Modern</strong>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">Data Ringkas</div>
          <div className="card-body">
            {data && data.length > 0 ? (
              <div className="row g-3">
                {data.map((item) => (
                  <div className="col-12 col-md-6 col-lg-4" key={item.id}>
                    <div className="metric-card h-100">
                      <span className="metric-label">Item #{item.id}</span>
                      <strong>{item.nama}</strong>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 text-muted">Tidak ada data.</div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export async function getServerSideProps() {
  try {
    const res = await fetch('http://localhost:8000/api/');
    const data = await res.json();
    return {
      props: { data },
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      props: { data: [] },
    };
  }
}
