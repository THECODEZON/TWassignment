import { ChevronLeft, ChevronRight } from "lucide-react";

export default function HeroPanel({
  currentYear,
  currentMonthData,
  imgVisible,
  setImgVisible,
  handleNavigate,
  isPrevDisabled
}) {
  return (
    <div className="wc-left">
      <img
        className="wc-img"
        src={currentMonthData.image}
        alt={currentMonthData.name}
        style={{ opacity: imgVisible ? 1 : 0 }}
        onLoad={() => setImgVisible(true)}
      />
      <div className="wc-img-overlay" />
      <div className="wc-badge">
        <span className="wc-year">{currentYear}</span>
        <span className="wc-month-name">{currentMonthData.name}</span>
        <div className="wc-nav">
          <button
            className="wc-nav-btn"
            onClick={() => handleNavigate(-1)}
            disabled={isPrevDisabled}
            aria-label="Previous month"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            className="wc-nav-btn"
            onClick={() => handleNavigate(1)}
            aria-label="Next month"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
