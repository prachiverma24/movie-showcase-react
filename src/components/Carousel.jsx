import { useState } from "react";

export default function Carousel({ items = [] }) {
  const [index, setIndex] = useState(0);

  if (!items.length) return null;

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  const active = items[index];

  return (
    <section className="carousel" aria-roledescription="carousel">
      <button className="carousel__nav carousel__nav--prev" onClick={prev} aria-label="Previous">
        ‹
      </button>

      <div className="carousel__viewport">
        <div
          className="carousel__slide"
          key={active.id}
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/w780${active.backdrop_path})`,
          }}
        >
          <div className="carousel__overlay">
            <h3 className="carousel__title">{active.title}</h3>
          </div>
        </div>
      </div>

      <button className="carousel__nav carousel__nav--next" onClick={next} aria-label="Next">
        ›
      </button>
    </section>
  );
}
