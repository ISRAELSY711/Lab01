// Contenedor genérico: no sabe qué pantalla lleva dentro.
// Su API es un id, un título y el contenido (children).
const Panel = ({ id, title, children }) => (
  <section className="panel" aria-labelledby={`${id}-title`}>
    <h2 id={`${id}-title`}>{title}</h2>
    {children}
  </section>
);

export default Panel;
