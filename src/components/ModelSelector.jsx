import { useState } from 'react';
import { Button } from 'react-bootstrap';
import styles from '../styles/ModelSelector.module.css';

function ModelSelector({ onSelect }) {
  const models = [
    { id: "Bell-LaPadula", label: "Bell-LaPadula (Confidencialidad)" },
    { id: "Biba", label: "Biba (Integridad)" },
  ];


  // Estado para guardar el modelo seleccionado
  const [selectedModel, setSelectedModel] = useState("Bell-LaPadula");

  const handleSelect = (id) => {
    setSelectedModel(id);
    if (onSelect) onSelect(id);
  };

  return (
    <div className={styles.container}>
      {models.map((m) => (
        <Button
          key={m.id}
          onClick={() => handleSelect(m.id)}
          variant={selectedModel === m.id ? "success" : "outline-secondary"}
        >
          {m.label}
        </Button>
      ))}
    </div>
  );
}

export default ModelSelector;
