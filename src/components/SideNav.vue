<template>
  <div class="side-nav">
    <!-- Logo区域 -->
    <div class="logo-section">
      <div class="logo">
        <t-icon name="cube" size="32" color="white" />
        <span>Three.js 学习</span>
      </div>
    </div>

    <!-- 导航菜单 -->
    <t-menu
      v-model:value="activeMenu"
      theme="dark"
      :default-expanded="expandedKeys"
      @click="handleMenuClick"
    >
      <t-menu-item value="home" to="/">
        <template #icon>
          <t-icon name="home" />
        </template>
        首页概览
      </t-menu-item>

      <t-submenu value="basic" title="基础篇">
        <template #icon>
          <t-icon name="layers" />
        </template>
        <t-menu-item value="basic-scene" to="/basic-scene">
          <template #icon>
            <t-icon name="view-module" />
          </template>
          基础场景
        </t-menu-item>
        <t-menu-item value="geometries" to="/geometries">
          <template #icon>
            <t-icon name="format-color-fill" />
          </template>
          几何体
        </t-menu-item>
        <t-menu-item value="materials-lighting" to="/materials-lighting">
          <template #icon>
            <t-icon name="lightbulb" />
          </template>
          材质与光照
        </t-menu-item>
      </t-submenu>

      <t-submenu value="intermediate" title="进阶篇">
        <template #icon>
          <t-icon name="tools" />
        </template>
        <t-menu-item value="animation" to="/animation">
          <template #icon>
            <t-icon name="play-circle" />
          </template>
          动画系统
        </t-menu-item>
        <t-menu-item value="camera-controls" to="/camera-controls">
          <template #icon>
            <t-icon name="camera" />
          </template>
          相机控制
        </t-menu-item>
        <t-menu-item value="textures" to="/textures">
          <template #icon>
            <t-icon name="image" />
          </template>
          纹理贴图
        </t-menu-item>
        <t-menu-item value="particles" to="/particles">
          <template #icon>
            <t-icon name="blur" />
          </template>
          粒子系统
        </t-menu-item>
      </t-submenu>

      <t-submenu value="advanced" title="高级篇">
        <template #icon>
          <t-icon name="rocket" />
        </template>
        <t-menu-item value="post-processing" to="/post-processing">
          <template #icon>
            <t-icon name="filter" />
          </template>
          后处理效果
        </t-menu-item>
        <t-menu-item value="model-loading" to="/model-loading">
          <template #icon>
            <t-icon name="file-3d" />
          </template>
          模型加载
        </t-menu-item>
        <t-menu-item value="physics" to="/physics">
          <template #icon>
            <t-icon name="physics" />
          </template>
          物理引擎
        </t-menu-item>
        <t-menu-item value="shaders" to="/shaders">
          <template #icon>
            <t-icon name="code" />
          </template>
          自定义着色器
        </t-menu-item>
      </t-submenu>
    </t-menu>

    <!-- 底部信息 -->
    <div class="footer-info">
      <t-divider />
      <div class="progress-info">
        <p class="progress-text">学习进度</p>
        <t-progress
          :percentage="learningProgress"
          theme="success"
          size="small"
        />
        <p class="progress-detail">{{ completedLessons }}/{{ totalLessons }} 课程</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const activeMenu = ref('home')
const expandedKeys = ref(['basic', 'intermediate', 'advanced'])

// 学习进度数据
const completedLessons = ref(0)
const totalLessons = ref(11)

const learningProgress = computed(() => {
  return Math.round((completedLessons.value / totalLessons.value) * 100)
})

// 监听路由变化，更新活跃菜单
watch(
  () => route.path,
  (newPath) => {
    const routeToMenuMap = {
      '/': 'home',
      '/basic-scene': 'basic-scene',
      '/geometries': 'geometries',
      '/materials-lighting': 'materials-lighting',
      '/animation': 'animation',
      '/camera-controls': 'camera-controls',
      '/textures': 'textures',
      '/particles': 'particles',
      '/post-processing': 'post-processing',
      '/model-loading': 'model-loading',
      '/physics': 'physics',
      '/shaders': 'shaders'
    }
    activeMenu.value = routeToMenuMap[newPath] || 'home'
  },
  { immediate: true }
)

const handleMenuClick = ({ value }) => {
  // TDesign Menu 组件会自动处理路由跳转
  console.log('Menu clicked:', value)
}

// 模拟学习进度更新
const updateProgress = () => {
  // 这里可以根据实际的学习情况来更新进度
  // 例如从 localStorage 或者后端 API 获取
  const visitedRoutes = JSON.parse(localStorage.getItem('visitedRoutes') || '[]')
  completedLessons.value = visitedRoutes.length
}

// 在组件挂载时更新进度
updateProgress()

// 监听路由变化，更新访问记录
watch(
  () => route.path,
  (newPath) => {
    if (newPath !== '/') {
      let visitedRoutes = JSON.parse(localStorage.getItem('visitedRoutes') || '[]')
      if (!visitedRoutes.includes(newPath)) {
        visitedRoutes.push(newPath)
        localStorage.setItem('visitedRoutes', JSON.stringify(visitedRoutes))
        updateProgress()
      }
    }
  }
)
</script>

<style scoped>
.side-nav {
  height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

.logo-section {
  padding: 24px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
  font-size: 16px;
  font-weight: 600;
}

.footer-info {
  margin-top: auto;
  padding: 16px;
  color: rgba(255, 255, 255, 0.8);
}

.progress-info {
  text-align: center;
}

.progress-text {
  margin-bottom: 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

.progress-detail {
  margin-top: 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

/* 自定义菜单样式 */
:deep(.t-menu) {
  background: transparent !important;
  border: none !important;
}

:deep(.t-menu-item) {
  color: rgba(255, 255, 255, 0.8) !important;
  border-radius: 8px !important;
  margin: 4px 8px !important;
  transition: all 0.3s ease !important;
}

:deep(.t-menu-item:hover) {
  background: rgba(255, 255, 255, 0.1) !important;
  color: white !important;
}

:deep(.t-menu-item.t-is-active) {
  background: rgba(255, 255, 255, 0.2) !important;
  color: white !important;
  font-weight: 600 !important;
}

:deep(.t-submenu__title) {
  color: rgba(255, 255, 255, 0.9) !important;
  font-weight: 600 !important;
  border-radius: 8px !important;
  margin: 4px 8px !important;
}

:deep(.t-submenu__title:hover) {
  background: rgba(255, 255, 255, 0.1) !important;
}

:deep(.t-icon) {
  font-size: 16px !important;
}

:deep(.t-divider) {
  border-color: rgba(255, 255, 255, 0.1) !important;
}
</style>
