<script setup lang="ts">
import { useFileSystem } from '../composables/useFileSystem'
import type { FileNode } from '../composables/useFileSystem'

const props = defineProps<{
  node: FileNode
  depth?: number
}>()

const { selectFile, activeFile } = useFileSystem()

const handleClick = () => {
  selectFile(props.node)
}

// Compute indentation style
const indentStyle = {
  paddingLeft: `${(props.depth || 0) * 16}px`
}
</script>

<template>
  <div>
    <v-list-item
      :active="activeFile?.id === node.id"
      :style="indentStyle"
      @click="handleClick"
      density="compact"
      active-color="primary"
      class="file-node"
    >
      <template v-slot:prepend>
        <v-icon v-if="node.type === 'folder'" size="small">
          {{ node.isOpen ? 'mdi-chevron-down' : 'mdi-chevron-right' }}
        </v-icon>
        <v-icon size="small" class="ml-1">
          {{ node.type === 'folder' ? 'mdi-folder' : 'mdi-file-outline' }}
        </v-icon>
      </template>
      <v-list-item-title class="text-caption font-weight-medium">
        {{ node.name }}
      </v-list-item-title>
    </v-list-item>

    <div v-if="node.type === 'folder' && node.isOpen">
      <FileTreeNode
        v-for="child in node.children"
        :key="child.id"
        :node="child"
        :depth="(depth || 0) + 1"
      />
    </div>
  </div>
</template>

<style scoped>
.file-node {
  min-height: 28px !important;
  cursor: pointer;
  user-select: none;
}
:deep(.v-list-item__overlay) {
  opacity: 0;
}
:deep(.v-list-item:hover > .v-list-item__overlay) {
  opacity: 0.05;
}
</style>
