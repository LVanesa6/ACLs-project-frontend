import styles from '../styles/Report.module.css';
import ReportPanel from '../components/ReportPanel';
import { Button } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";

function Report(){

    const navigate = useNavigate();

    const handleFinishSimulation = () => {
        navigate("/");
    };

    return (
        <div className={styles.container}>
            <div>
                <h2>Generar informe</h2>
            </div>
            <ReportPanel/>
            <Button variant="success" onClick={handleFinishSimulation}>Volver al menú principal</Button>
        </div>
    )
}

export default Report;