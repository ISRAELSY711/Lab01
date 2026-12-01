// Un radio con su texto. Todos los radios de una pregunta
// comparten el mismo name, y cada uno tiene su propio id.
const ChoiceOption = ({ questionId, option }) => (
  <div className="choice-option">
    <input
      id={`question-${questionId}-${option.value}`}
      name={`question-${questionId}`}
      type="radio"
      value={option.value}
    />
    <label htmlFor={`question-${questionId}-${option.value}`}>
      {option.label}
    </label>
  </div>
);

export default ChoiceOption;
