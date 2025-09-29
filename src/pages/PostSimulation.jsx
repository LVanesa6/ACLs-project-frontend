import { useState } from "react";
import styles from "../styles/Home.module.css"
import PostSimulationPanel from "../components/PostSimulationPanel";
import UsersPanel from "../components/UsersPanel"

function PostSimulation(){
    const [selectedUser, setSelectedUser] = useState(null);

    return(
        <div className={styles.container}>
            <UsersPanel onSelectUser={setSelectedUser}/>
            <PostSimulationPanel />
        </div>
    )
}

export default PostSimulation;