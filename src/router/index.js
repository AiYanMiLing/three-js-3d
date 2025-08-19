import Home from '@/views/Home.vue'
import BasicScene from '@/views/examples/BasicScene.vue'
import MaterialsAndLighting from '@/views/examples/MaterialsAndLighting.vue'
import Geometries from '@/views/examples/Geometries.vue'
import Animation from '@/views/examples/Animation.vue'
import CameraControls from '@/views/examples/CameraControls.vue'
import Textures from '@/views/examples/Textures.vue'
import PostProcessing from '@/views/examples/PostProcessing.vue'
import ModelLoading from '@/views/examples/ModelLoading.vue'
import Particles from '@/views/examples/Particles.vue'
import Physics from '@/views/examples/Physics.vue'
import Shaders from '@/views/examples/Shaders.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: '首页' }
  },
  {
    path: '/basic-scene',
    name: 'BasicScene',
    component: BasicScene,
    meta: { title: '基础场景' }
  },
  {
    path: '/materials-lighting',
    name: 'MaterialsAndLighting',
    component: MaterialsAndLighting,
    meta: { title: '材质与光照' }
  },
  {
    path: '/geometries',
    name: 'Geometries',
    component: Geometries,
    meta: { title: '几何体' }
  },
  {
    path: '/animation',
    name: 'Animation',
    component: Animation,
    meta: { title: '动画系统' }
  },
  {
    path: '/camera-controls',
    name: 'CameraControls',
    component: CameraControls,
    meta: { title: '相机控制' }
  },
  {
    path: '/textures',
    name: 'Textures',
    component: Textures,
    meta: { title: '纹理贴图' }
  },
  {
    path: '/post-processing',
    name: 'PostProcessing',
    component: PostProcessing,
    meta: { title: '后处理效果' }
  },
  {
    path: '/model-loading',
    name: 'ModelLoading',
    component: ModelLoading,
    meta: { title: '模型加载' }
  },
  {
    path: '/particles',
    name: 'Particles',
    component: Particles,
    meta: { title: '粒子系统' }
  },
  {
    path: '/physics',
    name: 'Physics',
    component: Physics,
    meta: { title: '物理引擎' }
  },
  {
    path: '/shaders',
    name: 'Shaders',
    component: Shaders,
    meta: { title: '着色器' }
  }
]

export default routes
