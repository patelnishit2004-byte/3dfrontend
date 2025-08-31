import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ReviewPage = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [reviews, setReviews] = useState([
        { name: "Ramesh", comment: "Amazing taste and perfect portion!", rating: 5 },
        { name: "Sita", comment: "Loved the 3D model view before ordering.", rating: 4 },
    ]);
    const [newReview, setNewReview] = useState({ name: "", comment: "", rating: 5 });

    if (!state || !state.item) {
        return <div>No item found</div>;
    }

    const { item } = state;

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        if (newReview.name && newReview.comment) {
            setReviews([...reviews, newReview]);
            setNewReview({ name: "", comment: "", rating: 5 });
        }
    };

    return (
        <div className="review-container">
  <button className="btn btn-secondary mb-4" onClick={() => navigate(-1)}>← Back</button>

  <div className="review-card">
    <h2 className="text-center">{item.name}</h2>
    <model-viewer
      className="model-viewer"
      src={`http://localhost:5000${item.model}`}
      alt={item.name}
      auto-rotate
      camera-controls
      ar
      ar-modes="scene-viewer webxr quick-look"
      style={{ width: "100%", height: "400px" }}
    ></model-viewer>

    <div className="review-info">
      <h4>Price: Rs. {item.price}</h4>
      <p>{item.description}</p>
      <p>🍽️ Serves 2 people</p>
    </div>
  </div>

  <div className="review-card">
    <h3>⭐ Customer Reviews</h3>
    <div className="reviews-list">
      {reviews.map((review, idx) => (
        <div key={idx} className="review-item">
          <strong>{review.name}</strong>
          <div>Rating: {"⭐".repeat(review.rating)}</div>
          <p>{review.comment}</p>
        </div>
      ))}
    </div>
  </div>

</div>
    );
};
export default ReviewPage;  