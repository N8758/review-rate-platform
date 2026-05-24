import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSingleCompany } from "../services/companyApi";
import { getReviews, addReview, likeReview } from "../services/reviewApi";
import ReviewCard from "../components/ReviewCard";
import AddReviewModal from "../components/AddReviewModal";
import "./CompanyDetails.css";

function CompanyDetails() {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [average, setAverage] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  const backendUrl = import.meta.env.VITE_API_URL.replace("/api", "");

  const loadData = async () => {
    const companyRes = await getSingleCompany(id);
    setCompany(companyRes.data.company);
    const reviewRes = await getReviews(id);
    setReviews(reviewRes.data.reviews);
    setAverage(reviewRes.data.averageRating);
    setTotalReviews(reviewRes.data.reviews?.length || 0);
  };

  useEffect(() => { loadData(); }, []);

  const submitReview = async (data) => {
    await addReview(id, data);
    loadData();
  };

  const handleLike = async (reviewId) => {
    await likeReview(reviewId);
    loadData();
  };

  if (!company) {
    return <div className="loading">Loading...</div>;
  }

  const imageUrl = company.logo?.startsWith("/uploads")
    ? `${backendUrl}${company.logo}`
    : company.logo;

  return (
    <div className="details-page">
      <div className="details-container">

        {/* ── Company info card — horizontal like Figma ── */}
        <div className="company-info-card">

          {/* Left: logo */}
          <img
            className="company-logo"
            src={imageUrl || "https://via.placeholder.com/80"}
            alt={company.name}
          />

          {/* Middle: name, address, rating */}
          <div className="company-info-middle">
            <h1 className="company-name">{company.name}</h1>

            <p className="company-address">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#9333ea">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              {company.address}
            </p>

            {/* Stars row */}
            <div className="company-rating-row">
              <span className="company-avg">{Number(average).toFixed(1)}</span>
              <div className="company-stars">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} className={`cstar ${i <= Math.round(average) ? "filled" : "empty"}`}
                    viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <span className="company-review-count">{totalReviews} Reviews</span>
            </div>
          </div>

          {/* Right: founded date + Add Review button */}
          <div className="company-info-right">
            <p className="company-founded">
              Founded on<br/>
              {new Date(company.foundedOn).toLocaleDateString()}
            </p>
            <AddReviewModal submitReview={submitReview} />
          </div>

        </div>

        {/* ── Reviews list ── */}
        <p className="result-found">Result Found: {totalReviews}</p>

        <div className="reviews-container">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <ReviewCard key={review._id} review={review} likeReview={handleLike} />
            ))
          ) : (
            <div className="no-reviews">
              <h2>No Reviews Found</h2>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default CompanyDetails;