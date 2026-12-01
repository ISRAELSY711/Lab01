# Encuesta de la clase

Laboratorio 1 de Programación Integrativa de Componentes Web (Unidad 2: React).

Interfaz de la Encuesta de la clase con sus tres pantallas: registro, preguntas y administración. Está hecha con componentes de React, props y `children`. Todavía no tiene estado, así que los formularios se ven pero no guardan nada.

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
| Header · Footer | — | Título de la app y pie |
| Panel | id, title, children | Una `<section>` con su `<h2>` |
| RegisterForm | — | Nombre, correo y carrera, con label + htmlFor |
| QuestionCard | question, number, total, children | `<fieldset>` con `<legend>` y «Pregunta 1 de 3» |
| ChoiceOption | questionId, option | Un radio con su texto |
| TextAnswer | questionId | Un `<textarea>` con nombre accesible |
| AdminQuestionForm | — | Texto, tipo, opciones, obligatoria y «Agregar pregunta» |

## Declaración de uso de IA

Usé Claude (Anthropic) como asistente para generar una pequeña parte del código y de este README. Revisé y probé el resultado en el navegador antes de entregarlo.
