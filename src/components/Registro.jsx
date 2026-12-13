import { useState } from "react";
import { pedirApi } from "../api.js";
import { calcularEdad, correoValido, usuarioValido, vacio } from "../validaciones.js";

const VACIO = {
  nombre_usuario: "",
  correo: "",
  fecha_nacimiento: "",
  password: "",
  confirmar: ""
};

function Registro({ alRegistrarse, irALogin }) {
  const [form, setForm] = useState(VACIO);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const actualizar = (campo, valor) => {
    setForm((anterior) => ({ ...anterior, [campo]: valor }));
  };

  // Devuelve el primer error encontrado o "" si todo está bien
  const validar = () => {
    if (Object.values(form).some(vacio)) {
      return "Por favor, complete todos los campos.";
    }
    if (!usuarioValido(form.nombre_usuario.trim())) {
      return "El usuario debe tener de 3 a 50 caracteres, sin espacios (letras, números, punto, guion o guion bajo).";
    }
    if (!correoValido(form.correo.trim())) {
      return "El correo no tiene un formato válido.";
    }
    const edad = calcularEdad(form.fecha_nacimiento);
    if (Number.isNaN(edad) || edad < 0) {
      return "La fecha de nacimiento no es válida.";
    }
    if (edad < 14) {
      return "Debes tener mínimo 14 años para registrarte.";
    }
    if (form.password.length < 6) {
      return "La contraseña debe tener mínimo 6 caracteres.";
    }
    if (form.password !== form.confirmar) {
      return "Las contraseñas no coinciden.";
    }
    return "";
  };

  const enviar = async (e) => {
    e.preventDefault();
    const problema = validar();
    setError(problema);
    if (problema) return;

    setCargando(true);
    try {
      const correo = form.correo.trim().toLowerCase();
      await pedirApi("/api/registro-usuario", {
        metodo: "POST",
        cuerpo: {
          nombre_usuario: form.nombre_usuario.trim(),
          correo,
          fecha_nacimiento: form.fecha_nacimiento,
          password: form.password
        }
      });
      alRegistrarse(correo);
    } catch (err) {
      // Ej: "Ese correo ya está registrado", "Ese nombre de usuario ya existe"
      setError(err.message);
      setCargando(false);
    }
  };

  const hoy = new Date().toISOString().split("T")[0];

  return (
    <div className="formulario acceso">
      <h2>Crear Cuenta</h2>

      {error && <p className="mensaje error">{error}</p>}

      <form onSubmit={enviar} noValidate>
        <div className="grupo">
          <label>Nombre de Usuario</label>
          <input
            type="text"
            placeholder="Ejemplo: paula_solano"
            maxLength={50}
            value={form.nombre_usuario}
            onChange={(e) => actualizar("nombre_usuario", e.target.value)}
            autoComplete="username"
          />
        </div>

        <div className="grupo">
          <label>Correo Electrónico</label>
          <input
            type="email"
            placeholder="correo@sena.edu.co"
            maxLength={150}
            value={form.correo}
            onChange={(e) => actualizar("correo", e.target.value)}
            autoComplete="email"
          />
        </div>

        <div className="grupo">
          <label>Fecha de Nacimiento</label>
          <input
            type="date"
            max={hoy}
            value={form.fecha_nacimiento}
            onChange={(e) => actualizar("fecha_nacimiento", e.target.value)}
          />
        </div>

        <div className="grupo">
          <label>Contraseña</label>
          <input
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={form.password}
            onChange={(e) => actualizar("password", e.target.value)}
            autoComplete="new-password"
          />
        </div>

        <div className="grupo">
          <label>Confirmar Contraseña</label>
          <input
            type="password"
            placeholder="Repite la contraseña"
            value={form.confirmar}
            onChange={(e) => actualizar("confirmar", e.target.value)}
            autoComplete="new-password"
          />
        </div>

        <div className="botones">
          <button type="submit" disabled={cargando}>
            {cargando ? "Registrando..." : "Crear cuenta"}
          </button>
        </div>
      </form>

      <p className="cambiar-pantalla">
        ¿Ya tienes cuenta?{" "}
        <button type="button" className="enlace" onClick={irALogin}>
          Inicia sesión
        </button>
      </p>
    </div>
  );
}

export default Registro;
