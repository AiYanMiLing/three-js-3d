<template>
  <div class="geometries">
    <t-row :gutter="24">
      <!-- 3D场景区域 -->
      <t-col :span="8">
        <t-card title="几何体展示" header-bordered>
          <div ref="threeContainer" class="three-container"></div>
        </t-card>
      </t-col>

      <!-- 控制面板 -->
      <t-col :span="4">
        <t-card title="几何体选择" header-bordered>
          <t-space direction="vertical" size="large">
            <div>
              <t-text tag="div" theme="primary">选择几何体</t-text>
              <t-select
                v-model="selectedGeometry"
                @change="changeGeometry"
                style="width: 100%"
              >
                <t-option
                  v-for="geo in geometryTypes"
                  :key="geo.value"
                  :label="geo.label"
                  :value="geo.value"
                />
              </t-select>
            </div>

            <div>
              <t-text tag="div" theme="primary">材质类型</t-text>
              <t-radio-group
                v-model="materialType"
                @change="changeMaterial"
                direction="vertical"
              >
                <t-radio value="basic">基础材质</t-radio>
                <t-radio value="normal">法向量材质</t-radio>
                <t-radio value="phong">Phong材质</t-radio>
              </t-radio-group>
            </div>

            <t-checkbox
              v-model="wireframe"
              @change="toggleWireframe"
            >
              线框模式
            </t-checkbox>

            <t-checkbox
              v-model="autoRotate"
              @change="toggleAutoRotate"
            >
              自动旋转
            </t-checkbox>

            <t-button
              theme="default"
              variant="outline"
              block
              @click="resetView"
            >
              重置视图
            </t-button>
          </t-space>
        </t-card>
      </t-col>
    </t-row>

    <!-- 几何体介绍 -->
    <t-card title="几何体详细介绍" header-bordered style="margin-top: 24px;">
      <t-collapse>
        <t-collapse-panel
          v-for="geo in geometryTypes"
          :key="geo.value"
          :value="geo.value"
          :header="geo.label"
        >
          <div class="geometry-info">
            <p><strong>描述：</strong>{{ geo.description }}</p>
            <p><strong>参数：</strong>{{ geo.parameters }}</p>
            <p><strong>应用场景：</strong>{{ geo.usage }}</p>
            <div class="code-example">
              <t-text tag="div" theme="primary">代码示例：</t-text>
              <pre class="code-block"><code>{{ geo.code }}</code></pre>
            </div>
          </div>
        </t-collapse-panel>
      </t-collapse>
    </t-card>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

const threeContainer = ref()
const selectedGeometry = ref('box')
const materialType = ref('phong')
const wireframe = ref(false)
const autoRotate = ref(true)

let scene, camera, renderer, currentMesh, ambientLight, directionalLight
let animationId

const geometryTypes = [
  {
    value: 'box',
    label: '立方体 (BoxGeometry)',
    description: '最基本的3D几何体，具有6个面的正方体或长方体',
    parameters: 'width, height, depth, widthSegments?, heightSegments?, depthSegments?',
    usage: '建筑物、盒子、简单的3D对象',
    code: 'const geometry = new THREE.BoxGeometry(1, 1, 1);'
  },
  {
    value: 'sphere',
    label: '球体 (SphereGeometry)',
    description: '标准的球形几何体，可调节精度',
    parameters: 'radius, widthSegments?, heightSegments?, phiStart?, phiLength?, thetaStart?, thetaLength?',
    usage: '行星、球类、头部模型',
    code: 'const geometry = new THREE.SphereGeometry(1, 32, 32);'
  },
  {
    value: 'cylinder',
    label: '圆柱体 (CylinderGeometry)',
    description: '圆柱形几何体，支持椎体形状',
    parameters: 'radiusTop, radiusBottom, height, radialSegments?, heightSegments?, openEnded?',
    usage: '柱子、管道、树干',
    code: 'const geometry = new THREE.CylinderGeometry(1, 1, 2, 32);'
  },
  {
    value: 'cone',
    label: '圆锥体 (ConeGeometry)',
    description: '圆锥形几何体，实际上是特殊的圆柱体',
    parameters: 'radius, height, radialSegments?, heightSegments?, openEnded?, thetaStart?, thetaLength?',
    usage: '帽子、塔尖、山峰',
    code: 'const geometry = new THREE.ConeGeometry(1, 2, 32);'
  },
  {
    value: 'plane',
    label: '平面 (PlaneGeometry)',
    description: '平坦的矩形几何体',
    parameters: 'width, height, widthSegments?, heightSegments?',
    usage: '地面、墙壁、屏幕',
    code: 'const geometry = new THREE.PlaneGeometry(2, 2);'
  },
  {
    value: 'torus',
    label: '环形 (TorusGeometry)',
    description: '甜甜圈形状的几何体',
    parameters: 'radius, tube, radialSegments?, tubularSegments?, arc?',
    usage: '轮胎、甜甜圈、装饰环',
    code: 'const geometry = new THREE.TorusGeometry(1, 0.3, 16, 100);'
  },
  {
    value: 'octahedron',
    label: '八面体 (OctahedronGeometry)',
    description: '具有8个三角形面的多面体',
    parameters: 'radius, detail?',
    usage: '宝石、装饰品、特殊形状',
    code: 'const geometry = new THREE.OctahedronGeometry(1);'
  },
  {
    value: 'dodecahedron',
    label: '十二面体 (DodecahedronGeometry)',
    description: '具有12个五边形面的多面体',
    parameters: 'radius, detail?',
    usage: '骰子、装饰品、特殊形状',
    code: 'const geometry = new THREE.DodecahedronGeometry(1);'
  },
  {
    value: 'icosahedron',
    label: '二十面体 (IcosahedronGeometry)',
    description: '具有20个三角形面的多面体',
    parameters: 'radius, detail?',
    usage: '病毒模型、足球、特殊形状',
    code: 'const geometry = new THREE.IcosahedronGeometry(1);'
  },
  {
    value: 'tetrahedron',
    label: '四面体 (TetrahedronGeometry)',
    description: '具有4个三角形面的多面体',
    parameters: 'radius, detail?',
    usage: '金字塔、简单多面体',
    code: 'const geometry = new THREE.TetrahedronGeometry(1);'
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
  camera.position.set(0, 0, 5)

  // 创建渲染器
  renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setSize(threeContainer.value.clientWidth, threeContainer.value.clientHeight)
  threeContainer.value.appendChild(renderer.domElement)

  // 添加光源
  setupLighting()

  // 创建初始几何体
  createGeometry()

  // 开始动画循环
  animate()
}

const setupLighting = () => {
  ambientLight = new THREE.AmbientLight(0x404040, 0.6)
  scene.add(ambientLight)

  directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(5, 5, 5)
  scene.add(directionalLight)
}

const createGeometry = () => {
  // 移除旧的几何体
  if (currentMesh) {
    scene.remove(currentMesh)
    currentMesh.geometry.dispose()
    currentMesh.material.dispose()
  }

  let geometry

  switch (selectedGeometry.value) {
    case 'box':
      geometry = new THREE.BoxGeometry(1, 1, 1)
      break
    case 'sphere':
      geometry = new THREE.SphereGeometry(1, 32, 32)
      break
    case 'cylinder':
      geometry = new THREE.CylinderGeometry(1, 1, 2, 32)
      break
    case 'cone':
      geometry = new THREE.ConeGeometry(1, 2, 32)
      break
    case 'plane':
      geometry = new THREE.PlaneGeometry(2, 2)
      break
    case 'torus':
      geometry = new THREE.TorusGeometry(1, 0.3, 16, 100)
      break
    case 'octahedron':
      geometry = new THREE.OctahedronGeometry(1)
      break
    case 'dodecahedron':
      geometry = new THREE.DodecahedronGeometry(1)
      break
    case 'icosahedron':
      geometry = new THREE.IcosahedronGeometry(1)
      break
    case 'tetrahedron':
      geometry = new THREE.TetrahedronGeometry(1)
      break
    default:
      geometry = new THREE.BoxGeometry(1, 1, 1)
  }

  const material = createMaterial()
  currentMesh = new THREE.Mesh(geometry, material)
  scene.add(currentMesh)
}

const createMaterial = () => {
  const color = 0x00aaff

  switch (materialType.value) {
    case 'basic':
      return new THREE.MeshBasicMaterial({
        color: color,
        wireframe: wireframe.value
      })
    case 'normal':
      return new THREE.MeshNormalMaterial({
        wireframe: wireframe.value
      })
    case 'phong':
      return new THREE.MeshPhongMaterial({
        color: color,
        wireframe: wireframe.value
      })
    default:
      return new THREE.MeshPhongMaterial({
        color: color,
        wireframe: wireframe.value
      })
  }
}

const animate = () => {
  animationId = requestAnimationFrame(animate)

  if (currentMesh && autoRotate.value) {
    currentMesh.rotation.x += 0.01
    currentMesh.rotation.y += 0.01
  }

  renderer.render(scene, camera)
}

const changeGeometry = () => {
  createGeometry()
}

const changeMaterial = () => {
  if (currentMesh) {
    currentMesh.material.dispose()
    currentMesh.material = createMaterial()
  }
}

const toggleWireframe = (checked) => {
  if (currentMesh) {
    currentMesh.material.wireframe = checked
  }
}

const toggleAutoRotate = () => {
  // 自动旋转状态已经在响应式变量中更新
}

const resetView = () => {
  camera.position.set(0, 0, 5)
  camera.rotation.set(0, 0, 0)
  if (currentMesh) {
    currentMesh.rotation.set(0, 0, 0)
  }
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
  if (currentMesh) {
    currentMesh.geometry.dispose()
    currentMesh.material.dispose()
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

.geometry-info {
  padding: 16px 0;
}

.geometry-info p {
  margin-bottom: 12px;
  line-height: 1.6;
}

.code-example {
  margin-top: 16px;
}

.code-block {
  background: #f8f9fa;
  padding: 12px;
  border-radius: 6px;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  line-height: 1.5;
  color: #333;
  margin-top: 8px;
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
