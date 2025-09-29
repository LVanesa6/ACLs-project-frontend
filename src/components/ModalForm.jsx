import { useState } from "react";
import Modal from 'react-bootstrap/Modal';
import { DynamicForm } from "./Form";

function ModalForm({ fields, onSubmit, buttonText = "Aceptar", tittle, trigger }) {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>
            {/* El trigger es lo que se clickea para abrir el modal */}
            <span onClick={handleShow} style={{ cursor: 'pointer' }}>
                {trigger}
            </span>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>{tittle}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <DynamicForm
                        fields={fields}
                        onSubmit={async (formData) => {
                            const result = await onSubmit(formData);
                            if (result !== false) {
                                handleClose();
                            }
                        }}
                        buttonText={buttonText}
                    />

                </Modal.Body>
            </Modal>
        </>
    );
}

export default ModalForm;
