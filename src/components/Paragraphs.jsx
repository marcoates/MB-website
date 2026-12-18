import "./Paragraphs.css";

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
