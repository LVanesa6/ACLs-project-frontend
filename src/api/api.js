import { API_URLS } from "./apiURLs";
import Swal from "sweetalert2";

export async function addUser(user) {
  try {
    const response = await fetch(`${API_URLS.BASE}/add_user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
        await Swal.fire({
            icon: "error",
            title: "Fallo al registrar el usuario",
            text: "El usuario no se pudo registrar en el sistema.",
            confirmButtonText: "OK",
        });
      throw new Error("Error al agregar usuario");

    }
    Swal.fire({
        icon: "success",
        title: "¡Registro exitoso!",
        text: "El usuario fue registrado correctamente.",
        confirmButtonText: "OK",
    });
    return await response.json();
  } catch (error) {
    console.error(error);
    return { message: "Error de conexión con el servidor" };
  }
}

export async function getUsers() {
  try {
    const response = await fetch(`${API_URLS.BASE}/get_users`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Error al obtener usuarios");
    }

    return await response.json(); // Devuelve lista de usuarios
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function editUser(user) {
  try {
    const response = await fetch(`${API_URLS.BASE}/edit_user/${user.id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
        await Swal.fire({
            icon: "error",
            title: "Fallo al modificar el usuario",
            text: "El usuario no se pudo modificar en el sistema.",
            confirmButtonText: "OK",
        });
      throw new Error("Error al modificar usuario");

    }
    Swal.fire({
        icon: "success",
        title: "Modificación exitosa!",
        text: "El usuario fue modificado correctamente.",
        confirmButtonText: "OK",
    });
    return await response.json();
  } catch (error) {
    console.error(error);
    return { message: "Error de conexión con el servidor" };
  }
}

export async function addFile(file) {
  try {
    const response = await fetch(`${API_URLS.BASE}/add_file`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(file),
    });

    if (!response.ok) {
        await Swal.fire({
            icon: "error",
            title: "Fallo al registrar el archivo",
            text: "El archivo no se pudo registrar en el sistema.",
            confirmButtonText: "OK",
        });
      throw new Error("Error al agregar archivo");

    }
    Swal.fire({
        icon: "success",
        title: "¡Registro exitoso!",
        text: "El archivo fue registrado correctamente.",
        confirmButtonText: "OK",
    });
    return await response.json();
  } catch (error) {
    console.error(error);
    return { message: "Error de conexión con el servidor" };
  }
}

export async function getFiles() {
  try {
    const response = await fetch(`${API_URLS.BASE}/get_files`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Error al obtener archivos");
    }

    return await response.json(); // Devuelve lista de archivos
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function editFile(file) {
  try {
    const response = await fetch(`${API_URLS.BASE}/edit_file/${file.id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(file),
    });

    if (!response.ok) {
        await Swal.fire({
            icon: "error",
            title: "Fallo al modificar el archivo",
            text: "El archivo no se pudo modificar en el sistema.",
            confirmButtonText: "OK",
        });
      throw new Error("Error al modificar archivo");

    }
    Swal.fire({
        icon: "success",
        title: "Modificación exitosa!",
        text: "El archivo fue modificado correctamente.",
        confirmButtonText: "OK",
    });
    return await response.json();
  } catch (error) {
    console.error(error);
    return { message: "Error de conexión con el servidor" };
  }
}

export async function runAction(model, user_id, file_id, action) {
  try {
    const response = await fetch(`${API_URLS.BASE}/run_action`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ model, user_id, file_id, action }),
    });

    if (!response.ok) {
        await Swal.fire({
            icon: "error",
            title: "Fallo al ejecutar la acción",
            text: "No se pudo ejecutar la acción por un fallo inesperado.",
            confirmButtonText: "OK",
        });
      throw new Error("Error al Ejecutar acción");

    }

    const body_json = await response.json();
    console.log(body_json);

    Swal.fire({
        icon: body_json.result === 0 ? "error" : "success",
        title: body_json.result === 0 ? "Acceso denegado" : "Acceso concedido",
        text: body_json.message,
        confirmButtonText: "OK",
    });
    return await response.json();
  } catch (error) {
    console.error(error);
    return { message: "Error de conexión con el servidor" };
  }
}

export async function runSimulation() {
  try {
    const response = await fetch(`${API_URLS.BASE}/run_simulation`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Error al ejecutar simulación");
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}