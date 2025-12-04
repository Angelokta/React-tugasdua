import { useState } from "react";
import axios from "axios";

export default function CreateLagu() {
  const [formData, setFormData] = useState({
    judul: "",
    penyanyi: "",
    playlistId: "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.judul || !formData.penyanyi || !formData.playlistId) {
      setError("Semua field wajib diisi!");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/lagu",
        formData
      );

      console.log("Lagu created:", response.data);
      alert("Lagu berhasil ditambahkan!");

      setFormData({
        judul: "",
        penyanyi: "",
        playlistId: "",
      });
    } catch (err) {
      console.error("Error creating lagu:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Terjadi kesalahan saat menyimpan lagu"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Tambah Lagu</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Judul Lagu</label>
          <input
            type="text"
            className="form-control"
            name="judul"
            value={formData.judul}
            onChange={handleChange}
            placeholder="Contoh: Hati-hati di Jalan"
            disabled={loading}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Penyanyi</label>
          <input
            type="text"
            className="form-control"
            name="penyanyi"
            value={formData.penyanyi}
            onChange={handleChange}
            placeholder="Contoh: Tulus"
            disabled={loading}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Playlist ID</label>
          <input
            type="text"
            className="form-control"
            name="playlistId"
            value={formData.playlistId}
            onChange={handleChange}
            placeholder="Masukkan ID Playlist"
            disabled={loading}
          />
        </div>

        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Menyimpan..." : "Simpan"}
        </button>
      </form>
    </div>
  );
}
