import { useId } from "react";

// Contenedor reutilizable: no sabe qué pantalla lleva dentro.
// Su API es solo un título y el contenido (children).
const Panel = ({ title, children }) => {
  // useId genera un id distinto en cada uso del Panel: con tres paneles
  // en la página no hay ids repetidos y cada section tiene su propio nombre.
  const titleId = useId();

  return (
    <section className="panel" aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      {children}
    </section>
  );
};

export default Panel;
