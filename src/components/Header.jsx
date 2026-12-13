function Header({ usuario, cerrarSesion }) {
  return (
    <header>
      <h1>Sistema de Registro de Hojas de Vida</h1>

      {usuario && (
        <div className="usuario-sesion">
          <span>
            Hola, <strong>{usuario.nombre_usuario}</strong> ({usuario.rol})
          </span>
          <button type="button" onClick={cerrarSesion}>
            Cerrar sesión
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;
