import { useState } from "react";
import UsersPanel from "../components/UsersPanel";
import InitSimulationPanel from "../components/InitSimulationPanel";
import styles from "../styles/Home.module.css"

function Home (){
  const [selectedUser, setSelectedUser] = useState(null);


    return (
        <div className={styles.container}>
            <UsersPanel onSelectUser={setSelectedUser}/>
            <InitSimulationPanel selectedUser={selectedUser}/>
        </div>
    )

}

export default Home;