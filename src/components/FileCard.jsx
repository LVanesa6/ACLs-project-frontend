import { Button } from "react-bootstrap";
import ModalForm from "./ModalForm";
import { fieldsEditFile } from "../FormConstants";
import styles from "../styles/FileCard.module.css";
import { editFile } from "../api/api";

function FileCard({ file, isSelected, onSelect, onUpdate }) {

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

    return (
        <div className={`${styles.card} ${isSelected ? styles.selected : ""}`}       >
            <strong>{file.name}</strong>
            <div className={styles.icon}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
                </svg>
            </div>
            <p>Seguridad: {get_resource_level(file.resource_level)}</p>
            <ModalForm
                tittle="Modificar archivo"
                fields={fieldsEditFile(file.name, file.resource_level)}
                onSubmit={async (data) => {
                    data.id = file.id; // Agregar el ID del archivo a los datos
                    const result = await editFile(data);
                    if (result) {
                        onUpdate();
                    }
                    return true;
                }}
                trigger={<Button variant="success">editar</Button>}
                buttonText="Modificar"
            />
            
            <Button variant="dark" onClick={onSelect}>
                {isSelected ? "seleccionado" : "seleccionar"}
            </Button>
        </div>
    );
}

export default FileCard;