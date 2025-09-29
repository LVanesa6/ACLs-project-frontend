export const fieldsAddUser = () => [
    {
        id: "username",
        name: "username",
        label: "Nombre de usuario",
        type: "text",
        required: true,
    },
    {
        id: "role",
        name: "role",
        label: "Rol",
        type: "select",
        options: [
            { value: "admin", label: "Administrador (Nivel de seguridad alto)" },
            { value: "user", label: "Usuario (Nivel de seguridad medio)" },
            { value: "guest", label: "Invitado (Nivel de seguridad bajo)"}
        ],
        required: true,
    }
]

export const fieldsEditUser = (username = "", role = "") => [
    {
        id: "username",
        name: "username",
        label: "Nombre de usuario",
        type: "text",
        required: true,
        defaultValue: username,
        readOnly: true,
    },
    {
        id: "role",
        name: "role",
        label: "Rol",
        type: "select",
        options: [
            { value: "admin", label: "Administrador (Nivel de seguridad alto)" },
            { value: "user", label: "Usuario (Nivel de seguridad medio)" },
            { value: "guest", label: "Invitado (Nivel de seguridad bajo)"}
        ],
        defaultValue: role,
        required: true,
    }
]

export const fieldsAddFile = () => [
    {
        id: "name",
        name: "name",
        label: "Nombre del archivo",
        type: "text",
        required: true,
    },
    {
        id: "resource_level",
        name: "resource_level",
        label: "Nivel de seguridad",
        type: "select",
        options: [
            { value: 3, label: "Secreto (Alto)"},
            { value: 2, label: "Confidencial (Medio)"},
            { value: 1, label: "Público (Bajo)" }
        ],
        required: true,
    }
]

export const fieldsEditFile = (name = "", resource_level = "") => [
    {
        id: "name",
        name: "name",
        label: "Nombre del archivo",
        type: "text",
        required: true,
        defaultValue: name,
        readOnly: true,
    },
    {
        id: "resource_level",
        name: "resource_level",
        label: "Nivel de seguridad",
        type: "select",
        defaultValue: resource_level,
        options: [
            { value: 3, label: "Secreto (Alto)"},
            { value: 2, label: "Confidencial (Medio)"},
            { value: 1, label: "Público (Bajo)" }
        ],
        required: true,
    }
]