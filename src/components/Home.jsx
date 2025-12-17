import "../styles/home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-card">
        <div className="home-title">Sarees Shop</div>

        <button
          className="home-btn upload-btn"
          onClick={() => navigate("/upload")}
        >
          Upload Saree
        </button>

        <button
          className="home-btn search-btn"
          onClick={() => navigate("/search")}
        >
          Search Saree
        </button>
      </div>
    </div>
  );
}
