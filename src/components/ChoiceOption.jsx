const ChoiceOption=({ questionId, option, onAnswer }) => {
  // Ya no solo imprime: avisa a quien guarda las respuestas.
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <div className="choice-option">
      <input id={`question-${questionId}-${option.value}`} name={`question-${questionId}`} type="radio" value={option.value} onChange={handleChange}/>
      <label htmlFor={`question-${questionId}-${option.value}`}>
        {option.label}
      </label>
    </div>
  );
};

export default ChoiceOption;
