<template>
  <div id="app">
    <t-layout>
      <!-- 侧边栏 -->
      <t-aside width="280px" class="sidebar">
        <SideNav />
      </t-aside>

      <!-- 主内容区域 -->
      <t-layout>
        <t-header class="header">
          <div class="header-content">
            <h1>Three.js 3D 图形学习平台</h1>
            <t-space>
              <t-tag theme="primary" variant="light">Vue3</t-tag>
              <t-tag theme="success" variant="light">Three.js</t-tag>
              <t-tag theme="warning" variant="light">TDesign</t-tag>
            </t-space>
          </div>
        </t-header>

        <t-content class="main-content">
          <router-view />
        </t-content>
      </t-layout>
    </t-layout>
  </div>
</template>

<script setup>
import SideNav from './components/SideNav.vue'
</script>

<style scoped>
.sidebar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-right: 1px solid #e7e7e7;
  height: 100vh;
  overflow-y: auto;
}

.header {
  background: white;
  border-bottom: 1px solid #e7e7e7;
  padding: 0 24px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.header-content h1 {
  color: #333;
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}

.main-content {
  padding: 24px;
  background: #f5f5f5;
  min-height: calc(100vh - 64px);
  overflow-y: auto;
}

/* 自定义滚动条 */
.sidebar::-webkit-scrollbar {
  width: 6px;
}

.sidebar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}

.sidebar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
}

.sidebar::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}
</style>
