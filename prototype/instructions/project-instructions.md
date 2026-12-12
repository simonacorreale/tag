# Project Instructions — Front-end Prototype Foundation

## Objective
Set up the foundations of an interactive front-end prototype designed to simulate, explore and test the user interface (UI) and its interactions.

The prototype must be easy to maintain, extend and iterate on. Prioritize simplicity, modularity and clean code.

## 1. Technical requirements

- **Front-end only:** No backend, server-side logic, database or API integrations. The prototype is intended exclusively to simulate and test the UI.
- **Vanilla technologies:** Use HTML5, CSS3 and Vanilla JavaScript.
- **No frameworks:** Avoid React, Vue, Angular, Bootstrap, Tailwind or other frameworks and complex technology stacks.
- **Lightweight architecture:** Keep dependencies to a minimum. Prefer native browser capabilities and standard web technologies.
- **Interactive experience:** Implement UI interactions using JavaScript, simulating application behavior through local data and client-side logic.

## 2. Project structure

Organize the project using a clear and maintainable folder structure. Keep source files, assets, data and documentation separate.

```text
project/
├── index.html
├── css/        styles.css · components.css · variables.css
├── js/         main.js · components/ · services/ · utils/
├── assets/     images/ · icons/ · fonts/
├── data/       content.json · users.json · README.md
└── instructions/project-instructions.md
```

The structure can be adapted to the complexity of the prototype, but files must remain organized by responsibility.

## 3. Data management

**All content displayed in the prototype must originate from structured local data files stored in the `data/` directory.**

- Store text, labels, descriptions, user information, lists, statuses and other dynamic content in dedicated data files.
- Prefer JSON files for structured data.
- Do not hardcode content directly into HTML templates or JavaScript components.
- Use JavaScript to load, process and render data dynamically.
- Keep data separate from presentation and interaction logic.
- Use realistic mock data to simulate application scenarios.
- Ensure that updating a data file automatically updates the corresponding UI wherever that data is used.

HTML should define the structural foundation, CSS should handle presentation, JavaScript should manage interactions and rendering, and data files should provide the content.

## 4. Code quality and best practices

- Use semantic HTML5 elements.
- Write modular, readable and reusable JavaScript.
- Use consistent naming conventions.
- Avoid duplicated code and unnecessary dependencies.
- Keep CSS organized, using reusable classes and CSS custom properties.
- Separate UI components, utilities and application logic where appropriate.
- Ensure responsive behavior across desktop, tablet and mobile.
- Consider accessibility, including keyboard navigation, semantic structure and appropriate contrast.
- Add comments only when they clarify non-obvious logic.

## 5. Prototype behavior

- Implement interactions and UI states using Vanilla JavaScript.
- Use local mock data to reproduce realistic application scenarios.
- Simulate loading, empty, success and error states where relevant.
- Ensure that buttons, navigation elements, forms and interactive components behave consistently.
- Avoid implementing features that require real authentication, persistent server-side storage or external services.

## 6. Development workflow

1. Inspect the project requirements and available reference materials.
2. Define the initial folder and file structure.
3. Identify the data entities and create the necessary mock data files.
4. Establish the HTML, CSS and JavaScript foundations.
5. Implement the UI progressively, separating structure, presentation, data and behavior.
6. Test the main interactions and responsive layouts.

## 7. Core principles

1. **Simplicity over complexity:** Do not introduce unnecessary technologies or abstractions.
2. **Data-driven UI:** All prototype content must come from local files in `data/`.
3. **Separation of concerns:** Keep structure, styling, logic, assets and content independent.
4. **Reusability:** Build components and utilities that can be reused across the prototype.
5. **Maintainability:** Make the project easy to understand, modify and extend.
6. **Prototype-first approach:** Focus on UI fidelity, interactions and usability testing rather than production infrastructure.

## Expected outcome

Deliver a functional, interactive and data-driven front-end prototype with a clean project architecture, ready for iterative UI development and usability testing. Do not introduce a backend or unnecessary infrastructure.

## Deviations in this project

- **No server, no Node.js, no tooling:** the prototype opens with a double click on `index.html`. Browsers block `fetch()` and ES modules from `file://`, so:
  - data files are `data/*.js`: a JSON object assigned to `window.APP_DATA` (one registration line, then pure JSON). Edit only the values;
  - JavaScript uses classic `<script>` tags in dependency order, sharing one `window.App` namespace.
- `assets/` is not created yet: product images are emoji from `data/catalog.js` and fonts are system fonts. Add the folder when real images, icons or fonts arrive.
- `data/scenario.js` holds the events that happen during a test session (a product selling out).
- `data/catalog.js` was added next to `content.js` and `users.js` for products and departments.
- The start-up error text lives in `index.html` (`#view` data attribute), because the content data itself may be what fails to load.
