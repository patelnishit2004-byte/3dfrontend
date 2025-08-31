// src/pages/MenuCard.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './menuCard.css'; // Custom CSS

const MenuCard = () => {
  const navigate = useNavigate();
  const [tableOrders, setTableOrders] = useState({});
  const [showPayment, setShowPayment] = useState(false);
  const [activeTable, setActiveTable] = useState(null);

  useEffect(() => {
    const allOrders = JSON.parse(localStorage.getItem('tableOrders')) || {};
    setTableOrders(allOrders);
  }, []);

  const calculateTotal = (orders) => {
    return orders.reduce(
      (sum, item) => sum + (item.price * (item.quantity || 1)),
      0
    );
  };

  const updateQuantity = (tableNumber, index, delta) => {
    const updatedOrders = { ...tableOrders };
    const item = updatedOrders[tableNumber][index];

    item.quantity = Math.max(1, (item.quantity || 1) + delta);

    setTableOrders(updatedOrders);
    localStorage.setItem('tableOrders', JSON.stringify(updatedOrders));
  };

  // ✅ Open payment modal for a table
  const handlePayBill = (tableNumber) => {
    setActiveTable(tableNumber);
    setShowPayment(true);
  };

  // ✅ Confirm payment method
  const confirmPayment = (method) => {
    const updatedOrders = { ...tableOrders };
    delete updatedOrders[activeTable];

    setTableOrders(updatedOrders);
    localStorage.setItem('tableOrders', JSON.stringify(updatedOrders));

    alert(`✅ Payment successful for Table ${activeTable} via ${method}`);
    setShowPayment(false);
    setActiveTable(null);
  };

  // ✅ Delete Table
  const handleDeleteTable = (tableNumber) => {
    if (window.confirm(`Delete all orders for Table ${tableNumber}?`)) {
      const updatedOrders = { ...tableOrders };
      delete updatedOrders[tableNumber];
      setTableOrders(updatedOrders);
      localStorage.setItem('tableOrders', JSON.stringify(updatedOrders));
      alert(`🗑️ Orders deleted for Table ${tableNumber}`);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🧾 All Table Bills</h2>

      {Object.keys(tableOrders).length > 0 ? (
        <div className="row">
          {Object.keys(tableOrders).map((tableNumber) => {
            const orders = tableOrders[tableNumber];
            return (
              <div key={tableNumber} className="col-md-6 mb-4">
                <div className="bill-card p-4 shadow rounded">
                  <h4 className="mb-3">Table {tableNumber}</h4>

                  <table className="table table-striped mb-3">
                    <thead className="table-light">
                      <tr>
                        <th>#</th>
                        <th>Item</th>
                        <th>Qty</th>
                        <th>Price (₹)</th>
                        <th>Subtotal (₹)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((item, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{item.name}</td>
                          <td>
                            <div className="d-flex justify-content-center align-items-center">
                              <button
                                className="btn btn-sm btn-outline-secondary me-2"
                                onClick={() =>
                                  updateQuantity(tableNumber, index, -1)
                                }
                              >
                                -
                              </button>
                              <span>{item.quantity || 1}</span>
                              <button
                                className="btn btn-sm btn-outline-secondary ms-2"
                                onClick={() =>
                                  updateQuantity(tableNumber, index, 1)
                                }
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td>{item.price}</td>
                          <td>{(item.price * (item.quantity || 1)).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="total text-end mb-3">
                    <h5>Total: ₹{calculateTotal(orders).toFixed(2)}</h5>
                  </div>

                  {/* ✅ Pay & Delete Buttons */}
                  <div className="d-flex justify-content-between">
                    <button
                      className="btn btn-success"
                      onClick={() => handlePayBill(tableNumber)}
                    >
                      💳 Pay Bill
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDeleteTable(tableNumber)}
                    >
                      🗑️ Delete Table
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-center">No orders found for any table.</p>
      )}

      <div className="text-center mt-4">
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          Back to Menu
        </button>
      </div>

      {/* ✅ Payment Modal */}
      {showPayment && (
        <div className="payment-modal">
          <div className="payment-content shadow rounded p-4">
            <h4 className="mb-3">Select Payment Method</h4>
            <button
              className="btn btn-primary w-100 mb-2"
              onClick={() => confirmPayment('UPI')}
            >
              📱 Pay with UPI
            </button>
            <button
              className="btn btn-info w-100 mb-2"
              onClick={() => confirmPayment('Credit/Debit Card')}
            >
              💳 Card Payment
            </button>
            <button
              className="btn btn-warning w-100 mb-2"
              onClick={() => confirmPayment('Net Banking')}
            >
              🏦 Net Banking
            </button>
            <button
              className="btn btn-success w-100 mb-2"
              onClick={() => confirmPayment('Cash')}
            >
              💵 Cash
            </button>
            <button
              className="btn btn-secondary w-100"
              onClick={() => setShowPayment(false)}
            >
              ❌ Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuCard;
