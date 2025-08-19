import React from "react";
import './Modal.scss'

function Modal({ show, onClose, imageSrc }) {
    if (!show) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <img src={imageSrc} alt="modal" />
                <button onClick={onClose} className="close-button">X</button>
            </div>
        </div>
    )
}

export default Modal