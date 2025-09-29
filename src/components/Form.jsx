import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Spinner from 'react-bootstrap/Spinner';

export const DynamicForm = ({ fields, onSubmit, buttonText = "Submit" }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    // Parsear roles si existe
    if (data.roles) {
      try {
        data.roles = JSON.parse(data.roles);
      } catch (e) {
        console.warn("No se pudo parsear 'roles' como JSON", e);
      }
    }

    try {
      await onSubmit(data);
    } catch (err) {
      console.error("Error en DynamicForm:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {fields.map((field, index) => (
        <Form.Group className="mb-3" controlId={field.id} key={index}>
          <Form.Label>{field.label}</Form.Label>

          {field.type === "select" ? (
            <Form.Select
              name={field.name}
              defaultValue={field.defaultValue || ""}
              required={field.required || false}
            >
              <option value="" disabled>{field.placeholder || "Seleccione una opción"}</option>
              {field.options.map((option, idx) => (
                <option key={idx} value={option.value}>{option.label}</option>
              ))}
            </Form.Select>
          ) : field.type === "password" ? (
            <div style={{ position: "relative" }}>
              <Form.Control
                type={showPassword ? "text" : "password"}
                name={field.name}
                placeholder={field.placeholder}
                defaultValue={field.defaultValue || ""}
                readOnly={field.readOnly || false}
                required={field.required || false}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  color: "#888"
                }}
              >
                {showPassword ?
                  <svg style={{ width: "20px", height: "20px", color: 'black' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                  :
                  <svg style={{ width: "20px", height: "20px", color: 'black' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                }
              </span>
            </div>
          ) : (
            <Form.Control
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              defaultValue={field.defaultValue || ""}
              readOnly={field.readOnly || false}
              required={field.required || false}
              accept={field.accept || undefined}
            />
          )}

          {field.text && <Form.Text className="text-muted">{field.text}</Form.Text>}
        </Form.Group>
      ))}

      <div className="d-grid mt-4">
        <Button variant="success" type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
              />{" "}
              Cargando...
            </>
          ) : (
            buttonText
          )}
        </Button>
      </div>
    </Form>
  );
};
