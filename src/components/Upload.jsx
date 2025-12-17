import "../styles/upload.css";
import { useState } from "react";
import axios from "axios";

export default function Upload() {
  const [sareeName, setSareeName] = useState("");
  const [statusDiv, setStatusDiv] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const API = process.env.REACT_APP_API_URL;
  const submit = async () => {
    console.log(sareeName, price, image);
    const form = new FormData();
    form.append("sareeName", sareeName);
    form.append("price", Number(price));
    form.append("image", image);
    console.log(form);
    await axios.post(
      `${API}/addSaree`,
      form
    );
    setStatusDiv("Uploaded successfully");
    //alert("Uploaded successfully");
  };

  return (
    <div className="upload-container">
      <div className="upload-card">
        <div className="upload-title">Upload Saree</div>

        <input
          className="upload-input"
          placeholder="Saree Name"
          onChange={(e) => setSareeName(e.target.value)}
        />

        <input
          className="upload-input"
          type="number"
          placeholder="Price"
          onChange={(e) => setPrice(e.target.value)}
        />

        <div className="file-options">
          <label className="file-btn">
            📷 Open Camera
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>

          <label className="file-btn">
            🖼️ Choose from Gallery
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>
        </div>

        <button className="submit-btn" onClick={submit}>
          Upload
        </button>
        <div className="upload-status">{statusDiv}</div>
      </div>
    </div>
  );
}
