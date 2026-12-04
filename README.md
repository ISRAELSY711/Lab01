# Encuesta de la clase

Laboratorios 1 y 2 de Programación Integrativa de Componentes Web (Unidad 2: React).

Interfaz de la Encuesta de la clase con sus tres secciones: registro, preguntas y administración. El Laboratorio 1 la armó con componentes, props y `children`. El Laboratorio 2 (libro, secciones 03-08 a 03-13) le agrega eventos y estado: al elegir una opción o escribir, la respuesta se guarda y el encabezado dice cuántas preguntas llevas.

**Autor:** Israel Segovia

## Cómo ejecutarlo

Necesitas Node.js 22 LTS o más reciente (se probó con Node v24.22.0) y npm.

```bash
git clone https://github.com/ISRAELSY711/Lab01.git
cd Lab01
npm install
npm run dev
```

Luego abre en el navegador la dirección que muestra la terminal, normalmente http://localhost:5173/.

Para comprobar el código: `npm run lint` y `npm run build`.

## Estructura

```
src/
  components/
    AdminQuestionForm.jsx
    ChoiceOption.jsx
    Footer.jsx
    Header.jsx
    Panel.jsx
    QuestionCard.jsx
    RegisterForm.jsx
    TextAnswer.jsx
  data/
    questions.js
  App.jsx
  index.css
  main.jsx
```

## Componentes

| Componente | Recibe | Qué muestra |
| --- | --- | --- |
| Header | answered, total | Título y «Respondiste N de 3 preguntas» con `aria-live="polite"` |
| Footer | — | Pie |
| Panel | title, children | Una `<section>` con su `<h2>`; el id lo genera `useId` |
| RegisterForm | — | Nombre, correo y carrera, con label + htmlFor |
| QuestionCard | question, number, total, children | `<fieldset>` con `<legend>` y «Pregunta 1 de 3» |
| ChoiceOption | questionId, option, checked, onAnswer | Un radio con su texto |
| TextAnswer | questionId, value, onAnswer | Un `<textarea>` con nombre accesible |
| AdminQuestionForm | — | Texto, tipo, opciones, obligatoria y «Agregar pregunta» |

## Cómo viajan los datos (Laboratorio 2)

- `answers` vive en `App` con `useState({})`, como un objeto `{ idDePregunta: valor }`. `App` es el dueño porque es el padre común del `Header` y de las preguntas.
- **Los datos bajan:** cada `ChoiceOption` recibe `checked` y el `TextAnswer` recibe `value`. El `Header` recibe `answered`, que se calcula de `answers` en cada render (no es otro state).
- **Los eventos suben:** las opciones y el texto avisan con `onAnswer(questionId, value)`. `App` reemplaza el objeto con `setAnswers((prev) => ({ ...prev, [questionId]: value }))`, sin mutarlo.
- «Borrar mis respuestas» es un `<button type="button">` que deja `answers` en `{}`; está deshabilitado mientras no hay respuestas.

## Declaración de uso de IA

Usé Claude (Anthropic). En el Laboratorio 1 me ayudó con una pequeña parte del código y del README. En el Laboratorio 2 me ayudo a arreglar inconsistencias que tenía, y me explicó el porque. Yo revisé cada sección, la probé en el navegador, hice los commits y tomé las capturas con React DevTools.
