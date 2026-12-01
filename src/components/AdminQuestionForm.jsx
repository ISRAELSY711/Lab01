// Formulario para crear una pregunta. Todavía no guarda nada:
// los eventos y el estado llegan en el Laboratorio 2.
const AdminQuestionForm = () => (
  <form className="admin-question-form">
    <label htmlFor="admin-question-text">Texto de la pregunta</label>
    <input id="admin-question-text" name="text" type="text" />

    <label htmlFor="admin-question-type">Tipo</label>
    <select id="admin-question-type" name="type" defaultValue="single">
      <option value="single">Opción única</option>
      <option value="text">Texto libre</option>
    </select>

    <label htmlFor="admin-question-options">Opciones</label>
    <textarea
      id="admin-question-options"
      name="options"
      rows={4}
      aria-describedby="admin-question-options-hint"
    />
    <p id="admin-question-options-hint">Escribe una opción por línea.</p>

    <div className="admin-question-required">
      <input id="admin-question-required" name="required" type="checkbox" />
      <label htmlFor="admin-question-required">Obligatoria</label>
    </div>

    <button type="submit">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;
