import RatingStars from "./RatingStars";
import "./ReviewCard.css";

function ReviewCard({ review, likeReview }) {
  return (
    <div className="review-card">

      {/* Header: name left, date right */}
      <div className="review-header">
        <h3 className="review-name">{review.fullName}</h3>
        <p className="review-date">
          {new Date(review.createdAt).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Asia/Kolkata",
          })}
        </p>
      </div>

      {/* Subject */}
      <h4 className="review-subject">{review.subject}</h4>

      {/* Review text */}
      <p className="review-text">{review.reviewText}</p>

      {/* Stars */}
      <RatingStars rating={review.rating} />

      {/* Like button */}
      <button className="like-btn" onClick={() => likeReview(review._id)}>
        👍 {review.likes}
      </button>

    </div>
  );
}

export default ReviewCard;