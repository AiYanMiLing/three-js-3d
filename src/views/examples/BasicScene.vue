<template>
  <div class="basic-scene">
    <t-row :gutter="24">
      <!-- 3D场景区域 -->
      <t-col :span="8">
        <t-card title="基础场景演示" header-bordered>
          <div ref="threeContainer" class="three-container"></div>
        </t-card>
      </t-col>

      <!-- 控制面板 -->
      <t-col :span="4">
        <t-card title="控制面板" header-bordered>
          <t-space direction="vertical" size="large">
            <div>
              <t-text tag="div" theme="primary">旋转速度</t-text>
              <t-slider
                v-model="rotationSpeed"
                :min="0"
                :max="0.1"
                :step="0.01"
                @change="updateRotationSpeed"
              />
              <t-text tag="div" variant="text3">{{ rotationSpeed.toFixed(3) }}</t-text>
            </div>

            <t-checkbox
              v-model="wireframe"
              @change="toggleWireframe"
            >
              线框模式
            </t-checkbox>

            <t-button
              theme="default"
              variant="outline"
              block
              @click="resetCamera"
            >
              重置相机
            </t-button>

            <t-button
              theme="primary"
              variant="outline"
              block
              @click="changeColor"
            >
              随机颜色
            </t-button>
          </t-space>
        </t-card>
      </t-col>
    </t-row>

    <!-- 代码展示区域 -->
    <t-card title="核心代码" header-bordered style="margin-top: 24px;">
      <t-tabs>
        <t-tab-panel value="scene" label="场景设置">
          <pre class="code-block"><code>// 创建场景
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222);

// 创建相机
const camera = new THREE.PerspectiveCamera(
  75,                                   // 视野角度
  window.innerWidth / window.innerHeight, // 宽高比
  0.1,                                  // 近平面
  1000                                  // 远平面
);
camera.position.z = 5;

// 创建渲染器
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);</code></pre>
        </t-tab-panel>

        <t-tab-panel value="geometry" label="几何体创建">
          <pre class="code-block"><code>// 创建立方体几何体
const geometry = new THREE.BoxGeometry(1, 1, 1);

// 创建材质
const material = new THREE.MeshBasicMaterial({
  color: 0x00ff00
});

// 创建网格（几何体 + 材质）
const cube = new THREE.Mesh(geometry, material);

// 添加到场景
scene.add(cube);</code></pre>
        </t-tab-panel>

        <t-tab-panel value="animation" label="动画循环">
          <pre class="code-block"><code>// 动画循环函数
function animate() {
  requestAnimationFrame(animate);

  // 旋转立方体
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  // 渲染场景
  renderer.render(scene, camera);
}

// 开始动画
animate();</code></pre>
        </t-tab-panel>
      </t-tabs>
    </t-card>

    <!-- 学习要点 -->
    <t-card title="本节学习要点" header-bordered style="margin-top: 24px;">
      <t-list :data="learningPoints" size="large">
        <template #item="{ item }">
          <t-list-item>
            <t-list-item-meta :title="item.title" :description="item.description">
              <template #avatar>
                <t-icon :name="item.icon" theme="primary" />
              </template>
            </t-list-item-meta>
          </t-list-item>
        </template>
      </t-list>
    </t-card>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

const threeContainer = ref()
const rotationSpeed = ref(0.01)
const wireframe = ref(false)

let scene, camera, renderer, cube
let animationId

const learningPoints = [
  {
    icon: 'layers',
    title: 'Scene（场景）',
    description: '所有3D对象的容器，相当于一个虚拟的3D世界'
  },
  {
    icon: 'camera',
    title: 'Camera（相机）',
    description: '定义观察者的视角，决定从哪个角度看3D世界'
  },
  {
    icon: 'monitor',
    title: 'Renderer（渲染器）',
    description: '负责将3D场景渲染成2D图像显示在屏幕上'
  },
  {
    icon: 'format-color-fill',
    title: 'Geometry（几何体）',
    description: '定义3D对象的形状和结构'
  },
  {
    icon: 'palette',
    title: 'Material（材质）',
    description: '定义3D对象的外观，如颜色、反射等'
  },
  {
    icon: 'view-module',
    title: 'Mesh（网格）',
    description: '几何体和材质的组合，形成可见的3D对象'
  }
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
  threeContainer.value.appendChild(renderer.domElement)

  // 创建立方体
  const geometry = new THREE.BoxGeometry(1, 1, 1)
  const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 })
  cube = new THREE.Mesh(geometry, material)
  scene.add(cube)

  // 开始动画循环
  animate()
}

const animate = () => {
  animationId = requestAnimationFrame(animate)

  // 旋转立方体
  cube.rotation.x += rotationSpeed.value
  cube.rotation.y += rotationSpeed.value

  renderer.render(scene, camera)
}

const updateRotationSpeed = (value) => {
  rotationSpeed.value = value
}

const toggleWireframe = (checked) => {
  cube.material.wireframe = checked
}

const resetCamera = () => {
  camera.position.set(0, 0, 5)
  camera.rotation.set(0, 0, 0)
}

const changeColor = () => {
  const randomColor = Math.random() * 0xffffff
  cube.material.color.setHex(randomColor)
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
  if (renderer && threeContainer.value) {
    threeContainer.value.removeChild(renderer.domElement)
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.three-container {
  width: 100%;
  height: 400px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.code-block {
  background: #f8f9fa;
  padding: 16px;
  border-radius: 6px;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  line-height: 1.5;
  color: #333;
}

.code-block code {
  background: none;
  padding: 0;
}

@media (max-width: 768px) {
  .three-container {
    height: 300px;
  }
}
</style>
