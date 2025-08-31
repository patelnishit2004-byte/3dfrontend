import axios from "axios";

const API_URL = "http://localhost:5000/api/menu";

// Function to add a menu item
export const addMenuItem = async (formData) => {
  try {
    const response = await axios.post(API_URL, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (error) {
    console.error("Error adding menu item:", error.response?.data || error.message);
    throw error;
  }
};

// ✅ Fetch All Menu Items
export const getMenuItems = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching menu items:", error.response?.data || error.message);
    throw error;
  }
};
// src/api/api.js

export const deleteMenuItem = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error("❌ Error deleting menu item:", error.response?.data || error.message);
    throw error;
  }
};

