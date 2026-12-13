import { useState } from "react";
import { vacio } from "../validaciones.js";

function FormularioAcademico({ datos, setDatos, anterior, siguiente }) {
  // Estado local solo para capturar el texto del nuevo curso a agregar
  const [nuevoCurso, setNuevoCurso] = useState("");
  const [error, setError] = useState("");

  // Actualiza campos sencillos (nivel, título, institución, graduación)
  const actualizar = (campo, valor) => {
    setDatos((prev) => ({ ...prev, [campo]: valor }));
  };

  const agregarCurso = () => {
    const curso = nuevoCurso.trim();
    if (curso === "") {
      setError("Por favor ingrese el nombre del curso.");
      return;
    }
    if (datos.cursos.some((c) => c.toLowerCase() === curso.toLowerCase())) {
      setError("Ese curso ya está en la lista.");
      return;
    }
    setError("");
    setDatos((prev) => ({ ...prev, cursos: [...prev.cursos, curso] }));
    setNuevoCurso("");
  };

  const eliminarCurso = (indice) => {
    setDatos((prev) => ({
      ...prev,
      cursos: prev.cursos.filter((_, i) => i !== indice)
    }));
  };

  const validar = () => {
    if ([datos.nivel, datos.titulo, datos.institucion, datos.graduacion].some(vacio)) {
      return "Por favor, complete todos los campos académicos antes de continuar.";
    }
    const anio = Number(datos.graduacion);
    const limite = new Date().getFullYear() + 6;
    if (!/^\d{4}$/.test(datos.graduacion.trim()) || anio < 1950 || anio > limite) {
      return `El año de graduación debe tener 4 dígitos (entre 1950 y ${limite}).`;
    }
    if (datos.cursos.length === 0) {
      return "Debe agregar al menos un curso.";
    }
    return "";
  };

  const continuar = (e) => {
    e.preventDefault();
    const problema = validar();
    setError(problema);
    if (!problema) siguiente();
  };

  return (
    <div className="formulario">
      <h2>Información Académica</h2>

      {error && <p className="mensaje error">{error}</p>}

      <form onSubmit={continuar} noValidate>
        <div className="grupo">
          <label>Nivel Educativo</label>
          <input
            type="text"
            placeholder="Ejemplo: Tecnólogo, Profesional..."
            maxLength={100}
            value={datos.nivel}
            onChange={(e) => actualizar("nivel", e.target.value)}
          />
        </div>

        <div className="grupo">
          <label>Título Obtenido / En Curso</label>
          <input
            type="text"
            placeholder="Ejemplo: Analista y Desarrollador de Software"
            maxLength={150}
            value={datos.titulo}
            onChange={(e) => actualizar("titulo", e.target.value)}
          />
        </div>

        <div className="grupo">
          <label>Institución</label>
          <input
            type="text"
            placeholder="Nombre de la institución"
            maxLength={150}
            value={datos.institucion}
            onChange={(e) => actualizar("institucion", e.target.value)}
          />
        </div>

        <div className="grupo">
          <label>Año de Graduación</label>
          <input
            type="text"
            inputMode="numeric"
            placeholder="Ejemplo: 2025"
            maxLength={4}
            value={datos.graduacion}
            onChange={(e) => actualizar("graduacion", e.target.value)}
          />
        </div>

        {/* SECCIÓN DINÁMICA DE CURSOS */}
        <div className="grupo completo">
          <label>Cursos Realizados</label>
          <div className="curso-agregar">
            <input
              type="text"
              placeholder="Nombre del curso"
              maxLength={150}
              value={nuevoCurso}
              onChange={(e) => setNuevoCurso(e.target.value)}
              onKeyDown={(e) => {
                // Enter agrega el curso en vez de enviar el formulario
                if (e.key === "Enter") {
                  e.preventDefault();
                  agregarCurso();
                }
              }}
            />
            <button type="button" onClick={agregarCurso}>
              + Agregar Curso
            </button>
          </div>
        </div>

        {/* LISTADO DE CURSOS AGREGADOS */}
        <div className="lista-cursos">
          {datos.cursos.length > 0 ? (
            datos.cursos.map((curso, indice) => (
              <div className="curso-item" key={indice}>
                <span>✓ {curso}</span>
                <button type="button" onClick={() => eliminarCurso(indice)}>
                  Eliminar
                </button>
              </div>
            ))
          ) : (
            <p className="sin-cursos">No has agregado cursos aún.</p>
          )}
        </div>

        <div className="botones">
          <button type="button" onClick={anterior}>
            Anterior
          </button>
          <button type="submit">Siguiente</button>
        </div>
      </form>
    </div>
  );
}

export default FormularioAcademico;
