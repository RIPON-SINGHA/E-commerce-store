export default function ReviewSection({ review, rating }) {
    return (
        <section className="review-section">
            <div className="rating-point-container">
                <h3 className="rating-review-section-title">rating and review</h3>
                <div className="rating-point-circle">
                    <h4 className="rating-point">{rating}★ out of 5</h4>
                </div>
            </div>

            <div className="review-wrapper">
                <ul className="customer-review-list">
                    {review.map((rev, idx) => (
                        <li className="review" key={idx}>
                            <div className="reviewer-basic-data">
                                <div className="reviewer-avater"></div>
                                <p className="reviewer-name">{rev.reviewerName}</p>
                                <p className="reviewer-email">[{rev.reviewerEmail}]</p>
                                <p className="reviewer-rating">{rev.rating}★</p>
                            </div>

                            <p className="reviewer-comment">{rev.comment}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
