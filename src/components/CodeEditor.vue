<script setup lang="ts">
import { ref, watch } from 'vue'
import { VueMonacoEditor } from '@guolao/vue-monaco-editor'
import { useFileSystem } from '../composables/useFileSystem'

const { activeFile } = useFileSystem()
const editorValue = ref('')
const editorLanguage = ref('typescript')

watch(activeFile, (newFile) => {
  if (newFile && newFile.content) {
    editorValue.value = newFile.content
    editorLanguage.value = newFile.language || 'text'
  } else {
    editorValue.value = '// Select a file to view content'
    editorLanguage.value = 'text'
  }
}, { immediate: true })

const handleChange = (val: string) => {
  if (activeFile.value) {
    activeFile.value.content = val
  }
}

const MONACO_OPTIONS = {
  minimap: { enabled: false },
  theme: 'vs-dark',
  automaticLayout: true,
  fontSize: 14,
  fontFamily: "'Consolas', 'Monaco', 'Courier New', monospace",
  scrollBeyondLastLine: false,
}
</script>

<template>
  <div class="editor-container fill-height">
    <vue-monaco-editor
      v-model:value="editorValue"
      :language="editorLanguage"
      :options="MONACO_OPTIONS"
      theme="vs-dark"
      @change="handleChange"
      class="monaco-editor-instance"
    />
  </div>
</template>

<style scoped>
.editor-container {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.monaco-editor-instance {
  width: 100%;
  height: 100%;
}
</style>
