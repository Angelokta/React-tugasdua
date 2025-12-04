// Import hooks dari React untuk state management dan side effects
import { useState, useEffect } from "react";
// Import axios untuk melakukan HTTP request ke API
import axios from "axios";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";

export default function LaguList() {
  // State untuk menyimpan data lagu
  const [lagu, setLagu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data dari API saat komponen pertama kali dimuat
  useEffect(() => {
    const fetchLagu = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
        // LOKAL
         "http://localhost:3000/api/lagu"
        );
        setLagu(response.data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching lagu:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLagu();
  }, []);

  // Loading
  if (loading) return <div>Loading...</div>;
  // Error
  if (error) return <div>Error: {error}</div>;

  // Hapus lagu
  const handleDelete = (id, judul) => {
    Swal.fire({
      title: `Yakin mau menghapus lagu "${judul}"?`,
      text: "Data akan hilang permanen!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, hapus!"
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:3000/api/lagu/${id}`)
          .then(() => {
            setLagu(lagu.filter((item) => item._id !== id));
            Swal.fire({
              title: "Berhasil!",
              text: "Lagu telah dihapus.",
              icon: "success"
            });
          });
      }
    });
  };

  return (
    <div>
      <h1>Daftar Lagu</h1>

      <NavLink to="/lagu/create" className="btn btn-primary mb-3">
        Tambah Lagu
      </NavLink>

      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Judul</th>
            <th>Penyanyi</th>
            <th>Playlist</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {lagu.map((item) => (
            <tr key={item._id}>
              <td>{item.judul}</td>
              <td>{item.penyanyi}</td>

              {/* Tampilkan nama playlist jika ada relasi */}
              <td>{item.playlistId ? item.playlistId.nama : "-"}</td>

              <td>
                <NavLink
                  to={`/lagu/edit/${item._id}`}
                  className="btn btn-warning me-2"
                >
                  Edit
                </NavLink>

                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(item._id, item.judul)}
                >
                  Hapus
                </button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
