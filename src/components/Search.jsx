import "../styles/search.css";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Search() {
  const [search, setSearch] = useState("");
  const [list, setList] = useState([]);
  const API = process.env.REACT_APP_API_URL;
  useEffect(() => {
    
    axios
      .get(
        `${API}/getSaree?search=${search}`
      )
      .then((res) => setList(res.data));
  }, [search]);

  return (
    <div className="search-container">
      <input
        className="search-input"
        placeholder="Search saree"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="saree-list">
        {list.map((s) => (
            <div className="saree-card" key={s.id}>
            <div className="image-wrapper">
                <img src={s.imageUrl} alt={s.sareeName} />
            </div>

            <div className="card-body">
                <div className="saree-name">{s.sareeName}</div>
                <div className="saree-price">₹ {s.price}</div>
            </div>
            </div>
        ))}
       </div>

    </div>
  );
}
