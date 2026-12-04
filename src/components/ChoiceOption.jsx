// El dato baja (checked) y el aviso sube (onAnswer): el radio ya no decide
// si está marcado, se lo dice App.
const ChoiceOption=({ questionId, option, checked, onAnswer }) => {
  // Ya no solo imprime: avisa a quien guarda las respuestas.
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <div className="choice-option">
      <input id={`question-${questionId}-${option.value}`} name={`question-${questionId}`} type="radio" value={option.value} checked={checked} onChange={handleChange}/>
      <label htmlFor={`question-${questionId}-${option.value}`}>
        {option.label}
      </label>
    </div>
  );
};

export default ChoiceOption;
