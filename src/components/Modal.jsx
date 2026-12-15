// Groups the heading and content areas of a reusable dialog.
import { createContext, useContext } from 'react';
const ModalContext = createContext(null);
function Modal({ children, onClose }) { return <ModalContext.Provider value={{ onClose }}><div className="modal-backdrop" role="presentation" onClick={onClose}><section className="modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>{children}</section></div></ModalContext.Provider>; }
Modal.Header = function Header({ children }) { const { onClose } = useContext(ModalContext); return <header className="modal-header"><h2>{children}</h2><button aria-label="Close dialog" onClick={onClose}>×</button></header>; };
Modal.Body = function Body({ children }) { return <div className="modal-body">{children}</div>; };
Modal.Footer = function Footer({ children }) { return <footer className="modal-footer">{children}</footer>; };
export default Modal;
