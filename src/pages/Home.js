import React, { useEffect, useState } from "react";
import "./home.css";
import Searchbar from "../components/Searchbar";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setSelectedMenu } from "../redux/menuSlice";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [tableNumber, setTableNumber] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [show3DMap, setShow3DMap] = useState({}); // ✅ per-item toggle

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    fetchMenu();
  }, ); // ✅ fixed dependency array

  const fetchMenu = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/menu");
      setMenuItems(response.data);
      dispatch(setSelectedMenu(response.data));
      setFilteredItems(response.data);
    } catch (error) {
      console.error("Error fetching menu:", error);
    }
  };

  const handleSearch = (searchTerm) => {
    if (searchTerm.trim() === "") {
      setFilteredItems(menuItems);
    } else {
      const filtered = menuItems.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredItems(filtered);
    }
  };

  const handleMenuCardClick = (item) => {
    setSelectedItem(item);
    setTableNumber("");
    setQuantity(1);
    const modal = new window.bootstrap.Modal(
      document.getElementById("addToMenuModal")
    );
    modal.show();
  };

  const handleAddToMenu = () => {
    if (tableNumber) {
      const existingOrders =
        JSON.parse(localStorage.getItem("tableOrders")) || {};
      if (!existingOrders[tableNumber]) {
        existingOrders[tableNumber] = [];
      }
      const newItem = { ...selectedItem, quantity: quantity };
      existingOrders[tableNumber].push(newItem);
      localStorage.setItem("tableOrders", JSON.stringify(existingOrders));
      const modal = window.bootstrap.Modal.getInstance(
        document.getElementById("addToMenuModal")
      );
      modal.hide();
      navigate("/menucard", { state: { tableNumber } });
    }
  };

  return (
    <div className="container">
      <div className="header text-center my-4">
        <h2> </h2>
      </div>

      <div className="searchbar-top mb-4">
        <Searchbar handleSearch={handleSearch} />
      </div>

      {/* ✅ Semantic UL for cards */}
      <ul className="row list-unstyled">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <li key={item.id} className="col-md-6 mb-4">
              <div className="card custom-card">
                {/* ✅ Toggle 2D / 3D */}
                <div className="card-preview">
                  {show3DMap[item.id] && item.model ? (
                    <model-viewer
                      src={`http://localhost:5000${item.model}`}
                      alt={item.name}
                      auto-rotate
                      camera-controls
                      ar
                      ar-modes="scene-viewer webxr quick-look"
                      style={{
                        width: "100%",
                        height: "300px",
                        borderRadius: "12px",
                      }}
                    ></model-viewer>
                  ) : (
                    <img
                      src={
                        item.image
                          ? `http://localhost:5000${item.image}`
                          : "/placeholder.png"
                      }
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "300px",
                        borderRadius: "12px",
                        objectFit: "cover",
                      }}
                    />
                  )}
                </div>

                <div className="card-body">
                  <div className="d-flex justify-content-between mb-3">
                    <button
                      className="btn custom-3d-btn"
                      onClick={() =>
                        setShow3DMap((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                    >
                      {show3DMap[item.id] ? "Show 2D" : "3D"}
                    </button>

                    {item.model && (
                      <a
                        href={`http://localhost:5000${item.model}`}
                        rel="ar"
                        className="btn custom-view-btn"
                      >
                        <i className="fa fa-cube"></i> View on Your Table
                      </a>
                    )}
                  </div>

                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="price">Rs. {item.price}</p>
                  </div>
                  <p className="serves">Serves 2</p>
                  <p className="card-text">{item.description}</p>

                  <div className="text-center mt-3">
                    <button
                      className="btn btn-primary menu-card-btn"
                      onClick={() => handleMenuCardClick(item)}
                    >
                      Add to Menu Card
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))
        ) : (
          <p className="text-center">No items found</p>
        )}
      </ul>

      {/* ✅ Modal remains same */}
      <div
        className="modal fade"
        id="addToMenuModal"
        tabIndex="-1"
        aria-labelledby="addToMenuModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content custom-modal">
            <div className="modal-header border-0">
              <div
                className="modal-title d-flex align-items-center"
                id="addToMenuModalLabel"
              >
                <div className="icon-wrapper me-2">
                  <i className="fa fa-utensils"></i>
                </div>
                <div>
                  <h5 className="mb-0">Add to Menu Card</h5>
                  <small className="text-muted">
                    Assign your dish to a table
                  </small>
                </div>
              </div>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body">
              {selectedItem && (
                <>
                  <div className="dish-info mb-3 text-center">
                    <h6 className="dish-name">{selectedItem.name}</h6>
                    <p className="text-muted mb-1">
                      Price: ₹{selectedItem.price}
                    </p>
                  </div>

                  <div className="form-group mb-3">
                    <label htmlFor="tableNumber" className="form-label">
                      order Number
                    </label>
                    <input
                      type="number"
                      className="form-control custom-input"
                      id="tableNumber"
                      placeholder="Enter table number"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                    />
                  </div>

                  <div className="form-group mb-3">
                    <label htmlFor="quantity" className="form-label">
                      Quantity
                    </label>
                    <input
                      type="number"
                      className="form-control custom-input"
                      id="quantity"
                      placeholder="Enter quantity"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                      }
                      min="1"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="modal-footer border-0 d-flex justify-content-center">
              <button
                type="button"
                className="btn custom-add-btn w-100"
                onClick={handleAddToMenu}
                disabled={!tableNumber}
              >
                ➕ Add to Menu Card
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
