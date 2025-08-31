import React, { useState, useEffect } from "react";
import { addMenuItem, deleteMenuItem, getMenuItems } from "../api/api";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  setChinese_Starter,
  setIndian_Breakfast,
  setIndian_Starter,
  setQuick_Bites,
  setRecommended,
  setTandoor_Starter,
} from "../redux/categorySlice";
import { useDispatch, useSelector } from "react-redux";

const defaultCategories = [
  "Table",
  "Bed",
  "Chair",
  "Sofa",
  "Wardrobe",
  "Dining Table",
  "Coffee Table",
  "Bookshelf",
];

const Admin = ({ onMenuUpdated }) => {
  const [menuData, setMenuData] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    categories: "",
    image: null,
    model: null,
  });

  const dispatch = useDispatch();
  const [categories, setCategories] = useState([...defaultCategories]);
  const [newCategory, setNewCategory] = useState("");
  const [selectedItem, setSelectedItem] = useState(""); // holds selected item id
  const [imagePreview, setImagePreview] = useState(null);
  const [menuItems, setMenuItems] = useState([]); // ✅ local state for fetched items

  const { selectedMenu } = useSelector((store) => store.menu);

  useEffect(() => {
    fetchMenu();
  }, []);

  // ✅ Fetch all menu items from backend
  const fetchMenu = async () => {
    try {
      const data = await getMenuItems();
      setMenuItems(data);
    } catch (error) {
      console.error("❌ Error fetching menu:", error);
    }
  };

  const handleChange = (e) => {
    setMenuData({ ...menuData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setMenuData({ ...menuData, [e.target.name]: file });

    if (e.target.name === "image") {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleAddCategory = () => {
    if (newCategory && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      setMenuData({ ...menuData, category: newCategory });
      setNewCategory("");
    }
  };

  // ✅ Add Item
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", menuData.name);
    formData.append("price", menuData.price);
    formData.append("description", menuData.description);
    formData.append("category", menuData.category);
    formData.append("categories", menuData.categories);
    if (menuData.image) formData.append("image", menuData.image);
    if (menuData.model) formData.append("model", menuData.model);

    try {
      await addMenuItem(formData);
      alert("✅ Menu Item Added Successfully!");

      // update redux if needed
      if (menuData.category === "Recommended") dispatch(setRecommended(1));
      if (menuData.category === "Indian Breakfast") dispatch(setIndian_Breakfast(1));
      if (menuData.category === "Quick Bites") dispatch(setQuick_Bites(1));
      if (menuData.category === "Indian Starter") dispatch(setIndian_Starter(1));
      if (menuData.category === "Tandoor Starter") dispatch(setTandoor_Starter(1));
      if (menuData.category === "Chinese Starter") dispatch(setChinese_Starter(1));

      // reset form
      setMenuData({
        name: "",
        price: "",
        description: "",
        category: "",
        categories: "",
        image: null,
        model: null,
      });
      setImagePreview(null);

      // refresh menu list
      fetchMenu();
      onMenuUpdated();
    } catch (error) {
      console.error("❌ Error adding menu item:", error);
    }
  };

  // ✅ Delete Item
  const handleDelete = async () => {
    if (!selectedItem) {
      alert("⚠️ Please select an item to delete.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this item?")) return;

    try {
      await deleteMenuItem(selectedItem);
      alert("🗑️ Menu Item Deleted Successfully!");
      setSelectedItem("");
      fetchMenu();
      onMenuUpdated();
    } catch (error) {
      console.error("❌ Error deleting menu item:", error);
    }
  };

  return (
    <div className="admin-container">
      {/* ADD ITEM FORM */}
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg p-4">
            <h4 className="text-center mb-3">➕ Add Menu Item</h4>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Dish Name"
                name="name"
                value={menuData.name}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Description"
                name="description"
                value={menuData.description}
                onChange={handleChange}
                required
              />
              <input
                type="number"
                className="form-control mb-3"
                placeholder="Price ($)"
                name="price"
                value={menuData.price}
                onChange={handleChange}
                required
              />

              {/* Category Dropdown */}
              <select
                className="form-control mb-3"
                name="categories"
                value={menuData.categories}
                onChange={handleChange}
                required
              >
                <option value="">Select a Category</option>
                {categories.map((cat, index) => (
                  <option key={index} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              {/* Add New Category */}
              <div className="input-group mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="New Category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleAddCategory}
                >
                  Add
                </button>
              </div>

              {/* Image Upload */}
              <input
                type="file"
                className="form-control mb-3"
                accept="image/*"
                name="image"
                onChange={handleFileChange}
              />

              {/* Image Preview */}
              {imagePreview && (
                <div className="text-center mb-3">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    style={{
                      width: "150px",
                      height: "150px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </div>
              )}

              {/* 3D Model Upload */}
              <input
                type="file"
                className="form-control mb-3"
                accept=".glb"
                name="model"
                onChange={handleFileChange}
              />

              {/* Furniture Category Dropdown */}
              <select
                className="form-control mb-3"
                name="category"
                value={menuData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select a Category</option>
                {defaultCategories.map((cat, index) => (
                  <option key={index} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <button type="submit" className="btn btn-success w-100">
                ✅ Add to Menu
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* DELETE ITEM SECTION */}
      <div className="row justify-content-center mt-4">
        <div className="col-md-6">
          <div className="card shadow-lg p-4">
            <h4 className="text-center mb-3">🗑️ Delete Menu Item</h4>
            <select
              className="form-control mb-3"
              value={selectedItem}
              onChange={(e) => setSelectedItem(e.target.value)}
            >
              <option value="">Select Item to Delete</option>
              {menuItems.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name} - ${item.price}
                </option>
              ))}
            </select>
            <button className="btn btn-danger w-100" onClick={handleDelete}>
              ❌ Delete Selected Item
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
