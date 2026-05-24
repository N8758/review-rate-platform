import { useState } from "react";
import "./AddReviewModal.css";

function AddReviewModal({ submitReview }) {
  const [showReview, setShowReview] = useState(false);
  const [data, setData] = useState({
    fullName: "",
    subject: "",
    reviewText: "",
    rating: 4,
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.fullName.trim()) return alert("Please enter full name");
    if (!data.subject.trim()) return alert("Please enter subject");
    if (!data.reviewText.trim()) return alert("Please enter review");
    submitReview(data);
    setShowReview(false);
    setData({ fullName: "", subject: "", reviewText: "", rating: 4 });
  };

  const ratingLabels = {
    1: "Poor",
    2: "Fair",
    3: "Good",
    4: "Satisfied",
    5: "Excellent",
  };

  return (
    <>
      {/* Trigger button — purple, top right of company detail page */}
      <button className="add-review-btn" onClick={() => setShowReview(true)}>
        + Add Review
      </button>

      {/* Modal overlay */}
      {showReview && (
        <div className="modal-overlay" onClick={() => setShowReview(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>

            {/* Decorative blob (top-left, matches Figma) */}
            <div className="modal-blob" />

            {/* Close button */}
            <button className="modal-close" onClick={() => setShowReview(false)}>
              ✕
            </button>

            <h2 className="modal-title">Add Review</h2>

            <form onSubmit={handleSubmit}>
              <label className="modal-label">Full Name</label>
              <input
                className="modal-input"
                name="fullName"
                placeholder="Enter..."
                value={data.fullName}
                onChange={handleChange}
              />

              <label className="modal-label">Subject</label>
              <input
                className="modal-input"
                name="subject"
                placeholder="Enter..."
                value={data.subject}
                onChange={handleChange}
              />

              <label className="modal-label">Enter your Review</label>
              <textarea
                className="modal-textarea"
                name="reviewText"
                placeholder="Description"
                value={data.reviewText}
                onChange={handleChange}
              />

              {/* Star rating — clickable stars like Figma */}
              <label className="modal-label">Rating</label>
              <div className="star-row">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`modal-star ${star <= data.rating ? "filled" : "empty"}`}
                    onClick={() => setData({ ...data, rating: star })}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="star-label">{ratingLabels[data.rating]}</span>
              </div>

              <button className="modal-submit-btn" type="submit">
                Save
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AddReviewModal;