<script setup lang="ts">
import { useFileSystem } from '../composables/useFileSystem'
import FileTreeNode from './FileTreeNode.vue'

const { files } = useFileSystem()
</script>

<template>
  <v-list density="compact" nav class="pa-0">
    <FileTreeNode
      v-for="node in files"
      :key="node.id"
      :node="node"
      :depth="0"
    />
  </v-list>
</template>
