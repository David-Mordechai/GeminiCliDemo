<script setup lang="ts">
import { ref } from 'vue'
import FileTree from './components/FileTree.vue'
import CodeEditor from './components/CodeEditor.vue'

const drawer = ref(true)
</script>

<template>
  <v-app class="vscode-app">
    <!-- Activity Bar (Leftmost narrow strip) -->
    <v-navigation-drawer
      rail
      rail-width="48"
      permanent
      color="#333333"
      theme="dark"
      class="activity-bar"
    >
      <v-list density="compact" nav class="pa-0">
        <v-list-item value="files" active-class="activity-active" class="activity-item py-3">
          <v-icon size="large">mdi-file-multiple-outline</v-icon>
        </v-list-item>
        <v-list-item value="search" class="activity-item py-3">
          <v-icon size="large">mdi-magnify</v-icon>
        </v-list-item>
        <v-list-item value="git" class="activity-item py-3">
          <v-icon size="large">mdi-source-branch</v-icon>
        </v-list-item>
        <v-list-item value="extensions" class="activity-item py-3">
          <v-icon size="large">mdi-view-grid-plus-outline</v-icon>
        </v-list-item>
      </v-list>
      
      <template v-slot:append>
         <v-list density="compact" nav class="pa-0">
           <v-list-item value="settings" class="activity-item py-3">
            <v-icon size="large">mdi-cog-outline</v-icon>
          </v-list-item>
         </v-list>
      </template>
    </v-navigation-drawer>

    <!-- Sidebar (Explorer) -->
    <v-navigation-drawer
      v-model="drawer"
      width="250"
      permanent
      color="#252526"
      theme="dark"
      class="sidebar-explorer"
    >
      <div class="explorer-header px-4 py-2 text-uppercase text-caption font-weight-bold">
        Explorer
      </div>
      <v-divider></v-divider>
      <FileTree />
    </v-navigation-drawer>

    <!-- Main Editor Area -->
    <v-main class="editor-main">
      <CodeEditor />
    </v-main>

    <!-- Status Bar -->
    <v-footer app height="22" color="#007acc" class="status-bar d-flex justify-space-between px-2 py-0 text-caption text-white">
      <div class="d-flex align-center">
        <span class="mr-3"><v-icon size="x-small" class="mr-1">mdi-source-branch</v-icon> main*</span>
        <span class="mr-3"><v-icon size="x-small" class="mr-1">mdi-sync</v-icon></span>
        <span>0 errors, 0 warnings</span>
      </div>
      <div class="d-flex align-center">
        <span class="mr-3">Ln 12, Col 45</span>
        <span class="mr-3">UTF-8</span>
        <span class="mr-3">TypeScript</span>
        <span><v-icon size="x-small">mdi-bell-outline</v-icon></span>
      </div>
    </v-footer>
  </v-app>
</template>

<style scoped>
.vscode-app {
  background-color: #1e1e1e;
  color: #cccccc;
}
.activity-bar {
  border-right: 1px solid #2b2b2b;
}
.activity-item {
  justify-content: center;
  margin-bottom: 0 !important;
  border-left: 2px solid transparent;
  border-radius: 0 !important;
}
.activity-active {
  border-left-color: #ffffff;
  opacity: 1;
}
.sidebar-explorer {
  border-right: 1px solid #2b2b2b;
}
.explorer-header {
  color: #bbbbbb;
}
.editor-main {
  background-color: #1e1e1e;
  overflow: hidden;
}
.status-bar {
  user-select: none;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>
