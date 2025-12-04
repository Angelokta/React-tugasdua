// Import hooks dari React untuk state management dan side effects
import { useState, useEffect } from "react";
// Import axios untuk HTTP request
import axios from "axios";
// Import NavLink untuk navigasi antar route
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";

export default function PlaylistList() {
  // State untuk data playlist
  const [playlist, setPlaylist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load data saat komponen pertama kali muncul
  useEffect(() => {
    const fetchPlaylist = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
        // LOKAL
          "http://localhost:3000/api/playlist"
        );

        setPlaylist(response.data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching playlist:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaylist();
  }, []);

  // Loading & Error
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  // Hapus playlist
  const handleDelete = (id, nama) => {
    Swal.fire({
      title: `Yakin mau hapus playlist "${nama}"?`,
      text: "Aksi ini tidak bisa dibatalkan!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, hapus!",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:3000/api/playlist/${id}`)
          .then((response) => {
            // Update state
            setPlaylist(playlist.filter((p) => p._id !== id));

            Swal.fire({
              title: "Deleted!",
              text: response.data.message,
              icon: "success",
            });
          });
      }
    });
  };

  return (
    <div>
      <h1>Daftar Playlist</h1>

      <NavLink to="/playlist/create" className="btn btn-primary mb-3">
        Tambah Playlist
      </NavLink>

      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Nama Playlist</th>
            <th>Deskripsi</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {playlist.map((item) => (
            <tr key={item._id}>
              <td>{item.nama}</td>
              <td>{item.deskripsi}</td>

              <td>
                <NavLink
                  to={`/playlist/edit/${item._id}`}
                  className="btn btn-warning me-2"
                >
                  Ubah
                </NavLink>

                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(item._id, item.nama)}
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
