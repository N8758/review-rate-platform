import { Link } from "react-router-dom";
import "./CompanyCard.css";

function CompanyCard({ company }) {
  const backendUrl = import.meta.env.VITE_API_URL.replace("/api", "");
  const imageUrl = company.logo?.startsWith("/uploads")
    ? `${backendUrl}${company.logo}`
    : company.logo;

  return (
    <div className="card">
      <img
        className="card-logo"
        src={imageUrl || "https://via.placeholder.com/100"}
        alt="logo"
      />

      <div className="card-info">
        <h2 className="card-name">{company.name}</h2>

        <p className="card-address">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="#9333ea">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          {company.address}
        </p>

        <div className="card-rating">
          <span className="rating-value">{company.averageRating || 0}</span>

          {/* ✅ SVG stars — same as ReviewCard */}
          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                className={`star ${star <= Math.round(company.averageRating || 0) ? "" : "empty"}`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            ))}
          </div>

          <span className="review-count">
            {/* {company.totalReviews || 0} Reviews */}
          </span>
        </div>
      </div>

      <div className="card-right">
        <p className="card-date">
          Founded on<br/>
          {new Date(company.foundedOn).toLocaleDateString()}
        </p>
        <Link to={`/company/${company._id}`}>
          <button className="review-btn">Detail Review</button>
        </Link>
      </div>
    </div>
  );
}

export default CompanyCard;