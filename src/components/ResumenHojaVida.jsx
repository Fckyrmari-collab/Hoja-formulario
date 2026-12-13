// Muestra una hoja de vida. Lo usan la Vista Previa (antes de guardar)
// y la pantalla de Inicio (la hoja ya guardada en la base de datos).

function ResumenHojaVida({ datos, fotoUrl }) {
  const campo = (etiqueta, valor) => (
    <p>
      <strong>{etiqueta}:</strong> {valor || "No registrado"}
    </p>
  );

  const lista = (elementos, textoVacio) =>
    elementos && elementos.length > 0 ? (
      <ul>
        {elementos.map((elemento, i) => (
          <li key={i}>{elemento}</li>
        ))}
      </ul>
    ) : (
      <p>{textoVacio}</p>
    );

  return (
    <>
      {/* DATOS PERSONALES */}
      <div className="preview-seccion">
        <h3>Datos personales</h3>

        {fotoUrl && (
          <img className="foto-hoja" src={fotoUrl} alt={`Foto de ${datos.nombre}`} />
        )}

        {campo("Nombre", datos.nombre)}
        {campo("Edad", datos.edad)}
        {campo("Ciudad", datos.ciudad)}
        {campo("Correo", datos.correo)}
        {campo("Programa", datos.programa)}
        {campo("Ficha", datos.ficha)}
        {campo("Jornada", datos.jornada)}
      </div>

      {/* INFORMACIÓN ACADÉMICA */}
      <div className="preview-seccion">
        <h3>Información académica</h3>

        {campo("Nivel", datos.nivel)}
        {campo("Título", datos.titulo)}
        {campo("Institución", datos.institucion)}
        {campo("Año de graduación", datos.graduacion)}

        <h4>Cursos Realizados</h4>
        {lista(datos.cursos, "No se registraron cursos.")}
      </div>

      {/* EXPERIENCIA LABORAL */}
      <div className="preview-seccion">
        <h3>Experiencia Laboral</h3>

        {!datos.experiencias || datos.experiencias.length === 0 ? (
          <p>No se registró experiencia laboral.</p>
        ) : (
          datos.experiencias.map((exp, indice) => (
            <div className="experiencia-preview" key={indice}>
              <h4>
                {exp.cargo} - {exp.empresa}
              </h4>

              {campo("Tiempo de experiencia", exp.tiempo)}

              <p>
                <strong>Habilidades Técnicas:</strong>
              </p>
              {lista(exp.habilidades, "No se registraron habilidades.")}

              <p>
                <strong>Funciones Desempeñadas:</strong>
              </p>
              {lista(exp.funciones, "No se registraron funciones.")}
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default ResumenHojaVida;
