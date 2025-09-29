import styles from "../styles/SimulationPanel.module.css"
import ModelSelector from "./ModelSelector";
import FilesPanel from "./FilesPanel";
import { fieldsAddFile } from "../FormConstants";
import ModalForm from "./ModalForm";
import { useState, useEffect } from "react";
import { Button } from "react-bootstrap";
import ModalAction from "./ModalAction";
import { addFile } from "../api/api";
import { getFiles } from "../api/api";
import { useNavigate } from "react-router-dom";

function SimulationPanel({ selectedUser, selectedModelInitial }){

    const [selectedModel, setSelectedModel] = useState(selectedModelInitial)    
    const [selectedFile, setSelectedFile] = useState(null)
    const [files, setFiles] = useState([]);
    const navigate = useNavigate();

    const handleFinishSimulation = () => {
        navigate("/post-simulation");
    };


    const fetchFileData = async () => {
        const data = await getFiles();
        setFiles(data);
    }

    useEffect(() => {
        fetchFileData();
    }, []);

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
        <div className={styles.container}>
            <div>
                <h3>Simulación iniciada</h3>
            </div>
            <div className={styles.selection}>
                <div>
                    <p>Cambiar modelo</p>
                    <ModelSelector onSelect={setSelectedModel}/>
                </div>
                <div>
                    <p>Usuario seleccionado</p>
                    <h2>{selectedUser ? selectedUser.username : "Ninguno"}</h2>
                    <p>Rol: {selectedUser ? selectedUser.role : "-"}</p>
                </div>
                <div>
                    <p>Archivo seleccionado</p>
                    <h2>{selectedFile ? selectedFile.name : "Ninguno"}</h2>
                    <p>Nivel de seguridad: {selectedFile ? get_resource_level(selectedFile.resource_level): "-"}</p>
                    <ModalAction
                        file={selectedFile}
                        user={selectedUser}
                        model={selectedModel}
                        trigger={<Button variant="success">Elegir acción</Button>}
                    />
                </div>
            </div>
            <div>
                <FilesPanel 
                    onSelectFile={setSelectedFile} 
                    files={files}
                    onUpdate={()=> {
                        fetchFileData();
                        setSelectedFile(null);
                    }
                }
                />
            </div>
            <div className={styles.footer}>
                <ModalForm
                    tittle="Añadir nuevo archivo"
                    fields={fieldsAddFile()}
                    onSubmit={async (data) => {
                        const result = await addFile(data);
                        if (result) {
                            fetchFileData();
                        }
                        return true;
                    }}
                    trigger={<Button variant="success">Añadir archivo</Button>}
                    buttonText="Agregar"
                />
                
                <Button variant="success" onClick={handleFinishSimulation}>Detener simulación</Button>
            </div>
        </div>
    )
}

export default SimulationPanel;