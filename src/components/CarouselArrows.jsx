import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import "./CarouselArrows.css";

// "item" is what the arrows change: screen readers say "Next card".
function CarouselArrows({ item, onPrevious, onNext, iconSize = "small" }) {
  return (
    <>
      <button
        type="button"
        className="plainButton carouselArrow carouselArrow--previous pressable"
        aria-label={`Previous ${item}`}
        onClick={onPrevious}
      >
        <ArrowForwardIosIcon fontSize={iconSize} />
      </button>
      <button
        type="button"
        className="plainButton carouselArrow carouselArrow--next pressable"
        aria-label={`Next ${item}`}
        onClick={onNext}
      >
        <ArrowForwardIosIcon fontSize={iconSize} />
      </button>
    </>
  );
}

export default CarouselArrows;
