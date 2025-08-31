import React, { useState, useEffect } from "react";
import "@google/model-viewer";
import "./Menu.css";
import { getMenuItems as fetchMenuItemsAPI } from "../api/api";
import Searchbar from "../components/Searchbar";

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [filteredMenu, setFilteredMenu] = useState([]);
  const [menuData, setMenuData] = useState({
    name: "",
    price: "",
    description: "",
    model: null,
  });
  const [view3D, setView3D] = useState({});
  const [ setSearchQuery] = useState("");

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/menu");
        if (!response.ok) throw new Error("Failed to fetch menu items");
        const data = await response.json();
        setMenuItems(data);
        setFilteredMenu(data);
      } catch (error) {
        console.error("Error fetching menu:", error);
      }
    };
    fetchMenu();
  }, []);

  const handleChange = (e) => {
    setMenuData({ ...menuData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setMenuData({ ...menuData, model: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", menuData.name);
    formData.append("price", menuData.price);
    formData.append("description", menuData.description);
    if (menuData.model) formData.append("model", menuData.model);

    try {
      await fetchMenuItemsAPI(formData);
      alert("✅ Menu Item Added Successfully!");
      setMenuData({ name: "", price: "", description: "", model: null });
    } catch (error) {
      console.error("Error adding menu item:", error);
      alert("❌ Error adding menu item");
    }
  };

  const toggleView = (id) => {
    setView3D((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSearch = (query) => {
    setSearchQuery(query.toLowerCase());
    setFilteredMenu(
      menuItems.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase())
      )
    );
  };

  return (
    <div className="menu-container">
      <h1 className="menu-title">🍽 Our Product</h1>

      {/* ✅ Search Bar */}
      <Searchbar handleSearch={handleSearch} />

      {/* ✅ Add Item Form */}
      <div className="menu-form-card">
        <h4>Add New Dish</h4>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <input
            type="text"
            name="name"
            value={menuData.name}
            onChange={handleChange}
            placeholder="Dish Name"
            required
          />
          <input
            type="number"
            name="price"
            value={menuData.price}
            onChange={handleChange}
            placeholder="Price"
            required
          />
          <textarea
            name="description"
            value={menuData.description}
            onChange={handleChange}
            placeholder="Description"
            required
          />
          <input type="file" name="model" onChange={handleFileChange} required />
          <button type="submit" className="btn-submit">
            ➕ Add Menu Item
          </button>
        </form>
      </div>

      {/* ✅ Menu Items */}
      <div className="row mt-4">
        {filteredMenu.map((item) => (
          <div key={item._id} className="col-md-4 mb-4">
            <div className="menu-card shadow-lg">
              {view3D[item._id] ? (
                <model-viewer
                  src={`http://localhost:5000/uploads/${item.model}`}
                  alt="3D Model"
                  auto-rotate
                  camera-controls
                  className="menu-model"
                />
              ) : (
                <img
                  src={`http://localhost:5000/uploads/${item.image}`}
                  alt={item.name}
                  className="menu-image"
                />
              )}
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text">{item.description}</p>
                <p className="price-tag">${item.price}</p>
                <button
                  onClick={() => toggleView(item._id)}
                  className="btn-toggle"
                >
                  {view3D[item._id] ? "📷 View Image" : "🌀 View 3D"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
