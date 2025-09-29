import { useState, useEffect } from "react";
import UserCard from "./UserCard";
import ModalForm from "./ModalForm";
import styles from "../styles/UsersPanel.module.css";
import { Button } from "react-bootstrap";
import { fieldsAddUser } from "../FormConstants";
import { addUser } from "../api/api";
import { getUsers } from "../api/api";

function UsersPanel({ onSelectUser }) {
  const [selectedUser, setSelectedUser] = useState(null);

  const [users, setUsers] = useState([]);

  const fetchData = async () => {
    const data = await getUsers();
    setUsers(data);
  };
  
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className={styles.container}>
      <div>
        <h2>Listado de usuarios</h2>
      </div>

      <div>
        {users.map((u) => (
          <UserCard
            key={u.id}
            user={u}
            isSelected={selectedUser === u.username}
            onSelect={() => {
                setSelectedUser(u.username)
                onSelectUser(u)
            }}
            onEdit={fetchData}
          />
        ))}
      </div>

      <div className={styles.footer}>
        <ModalForm
          tittle="Agregar nuevo usuario"
          fields={fieldsAddUser()}
          onSubmit={async (data) => {
            const result = await addUser(data);
            if (result) fetchData();
            console.log("Nuevo usuario agregado:", data);
            return true;
          }}
          trigger={<Button variant="success">Agregar usuario</Button>}
          buttonText="Agregar"
        />
      </div>
    </div>
  );
}

export default UsersPanel;
