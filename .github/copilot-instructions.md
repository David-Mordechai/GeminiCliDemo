# Copilot Instructions for Gemini CLI Demo

This is a VS Code-like web interface built with Vue 3, TypeScript, Vuetify, and Monaco Editor. The codebase is small but demonstrates layered architecture with state management, component composition, and third-party editor integration.

## Architecture Overview

**Three-layer design:**
1. **State Layer:** `useFileSystem.ts` composable manages mock file tree and active file selection
2. **Component Layer:** Vue components (FileTree, FileTreeNode, CodeEditor) consume composable state reactively
3. **Layout Layer:** `App.vue` orchestrates the VS Code UI structure (activity bar, sidebar, editor, footer)

**Key data flow:** File click → `selectFile()` in composable → `activeFile` ref updates → `CodeEditor` watches change → Monaco instance updates content/language

## Tech Stack & Setup

- **Build:** Vite with `vite-plugin-vuetify` (enables auto-import and treeshaking of Vuetify components)
- **Framework:** Vue 3 Composition API with `<script setup>` syntax
- **UI:** Vuetify 3 (Material Design components) with dark theme (`#1e1e1e` background, `#cccccc` text)
- **Icons:** Material Design Icons via `@mdi/font` (imported in `vuetify.ts`)
- **Editor:** Monaco Editor via `@guolao/vue-monaco-editor` wrapper with dark theme and custom options
- **Dev Commands:** `npm run dev` (Vite), `npm run build` (TypeScript check + Vite), `npm run preview`

## Critical Patterns & Conventions

### State Management (Single Composable)
`useFileSystem()` in [src/composables/useFileSystem.ts](src/composables/useFileSystem.ts) is the source of truth:
- `files`: ref array of `FileNode` (nested tree structure with id, name, type, language, content, children, isOpen)
- `activeFile`: ref pointing to currently selected file or null
- `selectFile(node)`: mutates state directly (file selection) or toggles `isOpen` for folders

**Pattern:** State is NOT exported as a store; each component calls `useFileSystem()` to get reactive refs.

### Component Prop Types
Use TypeScript interfaces from composables ([example](src/components/FileTreeNode.vue#L6)):
```typescript
import type { FileNode } from '../composables/useFileSystem'
const props = defineProps<{ node: FileNode; depth?: number }>()
```

### Recursive Tree Rendering
[FileTreeNode.vue](src/components/FileTreeNode.vue) renders itself recursively:
- Uses `v-for` on `node.children` with `depth` prop for visual indentation (`padding-left: depth * 16px`)
- Toggle folder with click: `selectFile()` toggles `node.isOpen`, children hide/show via `v-if="node.type === 'folder' && node.isOpen"`
- Active file styling via `:active="activeFile?.id === node.id"`

### Reactive File Content Synchronization
[CodeEditor.vue](src/components/CodeEditor.vue) uses `watch()` on `activeFile` ref:
- When file changes, updates `editorValue` and `editorLanguage` 
- Monaco's `@change` event writes back to `activeFile.value.content` in real-time

### Vuetify Component & Icon Usage
- Components auto-imported by `vite-plugin-vuetify`; no manual imports needed
- Icons use `mdi-*` prefix (Material Design Icons): `<v-icon>mdi-file-multiple-outline</v-icon>`
- Dark theme colors: activity bar `#333333`, sidebar `#252526`, status bar `#007acc`
- Scoped styles with `:deep()` for Vuetify internal classes (e.g., `:deep(.v-list-item__overlay)`)

### Monaco Editor Configuration
Default options in [CodeEditor.vue](src/components/CodeEditor.vue):
```typescript
const MONACO_OPTIONS = {
  minimap: { enabled: false },
  theme: 'vs-dark',
  automaticLayout: true,
  fontSize: 14,
  fontFamily: "'Consolas', 'Monaco', 'Courier New', monospace",
  scrollBeyondLastLine: false,
}
```
Language detection: mapped from `FileNode.language` field (e.g., `'typescript'`, `'json'`, `'markdown'`, `'html'`)

## Adding Features

**To add a new sidebar panel (e.g., Search):**
1. Add mock data to `FileNode[]` or create a new ref in composable
2. Create component (e.g., `SearchPanel.vue`) that calls `useFileSystem()`
3. Conditionally render in `App.vue` based on activity bar selection

**To extend file system:**
- Add nested `FileNode` objects to `initialFiles` with unique `id`, `name`, `type`, and optional `content` + `language`
- No backend: all data is client-side in memory

**To modify Monaco settings:**
- Update `MONACO_OPTIONS` in `CodeEditor.vue`
- Common tweaks: `fontSize`, `theme`, `minimap.enabled`, `wordWrap: 'on'`

## Known Limitations

- **Mock-only:** File system exists only in browser memory; no persistence or real file I/O
- **Single file edit:** Only one file open at a time (single `activeFile` ref)
- **No real CLI:** This is a UI demo; Gemini CLI integration would require backend API
