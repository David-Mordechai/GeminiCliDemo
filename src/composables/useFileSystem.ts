import { ref } from 'vue'

export interface FileNode {
  id: string
  name: string
  type: 'file' | 'folder'
  language?: string
  content?: string
  children?: FileNode[]
  isOpen?: boolean // for folders
}

const initialFiles: FileNode[] = [
  {
    id: 'root',
    name: 'PROJECT-ROOT',
    type: 'folder',
    isOpen: true,
    children: [
      {
        id: 'src',
        name: 'src',
        type: 'folder',
        isOpen: true,
        children: [
          {
            id: 'main-ts',
            name: 'main.ts',
            type: 'file',
            language: 'typescript',
            content: `import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import vuetify from './plugins/vuetify'

createApp(App).use(vuetify).mount('#app')`
          },
          {
            id: 'app-vue',
            name: 'App.vue',
            type: 'file',
            language: 'html',
            content: `<template>
  <v-app>
    <!-- App Content -->
  </v-app>
</template>`
          }
        ]
      },
      {
        id: 'package-json',
        name: 'package.json',
        type: 'file',
        language: 'json',
        content: `{
  "name": "demo-project",
  "version": "1.0.0",
  "dependencies": {
    "vue": "^3.5.0",
    "vuetify": "^3.0.0"
  }
}`
      },
      {
        id: 'readme',
        name: 'README.md',
        type: 'file',
        language: 'markdown',
        content: `# Demo Project

This is a VS Code-like interface built with Vuetify and Monaco Editor.`
      }
    ]
  }
]

const files = ref<FileNode[]>(initialFiles)
const activeFile = ref<FileNode | null>(null)

export function useFileSystem() {
  const selectFile = (file: FileNode) => {
    if (file.type === 'file') {
      activeFile.value = file
    } else {
      file.isOpen = !file.isOpen
    }
  }

  return {
    files,
    activeFile,
    selectFile
  }
}
