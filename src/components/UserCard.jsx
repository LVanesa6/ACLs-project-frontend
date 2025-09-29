import styles from "../styles/UserCard.module.css";
import { fieldsEditUser } from "../FormConstants";
import ModalForm from "./ModalForm";
import Button from "react-bootstrap/Button";
import { editUser } from "../api/api";

function UserCard({ user, isSelected, onSelect, onEdit }) {
  return (
    <div className={`${styles.card} ${isSelected ? styles.selected : ""}`}   >
      <h2 className={styles.name}>{user.username}</h2>
       <ModalForm
                tittle="Editar usuario"
                fields={fieldsEditUser(user.username, user.role)}
                onSubmit={async (data) => {
                  data.id = user.id; // Agregar el ID del usuario a los datos
                  const result = await editUser(data);
                  if (result) {
                    onEdit()
                    if (isSelected) onSelect()
                  };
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

export default UserCard;
