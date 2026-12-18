import "./Paragraphs.css";

// A text written as a list of paragraphs, like the descriptions in src/data.
function Paragraphs({ texts, className = "" }) {
  return (
    <div className={`paragraphs ${className}`}>
      {texts.map((text, index) => (
        <p key={index}>{text}</p>
      ))}
    </div>
  );
}

export default Paragraphs;
