import { useId, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./Popup.css";

// A modal <dialog>: the browser closes it on Esc, keeps Tab inside and gives the focus back when it
// closes. A click outside closes it too.
function Popup({ icon: Icon, title, className = "", onClose, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return createPortal(
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- Esc does it from the keyboard
    <dialog
      ref={dialogRef}
      className={`outlined popup ${className}`}
      aria-labelledby={titleId}
      onClose={(event) => {
        // React also passes on the close event of a dialog opened inside this one
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        // a click on the backdrop has the dialog itself as target
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="popupTopBar">
        <div className="popupTitleContainer">
          <Icon fontSize="large" className="popupTitleIcon" />
          <h2 className="popupTitle" id={titleId}>
            {title}
          </h2>
        </div>
        <button type="button" className="popupExit" aria-label="Close" onClick={onClose}>
          X
        </button>
      </div>
      {children}
    </dialog>,
    document.getElementById("portal"),
  );
}

export default Popup;
