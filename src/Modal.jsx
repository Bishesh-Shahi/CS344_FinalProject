import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

// Modal Component: Renders children into a portal div outside the main DOM hierarchy.
// Useful for overlays, dialogs, etc.
const Modal = ({ children }) => {
  const elRef = useRef(null);
  if (!elRef.current) {
    elRef.current = document.createElement("div");
  }

  useEffect(() => {
    const modalRoot = document.getElementById("modal");
    modalRoot.appendChild(elRef.current);
    // Cleanup: remove the element when component unmounts
    return () => modalRoot.removeChild(elRef.current);
  }, []);

  return createPortal(children, elRef.current);
};

export default Modal;
