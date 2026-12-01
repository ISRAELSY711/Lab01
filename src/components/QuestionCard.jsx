// Función pura: con los mismos datos devuelve siempre el mismo texto.
const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

// La tarjeta no sabe si sus opciones son radios o un texto:
// las recibe ya armadas como children.
const QuestionCard = ({ question, number, total, children }) => (
  <fieldset
    className="question-card"
    aria-describedby={`question-${question.id}-progress`}
  >
    <legend>
      {question.text}
      {question.required ? " *" : ""}
    </legend>
    <p id={`question-${question.id}-progress`}>
      {formatProgress(number, total)}
    </p>
    {children}
  </fieldset>
);

export default QuestionCard;
