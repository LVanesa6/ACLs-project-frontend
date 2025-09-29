import { useState } from "react";
import ModelSelector from "./ModelSelector";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import styles from "../styles/InitSimulationPanel.module.css";
import { runSimulation } from "../api/api";

function InitSimulationPanel({ selectedUser }){

    const [selectedModel, setSelectedModel] = useState("Bell-LaPadula")
    const navigate = useNavigate();

      const handleStartSimulation = () => {
        runSimulation();
        navigate("/simulation");
    };
            
    return (
        <div className={styles.container}>
            <div>
                <h3>Escoja un modelo para iniciar la </h3>
                <h3>simulación</h3>
            </div>
            <div className={styles.selection}>
                <ModelSelector onSelect={setSelectedModel}/>
                <div>
                    <p>Usuario seleccionado</p>
                    <h2>{selectedUser ? selectedUser.username : "Ninguno"}</h2>
                    <p>Rol: {selectedUser ? selectedUser.role : "-"}</p>
                </div>
            </div>
            <div className={styles.footer}>
                <Button variant="success" onClick={handleStartSimulation}>Iniciar simulación</Button>
            </div>
        </div>
    )
}

export default InitSimulationPanel;