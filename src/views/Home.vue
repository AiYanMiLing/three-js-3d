<template>
  <div class="home">
    <!-- 欢迎区域 -->
    <t-card class="welcome-card" header-bordered>
      <template #header>
        <div class="welcome-header">
          <t-icon name="cube" size="24" />
          <span>欢迎来到 Three.js 学习平台</span>
        </div>
      </template>

      <div class="welcome-content">
        <p class="welcome-text">
          这是一个基于 Vue3 + TDesign + Three.js 构建的交互式3D图形学习平台。
          通过左侧导航可以逐步学习 Three.js 的各个知识点，每个章节都包含详细的代码示例和实时演示。
        </p>

        <div class="tech-stack">
          <t-tag theme="primary" size="large">Vue 3</t-tag>
          <t-tag theme="success" size="large">Three.js</t-tag>
          <t-tag theme="warning" size="large">TDesign</t-tag>
          <t-tag theme="danger" size="large">WebGL</t-tag>
        </div>

        <t-button theme="primary" size="large" @click="startLearning">
          <template #icon>
            <t-icon name="play-circle" />
          </template>
          开始学习
        </t-button>
      </div>
    </t-card>

    <!-- 3D演示区域 -->
    <t-card class="demo-card" header-bordered>
      <template #header>
        <div class="demo-header">
          <t-icon name="view-module" size="20" />
          <span>Three.js 演示</span>
        </div>
      </template>

      <div class="demo-container">
        <div ref="threeContainer" class="three-container"></div>

        <div class="controls">
          <t-space direction="vertical" size="large">
            <div class="control-item">
              <t-text tag="div" theme="primary">旋转速度</t-text>
              <t-slider
                v-model="rotationSpeed"
                :min="0"
                :max="0.1"
                :step="0.01"
                @change="updateRotationSpeed"
              />
            </div>

            <div class="control-item">
              <t-checkbox
                v-model="wireframe"
                @change="toggleWireframe"
              >
                线框模式
              </t-checkbox>
            </div>

            <t-button
              theme="default"
              variant="outline"
              @click="resetCamera"
            >
              重置相机
            </t-button>
          </t-space>
        </div>
      </div>
    </t-card>

    <!-- 学习路径 -->
    <t-card class="learning-path-card" header-bordered>
      <template #header>
        <div class="path-header">
          <t-icon name="map" size="20" />
          <span>学习路径</span>
        </div>
      </template>

      <div class="learning-path">
        <t-steps
          :current="currentStep"
          direction="vertical"
          :options="learningSteps"
        />
      </div>
    </t-card>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import * as THREE from 'three'

const router = useRouter()
const threeContainer = ref()

// 控制变量
const rotationSpeed = ref(0.01)
const wireframe = ref(false)
const currentStep = ref(0)

// Three.js 相关变量
let scene, camera, renderer, cube, sphere, torus
let animationId

// 学习步骤
const learningSteps = [
  { title: '基础场景', content: '学习场景、相机、渲染器的基本概念' },
  { title: '几何体', content: '掌握各种内置几何体的使用' },
  { title: '材质与光照', content: '了解不同材质类型和光照系统' },
  { title: '动画系统', content: '实现平滑的3D动画效果' },
  { title: '相机控制', content: '添加交互式相机控制器' },
  { title: '纹理贴图', content: '学习纹理加载和应用技巧' },
  { title: '粒子系统', content: '创建绚丽的粒子特效' },
  { title: '后处理', content: '添加高级视觉效果' },
  { title: '模型加载', content: '导入和显示3D模型文件' },
  { title: '物理引擎', content: '集成物理模拟功能' },
  { title: '自定义着色器', content: '编写GLSL着色器程序' }
]

const initThreeJS = () => {
  // 创建场景
  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x222222)

  // 创建相机
  camera = new THREE.PerspectiveCamera(
    75,
    threeContainer.value.clientWidth / threeContainer.value.clientHeight,
    0.1,
    1000
  )
  camera.position.z = 5

  // 创建渲染器
  renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setSize(threeContainer.value.clientWidth, threeContainer.value.clientHeight)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  threeContainer.value.appendChild(renderer.domElement)

  // 添加光源
  setupLighting()

  // 创建3D对象
  createObjects()

  // 开始动画循环
  animate()
}

const setupLighting = () => {
  // 环境光
  const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
  scene.add(ambientLight)

  // 方向光
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(5, 5, 5)
  directionalLight.castShadow = true
  scene.add(directionalLight)

  // 点光源
  const pointLight = new THREE.PointLight(0xff6b6b, 0.8, 100)
  pointLight.position.set(-5, 3, -5)
  scene.add(pointLight)
}

const createObjects = () => {
  // 创建立方体
  const cubeGeometry = new THREE.BoxGeometry(1, 1, 1)
  const cubeMaterial = new THREE.MeshPhongMaterial({ color: 0x00ff00 })
  cube = new THREE.Mesh(cubeGeometry, cubeMaterial)
  cube.position.x = -2
  cube.castShadow = true
  scene.add(cube)

  // 创建球体
  const sphereGeometry = new THREE.SphereGeometry(0.7, 32, 32)
  const sphereMaterial = new THREE.MeshPhongMaterial({ color: 0x0077ff })
  sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
  sphere.position.x = 0
  sphere.castShadow = true
  scene.add(sphere)

  // 创建环形几何体
  const torusGeometry = new THREE.TorusGeometry(0.7, 0.3, 16, 100)
  const torusMaterial = new THREE.MeshPhongMaterial({ color: 0xff7700 })
  torus = new THREE.Mesh(torusGeometry, torusMaterial)
  torus.position.x = 2
  torus.castShadow = true
  scene.add(torus)

  // 创建地面
  const planeGeometry = new THREE.PlaneGeometry(10, 10)
  const planeMaterial = new THREE.MeshPhongMaterial({ color: 0x808080 })
  const plane = new THREE.Mesh(planeGeometry, planeMaterial)
  plane.rotation.x = -Math.PI / 2
  plane.position.y = -2
  plane.receiveShadow = true
  scene.add(plane)
}

const animate = () => {
  animationId = requestAnimationFrame(animate)

  // 旋转动画
  if (cube) {
    cube.rotation.x += rotationSpeed.value
    cube.rotation.y += rotationSpeed.value
  }

  if (sphere) {
    sphere.rotation.x += rotationSpeed.value * 0.8
    sphere.rotation.y += rotationSpeed.value * 0.8
  }

  if (torus) {
    torus.rotation.x += rotationSpeed.value * 1.2
    torus.rotation.y += rotationSpeed.value * 1.2
  }

  renderer.render(scene, camera)
}

const updateRotationSpeed = (value) => {
  rotationSpeed.value = value
}

const toggleWireframe = (checked) => {
  if (cube && sphere && torus) {
    cube.material.wireframe = checked
    sphere.material.wireframe = checked
    torus.material.wireframe = checked
  }
}

const resetCamera = () => {
  camera.position.set(0, 0, 5)
  camera.rotation.set(0, 0, 0)
}

const startLearning = () => {
  router.push('/basic-scene')
}

const handleResize = () => {
  if (camera && renderer && threeContainer.value) {
    camera.aspect = threeContainer.value.clientWidth / threeContainer.value.clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(threeContainer.value.clientWidth, threeContainer.value.clientHeight)
  }
}

onMounted(() => {
  initThreeJS()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  if (renderer) {
    threeContainer.value?.removeChild(renderer.domElement)
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.welcome-card {
  margin-bottom: 24px;
}

.welcome-header,
.demo-header,
.path-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.welcome-content {
  text-align: center;
}

.welcome-text {
  margin-bottom: 24px;
  color: #666;
  line-height: 1.6;
  font-size: 16px;
}

.tech-stack {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.demo-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  align-items: start;
}

.three-container {
  width: 100%;
  height: 400px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.controls {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  height: fit-content;
}

.control-item {
  margin-bottom: 16px;
}

.learning-path {
  padding: 16px 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .demo-container {
    grid-template-columns: 1fr;
  }

  .three-container {
    height: 300px;
  }

  .tech-stack {
    gap: 8px;
  }
}

:deep(.t-steps-item__content) {
  padding-bottom: 16px;
}
</style>
