import "./Collapsible.css";

// Something that opens and closes in height: the answers of the FAQ and, on small screens, the details of
// Education and Work. "isInstant" skips the movement (see useOpenRow).
function Collapsible({ isOpen, isInstant, id, children }) {
  const className = [
    "collapsible",
    isOpen && "collapsible--open",
    isInstant && "collapsible--instant",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div id={id} className={className} aria-hidden={!isOpen}>
      <div className="collapsibleClip">{children}</div>
    </div>
  );
}

export default Collapsible;
