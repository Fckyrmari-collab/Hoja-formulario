import { useEffect, useState } from "react";
import { API_URL, pedirApi, sesionVencida } from "../api.js";
import ResumenHojaVida from "./ResumenHojaVida.jsx";

// Convierte lo que devuelve /api/mi-hoja-vida al mismo formato del formulario
function convertirHoja(respuesta) {
  const academico = respuesta.informacion_academica || {};
  return {
    ...respuesta,
    nivel: academico.nivel,
    titulo: academico.titulo,
    institucion: academico.institucion,
    graduacion: academico.graduacion,
    cursos: (academico.cursos || []).map((c) => c.nombre_curso),
    experiencias: (respuesta.experiencias || []).map((exp) => ({
      empresa: exp.empresa,
      cargo: exp.cargo,
      tiempo: exp.tiempo,
      habilidades: (exp.habilidades || []).map((h) => h.nombre_habilidad),
      funciones: (exp.funciones || []).map((f) => f.nombre_funcion)
    }))
  };
}

function Inicio({ sesion, aviso, empezar, alExpirar }) {
  const rol = sesion.usuario.rol;
  const esAprendiz = rol === "Aprendiz";
  const esReclutador = rol === "Reclutador";

  // "cargando" | "sin-hoja" | "con-hoja" | "lista" | "otro-rol" | "error"
  const [estado, setEstado] = useState(
    esAprendiz || esReclutador ? "cargando" : "otro-rol"
  );
  const [hoja, setHoja] = useState(null);
  const [hojas, setHojas] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!esAprendiz && !esReclutador) return;
    let activo = true; // evita actualizar si el componente ya se cerró

    const ruta = esAprendiz ? "/api/mi-hoja-vida" : "/api/hojas-vida";

    pedirApi(ruta, { token: sesion.token })
      .then((respuesta) => {
        if (!activo) return;
        if (esAprendiz) {
          setHoja(convertirHoja(respuesta));
          setEstado("con-hoja");
        } else {
          setHojas(respuesta.hojas_de_vida || []);
          setEstado("lista");
        }
      })
      .catch((err) => {
        if (!activo) return;
        if (esAprendiz && err.estado === 404) {
          setEstado("sin-hoja");
        } else if (sesionVencida(err)) {
          alExpirar();
        } else {
          setError(err.message);
          setEstado("error");
        }
      });

    return () => {
      activo = false;
    };
  }, [sesion.token, esAprendiz, esReclutador, alExpirar]);

  return (
    <div className="formulario vista-previa">
      <h2>Inicio</h2>

      {aviso && <p className="mensaje exito">{aviso}</p>}

      {estado === "cargando" && <p className="centrado">Cargando...</p>}

      {estado === "error" && <p className="mensaje error">{error}</p>}

      {estado === "otro-rol" && (
        <p className="centrado">
          Este panel es para aprendices y reclutadores. Tu rol es <strong>{rol}</strong>.
        </p>
      )}

      {estado === "sin-hoja" && (
        <div className="centrado">
          <p>Aún no has registrado tu hoja de vida.</p>
          <div className="botones">
            <button type="button" onClick={empezar}>
              Crear mi hoja de vida
            </button>
          </div>
        </div>
      )}

      {estado === "con-hoja" && hoja && (
        <>
          <p className="centrado">Esta es la hoja de vida que tienes guardada:</p>
          <ResumenHojaVida
            datos={hoja}
            fotoUrl={hoja.foto ? `${API_URL}/static/${hoja.foto}` : null}
          />
        </>
      )}

      {estado === "lista" && (
        <div className="preview-seccion">
          <h3>Hojas de vida registradas ({hojas.length})</h3>
          {hojas.length === 0 ? (
            <p>Todavía no hay hojas de vida.</p>
          ) : (
            <div className="tabla-contenedor">
              <table className="tabla-hojas">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Programa</th>
                    <th>Ficha</th>
                    <th>Ciudad</th>
                    <th>Correo</th>
                  </tr>
                </thead>
                <tbody>
                  {hojas.map((h) => (
                    <tr key={h.id_aprendiz}>
                      <td>{h.nombre}</td>
                      <td>{h.programa}</td>
                      <td>{h.ficha}</td>
                      <td>{h.ciudad}</td>
                      <td>{h.correo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Inicio;
