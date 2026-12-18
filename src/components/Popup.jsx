import { useId, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./Popup.css";

// A window over the page: contact form and privacy policy.
// It is the <dialog> of the browser, which takes care of the keyboard: Esc closes it, Tab stays inside,
// and when it closes the focus goes back to the button that opened it.
function Popup({ icon: Icon, title, className = "", closesOutside = false, onClose, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return createPortal(
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- from the keyboard Esc does the same
    <dialog
      ref={dialogRef}
      className={`outlined popup ${className}`}
      aria-labelledby={titleId}
      onClose={(event) => {
        // React also tells the window under this one (the privacy policy opens from the contact form):
        // that one is still open and stays there
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        // only the dark area around the window has the dialog itself as target
        if (closesOutside && event.target === event.currentTarget) onClose();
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
