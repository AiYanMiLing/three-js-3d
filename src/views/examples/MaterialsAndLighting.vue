<template>
  <div class="materials-lighting">
    <t-row :gutter="24">
      <!-- 3D场景区域 -->
      <t-col :span="8">
        <t-card title="材质与光照演示" header-bordered>
          <div ref="threeContainer" class="three-container"></div>
        </t-card>
      </t-col>

      <!-- 控制面板 -->
      <t-col :span="4">
        <t-card title="材质控制" header-bordered>
          <t-space direction="vertical" size="large">
            <div>
              <t-text tag="div" theme="primary">材质类型</t-text>
              <t-select
                v-model="selectedMaterial"
                @change="changeMaterial"
                style="width: 100%"
              >
                <t-option
                  v-for="mat in materialTypes"
                  :key="mat.value"
                  :label="mat.label"
                  :value="mat.value"
                />
              </t-select>
            </div>

            <div>
              <t-text tag="div" theme="primary">环境光强度</t-text>
              <t-slider
                v-model="ambientIntensity"
                :min="0"
                :max="2"
                :step="0.1"
                @change="updateAmbientLight"
              />
            </div>

            <div>
              <t-text tag="div" theme="primary">方向光强度</t-text>
              <t-slider
                v-model="directionalIntensity"
                :min="0"
                :max="2"
                :step="0.1"
                @change="updateDirectionalLight"
              />
            </div>

            <t-checkbox
              v-model="enableShadows"
              @change="toggleShadows"
            >
              启用阴影
            </t-checkbox>

            <t-checkbox
              v-model="wireframe"
              @change="toggleWireframe"
            >
              线框模式
            </t-checkbox>

            <t-button
              theme="primary"
              variant="outline"
              block
              @click="randomizeColors"
            >
              随机颜色
            </t-button>
          </t-space>
        </t-card>
      </t-col>
    </t-row>

    <!-- 材质类型说明 -->
    <t-card title="材质类型详解" header-bordered style="margin-top: 24px;">
      <t-table
        :columns="materialColumns"
        :data="materialData"
        row-key="type"
        :pagination="false"
      />
    </t-card>

    <!-- 光照系统说明 -->
    <t-card title="光照系统" header-bordered style="margin-top: 24px;">
      <t-collapse>
        <t-collapse-panel value="ambient" header="环境光 (AmbientLight)">
          <p>环境光是一种均匀照亮场景中所有物体的光源，没有方向性，模拟环境中的漫反射光。</p>
          <pre class="code-block"><code>const ambientLight = new THREE.AmbientLight(0x404040, 0.6);</code></pre>
        </t-collapse-panel>

        <t-collapse-panel value="directional" header="方向光 (DirectionalLight)">
          <p>方向光模拟来自无限远处的光源，如太阳光，具有平行的光线。</p>
          <pre class="code-block"><code>const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 5, 5);
directionalLight.castShadow = true;</code></pre>
        </t-collapse-panel>

        <t-collapse-panel value="point" header="点光源 (PointLight)">
          <p>点光源从一个点向四面八方发出光线，类似灯泡。</p>
          <pre class="code-block"><code>const pointLight = new THREE.PointLight(0xff6b6b, 0.8, 100);
pointLight.position.set(-5, 3, -5);</code></pre>
        </t-collapse-panel>
      </t-collapse>
    </t-card>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

const threeContainer = ref()
const selectedMaterial = ref('phong')
const ambientIntensity = ref(0.6)
const directionalIntensity = ref(0.8)
const enableShadows = ref(true)
const wireframe = ref(false)

let scene, camera, renderer
let ambientLight, directionalLight, pointLight
let cubes = []
let animationId

const materialTypes = [
  { value: 'basic', label: 'MeshBasicMaterial' },
  { value: 'lambert', label: 'MeshLambertMaterial' },
  { value: 'phong', label: 'MeshPhongMaterial' },
  { value: 'standard', label: 'MeshStandardMaterial' },
  { value: 'toon', label: 'MeshToonMaterial' }
]

const materialColumns = [
  { colKey: 'type', title: '材质类型', width: 200 },
  { colKey: 'lighting', title: '光照响应', width: 120 },
  { colKey: 'description', title: '描述' },
  { colKey: 'usage', title: '适用场景' }
]

const materialData = [
  {
    type: 'MeshBasicMaterial',
    lighting: '不响应',
    description: '最基础的材质，显示固定颜色，不受光照影响',
    usage: 'UI元素、纯色对象、背景'
  },
  {
    type: 'MeshLambertMaterial',
    lighting: '漫反射',
    description: '实现Lambert漫反射模型，表面均匀散射光线',
    usage: '哑光表面、纸张、布料'
  },
  {
    type: 'MeshPhongMaterial',
    lighting: '漫反射+镜面反射',
    description: '实现Phong光照模型，支持高光反射',
    usage: '塑料、金属、光滑表面'
  },
  {
    type: 'MeshStandardMaterial',
    lighting: 'PBR物理渲染',
    description: '基于物理的渲染，更真实的材质表现',
    usage: '真实感渲染、产品展示'
  },
  {
    type: 'MeshToonMaterial',
    lighting: '卡通风格',
    description: '卡通风格的材质，具有明显的明暗分界',
    usage: '卡通动画、NPR渲染'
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
  camera.position.set(0, 2, 8)

  // 创建渲染器
  renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setSize(threeContainer.value.clientWidth, threeContainer.value.clientHeight)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  threeContainer.value.appendChild(renderer.domElement)

  // 添加光源
  setupLighting()

  // 创建不同材质的立方体
  createMaterialCubes()

  // 创建地面
  createGround()

  // 开始动画循环
  animate()
}

const setupLighting = () => {
  // 环境光
  ambientLight = new THREE.AmbientLight(0x404040, ambientIntensity.value)
  scene.add(ambientLight)

  // 方向光
  directionalLight = new THREE.DirectionalLight(0xffffff, directionalIntensity.value)
  directionalLight.position.set(5, 5, 5)
  directionalLight.castShadow = enableShadows.value
  directionalLight.shadow.mapSize.width = 2048
  directionalLight.shadow.mapSize.height = 2048
  scene.add(directionalLight)

  // 点光源
  pointLight = new THREE.PointLight(0xff6b6b, 0.8, 100)
  pointLight.position.set(-5, 3, -5)
  scene.add(pointLight)
}

const createMaterialCubes = () => {
  const geometry = new THREE.BoxGeometry(1, 1, 1)
  const colors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff]

  materialTypes.forEach((matType, index) => {
    let material
    const color = colors[index]

    switch (matType.value) {
      case 'basic':
        material = new THREE.MeshBasicMaterial({ color })
        break
      case 'lambert':
        material = new THREE.MeshLambertMaterial({ color })
        break
      case 'phong':
        material = new THREE.MeshPhongMaterial({ color })
        break
      case 'standard':
        material = new THREE.MeshStandardMaterial({
          color,
          metalness: 0.3,
          roughness: 0.4
        })
        break
      case 'toon':
        material = new THREE.MeshToonMaterial({ color })
        break
      default:
        material = new THREE.MeshPhongMaterial({ color })
    }

    const cube = new THREE.Mesh(geometry, material)
    cube.position.x = (index - 2) * 2
    cube.position.y = 1
    cube.castShadow = true
    cube.userData = { materialType: matType.value }

    scene.add(cube)
    cubes.push(cube)
  })
}

const createGround = () => {
  const planeGeometry = new THREE.PlaneGeometry(20, 20)
  const planeMaterial = new THREE.MeshLambertMaterial({ color: 0x808080 })
  const plane = new THREE.Mesh(planeGeometry, planeMaterial)
  plane.rotation.x = -Math.PI / 2
  plane.position.y = -1
  plane.receiveShadow = true
  scene.add(plane)
}

const animate = () => {
  animationId = requestAnimationFrame(animate)

  // 旋转所有立方体
  cubes.forEach((cube, index) => {
    cube.rotation.x += 0.01 * (index + 1) * 0.5
    cube.rotation.y += 0.01 * (index + 1) * 0.5
  })

  renderer.render(scene, camera)
}

const changeMaterial = () => {
  cubes.forEach((cube) => {
    const oldMaterial = cube.material
    const color = oldMaterial.color

    let newMaterial
    switch (selectedMaterial.value) {
      case 'basic':
        newMaterial = new THREE.MeshBasicMaterial({
          color: color.getHex(),
          wireframe: wireframe.value
        })
        break
      case 'lambert':
        newMaterial = new THREE.MeshLambertMaterial({
          color: color.getHex(),
          wireframe: wireframe.value
        })
        break
      case 'phong':
        newMaterial = new THREE.MeshPhongMaterial({
          color: color.getHex(),
          wireframe: wireframe.value
        })
        break
      case 'standard':
        newMaterial = new THREE.MeshStandardMaterial({
          color: color.getHex(),
          metalness: 0.3,
          roughness: 0.4,
          wireframe: wireframe.value
        })
        break
      case 'toon':
        newMaterial = new THREE.MeshToonMaterial({
          color: color.getHex(),
          wireframe: wireframe.value
        })
        break
    }

    cube.material = newMaterial
    oldMaterial.dispose()
  })
}

const updateAmbientLight = () => {
  ambientLight.intensity = ambientIntensity.value
}

const updateDirectionalLight = () => {
  directionalLight.intensity = directionalIntensity.value
}

const toggleShadows = (checked) => {
  renderer.shadowMap.enabled = checked
  directionalLight.castShadow = checked
  cubes.forEach(cube => {
    cube.castShadow = checked
  })
}

const toggleWireframe = (checked) => {
  cubes.forEach(cube => {
    cube.material.wireframe = checked
  })
}

const randomizeColors = () => {
  cubes.forEach(cube => {
    const randomColor = Math.random() * 0xffffff
    cube.material.color.setHex(randomColor)
  })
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
  cubes.forEach(cube => {
    cube.geometry.dispose()
    cube.material.dispose()
  })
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
