// El texto que se ve es el que baja de App (value), no el que guarda el DOM.
const TextAnswer=({ questionId, value, onAnswer }) => {
  const handleChange=(event) => {
    // Ya no solo imprime: avisa a quien guarda las respuestas.
    onAnswer(questionId, event.target.value);
  };

  return (
    <div className="text-answer">
      <label htmlFor={`question-${questionId}-answer`}>Tu respuesta</label>
      <textarea id={`question-${questionId}-answer`} name={`question-${questionId}`} rows={4} value={value} onChange={handleChange}/>
    </div>
  );
};

export default TextAnswer;
