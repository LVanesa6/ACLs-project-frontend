import { useState } from 'react';
import { Modal, Button } from "react-bootstrap";
import styles from '../styles/ModalAction.module.css';
import Swal from 'sweetalert2';
import { runAction } from '../api/api';

function ModalAction({ file, user, model, trigger }) {

    const actions = [
        { id: "read", label: "Leer" },
        { id: "write", label: "Escribir" }
    ];

    const get_resource_level = (level) => {
        switch(level){
            case 1:
                return "Público";
            case 2:
                return "Confidencial";
            case 3:
                return "Secreto";
            default:
                return "-";
        }
    }

    const [selectedAction, setSelectedAction] = useState("read");
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => {
        if (!file || !user) {
            Swal.fire({
                icon: "error",
                title: "No se puede realizar la acción",
                text: "Debe seleccionar un archivo y un usuario primero.",
                confirmButtonText: "OK",
            });
            return
        };
        setShow(true)
    };

    return (
        <>
            {/* El trigger es lo que se clickea para abrir el modal */}
            <span onClick={handleShow} style={{ cursor: 'pointer' }}>
                {trigger}
            </span>
            <Modal show={show} centered onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Seleccionar acción</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className={styles.container}>
                        <div className={styles.info}>
                            <strong>Archivo:</strong>
                            <p>{file ? `${file.name} - ${get_resource_level(file.resource_level)}` : ""} </p>
                            <p></p>
                            <strong>Usuario:</strong>
                            <p>{user ? `${user.username} - ${user.role}` : "" }</p>
                            <p></p>
                            <strong>Modelo:</strong>
                            <p>{model}</p>
                        </div>
                        <div className={styles.actions}>
                            {actions.map((a) => (
                                <Button
                                    key={a.id}
                                    onClick={() => setSelectedAction(a.id)}
                                    variant={selectedAction === a.id ? "success" : "outline-secondary"}
                                >
                                    {a.label}
                                </Button> 
                            ))}               
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="success" onClick={async () => {
                        const response = await runAction(model, user.id, file.id, selectedAction)
                    }}
                    >
                        Ejecutar acción
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default ModalAction;