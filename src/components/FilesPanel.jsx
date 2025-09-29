import { useState } from "react";
import FileCard from "./FileCard";
import styles from "../styles/FilesPanel.module.css";

function FilesPanel( { onSelectFile, files, onUpdate } ) {
    const [selectedFile, setSelectedFile] = useState(null);

    return (
        <div className={styles.container}>
            {files.map((f) => (
                <FileCard 
                    key={f.id}
                    file={f}
                    isSelected={selectedFile === f.name}
                    onSelect={() => {
                        setSelectedFile(f.name);
                        onSelectFile(f);
                    }}
                    onUpdate={()=> {
                        onUpdate();
                        if (selectedFile === f.name) {
                            setSelectedFile(null);
                            onSelectFile(null);
                        }
                    }}
                />
            ))}
        </div>
    )
}

export default FilesPanel;