import { Button } from "react-bootstrap";
import styles from "../styles/PostSimulationPanel.module.css";
import { useNavigate } from "react-router-dom";

function PostSimulationPanel(){
    const navigate = useNavigate();

    const handleToMenuNavigate = () => {
        navigate("/");
    };

    const handleToReportNavigate = () => {
        navigate("/report");
    }

    return (
        <div className={styles.container}>
            <div>
                <h3>Simulación finalizada</h3>
            </div>
            <div className={styles.buttonContainer}>
                <Button variant="success" onClick={handleToReportNavigate}>Generar informe</Button>
                <Button variant="success" onClick={handleToMenuNavigate} >Volver al menú principal</Button>
            </div>
        </div>
    )
}

export default PostSimulationPanel;