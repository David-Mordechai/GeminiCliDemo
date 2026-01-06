# Gemini CLI Demo - VS Code Clone

This project is a web-based "VS Code-like" interface built with Vue 3 and TypeScript, created to demonstrate the capabilities of the Gemini CLI Agent.

## 🚀 Features

*   **VS Code Layout:** A familiar interface with a sidebar explorer, activity bar, editor area, and status bar.
*   **Monaco Editor:** Integrated fully functional code editor (the same engine that powers VS Code) via `@guolao/vue-monaco-editor`.
*   **File Explorer:** A recursive file tree displaying a mock file system structure.
*   **Reactive State:** Clicking files in the explorer opens them in the editor.
*   **Material Design:** UI components styled with **Vuetify 3**.
*   **Icons:** Integrated **Material Design Icons** (`@mdi/font`).

## 🛠 Tech Stack

*   **Framework:** [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
*   **Build Tool:** [Vite](https://vitejs.dev/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **UI Library:** [Vuetify 3](https://vuetifyjs.com/)
*   **Editor:** [Monaco Editor](https://microsoft.github.io/monaco-editor/)

## 📂 Project Structure

```
src/
├── components/
│   ├── CodeEditor.vue       # Wrapper for Monaco Editor
│   ├── FileTree.vue         # Recursive file explorer
│   └── FileTreeNode.vue     # Individual tree item component
├── composables/
│   └── useFileSystem.ts     # State management for mock files & selection
├── plugins/
│   └── vuetify.ts           # Vuetify configuration & theme
├── App.vue                  # Main layout (Sidebar, Main, Footer)
└── main.ts                  # App entry point
```

## 📦 Usage

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Start Development Server:**
    ```bash
    npm run dev
    ```

3.  **Build for Production:**
    ```bash
    npm run build
    ```

## 📝 Project History

For a detailed log of the development process, tasks, and architectural decisions, please refer to [GEMINI.md](./GEMINI.md).