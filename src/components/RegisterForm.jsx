// Cada campo tiene su <label htmlFor> con el mismo id del campo:
// así el texto de la etiqueta es el nombre accesible.
const RegisterForm = () => (
  <form className="register-form">
    <label htmlFor="register-name">Nombre</label>
    <input id="register-name" name="name" type="text" />

    <label htmlFor="register-email">Correo</label>
    <input
      id="register-email"
      name="email"
      type="email"
      aria-describedby="email-hint"
    />
    <p id="email-hint">Usa tu correo institucional.</p>

    <label htmlFor="register-career">Carrera</label>
    <input id="register-career" name="career" type="text" />

    <button type="submit">Comenzar encuesta</button>
  </form>
);

export default RegisterForm;
