import { useState } from "react";
import { pedirApi } from "../api.js";
import { correoValido } from "../validaciones.js";

function Login({ alIniciarSesion, irARegistro, aviso, correoInicial }) {
  const [correo, setCorreo] = useState(correoInicial || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const enviar = async (e) => {
    e.preventDefault();
    setError("");

    const correoLimpio = correo.trim().toLowerCase();

    // Validaciones antes de llamar a Flask
    if (correoLimpio === "" || password === "") {
      setError("Escribe tu correo y tu contraseña.");
      return;
    }
    if (!correoValido(correoLimpio)) {
      setError("El correo no tiene un formato válido.");
      return;
    }

    setCargando(true);
    try {
      const respuesta = await pedirApi("/api/login", {
        metodo: "POST",
        cuerpo: { correo: correoLimpio, password }
      });
      alIniciarSesion(respuesta.access_token, respuesta.usuario);
    } catch (err) {
      // Aquí llegan los mensajes de Flask: "Correo o contraseña incorrectos", "El usuario está inactivo"...
      setError(err.message);
      setCargando(false);
    }
  };

  return (
    <div className="formulario acceso">
      <h2>Iniciar Sesión</h2>

      {aviso && <p className="mensaje exito">{aviso}</p>}
      {error && <p className="mensaje error">{error}</p>}

      <form onSubmit={enviar} noValidate>
        <div className="grupo">
          <label>Correo Electrónico</label>
          <input
            type="email"
            placeholder="correo@sena.edu.co"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            autoComplete="email"
          />
        </div>

        <div className="grupo">
          <label>Contraseña</label>
          <input
            type="password"
            placeholder="Tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>

        <div className="botones">
          <button type="submit" disabled={cargando}>
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>
        </div>
      </form>

      <p className="cambiar-pantalla">
        ¿No tienes cuenta?{" "}
        <button type="button" className="enlace" onClick={irARegistro}>
          Regístrate aquí
        </button>
      </p>
    </div>
  );
}

export default Login;
