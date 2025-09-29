import { useState } from "react";
import UsersPanel from "../components/UsersPanel";
import SimulationPanel from "../components/SimulationPanel";
import styles from "../styles/Home.module.css"


function Simulation (){
    const [selectedUser, setSelectedUser] = useState(null);

    return (
        <div className={styles.container}>
            <UsersPanel onSelectUser={setSelectedUser}/>
            <SimulationPanel selectedUser={selectedUser} selectedModelInitial={"Bell-LaPadula"}/>
        </div>
    )

}

export default Simulation;