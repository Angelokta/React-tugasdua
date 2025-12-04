import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditLagu() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    judul: "",
    artis: "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  useEffect(() => {
    const fetchLagu = async () => {
      try {
        setIsLoadingData(true);
        const response = await axios.get(
         `http://localhost:3000/api/lagu/${id}`
        );

        setFormData({
          judul: response.data.judul,
          artis: response.data.artis,
        });
      } catch (err) {
        setError("Gagal mengambil data lagu");
      } finally {
        setIsLoadingData(false);
      }
    };

    fetchLagu();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.judul || !formData.artis) {
      setError("Semua field wajib diisi!");
      return;
    }

    setLoading(true);
    try {
      await axios.patch(
        `http://localhost:3000/api/lagu/${id}`,
        {
          judul: formData.judul,
          artis: formData.artis,
        }
      );
      navigate("/lagu");
    } catch (err) {
      setError("Gagal update lagu");
    } finally {
      setLoading(false);
    }
  };

  if (isLoadingData) return <div className="mt-5">Loading...</div>;

  return (
    <div className="container mt-5">
      <h2>Edit Lagu</h2>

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
            disabled={loading}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Artis</label>
          <input
            type="text"
            className="form-control"
            name="artis"
            value={formData.artis}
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
