"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const reviews = [
  { initial: "T", rating: 5, quote: "The car was immaculate, the handover seamless. We just got in and went.", name: "T. - DRIVEVAULT GUEST" },
  { initial: "S", rating: 4, quote: "Everything felt considered, from choosing the car to setting off for the weekend.", name: "S. - DRIVEVAULT GUEST" },
  { initial: "A", rating: 5, quote: "A lovely car and a straightforward pickup made the whole trip feel easier.", name: "A. - DRIVEVAULT GUEST" },
];

export function ReviewCarousel() {
  const [active, setActive] = useState(0);
  const review = reviews[active];
  const showPrevious = () => setActive((index) => (index - 1 + reviews.length) % reviews.length);
  const showNext = () => setActive((index) => (index + 1) % reviews.length);

  return <section className="quote review-section" aria-label="Guest reviews">
    <p className="eyebrow">A NOTE FROM THE ROAD</p>
    <div className="review-card" key={active} aria-live="polite">
      <span className="review-initial" aria-hidden="true">{review.initial}</span>
      <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill={index < review.rating ? "currentColor" : "none"} aria-hidden="true"/>)}
        <span>{review.rating}.0 / 5</span>
      </div>
      <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
      <p className="review-source">{review.name} - SAMPLE REVIEW</p>
    </div>
    <div className="review-controls">
      <button type="button" onClick={showPrevious} aria-label="Previous review"><ArrowLeft size={16}/></button>
      <span>{String(active + 1).padStart(2, "0")} <i/> {String(reviews.length).padStart(2, "0")}</span>
      <button type="button" onClick={showNext} aria-label="Next review"><ArrowRight size={16}/></button>
    </div>
  </section>;
}
