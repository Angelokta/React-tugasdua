import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditPlaylist() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    namaPlaylist: "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  useEffect(() => {
    const fetchPlaylist = async () => {
      try {
        setIsLoadingData(true);
        const response = await axios.get(
          `http://localhost:3000/api/playlist/${id}`
        );

        setFormData({
          namaPlaylist: response.data.namaPlaylist,
        });
      } catch (err) {
        setError("Gagal mengambil data playlist");
      } finally {
        setIsLoadingData(false);
      }
    };

    fetchPlaylist();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ namaPlaylist: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.namaPlaylist) {
      setError("Nama playlist tidak boleh kosong!");
      return;
    }

    setLoading(true);
    try {
      await axios.patch(
        `http://localhost:3000/api/playlist/${id}`,
        { namaPlaylist: formData.namaPlaylist }
      );
      navigate("/playlist");
    } catch (err) {
      setError("Gagal update playlist");
    } finally {
      setLoading(false);
    }
  };

  if (isLoadingData) return <div className="mt-5">Loading...</div>;

  return (
    <div className="container mt-5">
      <h2>Edit Playlist</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nama Playlist</label>
          <input
            type="text"
            className="form-control"
            value={formData.namaPlaylist}
            onChange={handleChange}
            disabled={loading}
          />
        </div>

        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Updating..." : "Update"}
        </button>
      </form>
    </div>
  );
}
