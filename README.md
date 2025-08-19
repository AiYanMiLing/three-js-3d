# Three.js 3D 图形学习平台 - Vue3版本

一个基于 Vue3 + TDesign + Three.js 构建的交互式3D图形学习平台，提供完整的学习路径和实时代码演示。

## 🚀 快速开始

### 安装依赖

```bash
# 使用 npm
npm install

# 或使用 pnpm (推荐)
pnpm install
```

### 开发模式

```bash
npm run dev
# 或
pnpm run dev
```

项目将在 `http://localhost:3000` 启动，并自动打开浏览器

### 构建项目

```bash
npm run build
# 或
pnpm run build
```

## 📁 项目结构

```
three-js-3d/
├── index.html              # HTML入口文件
├── vite.config.js          # Vite配置
├── package.json            # 项目依赖配置
├── src/                    # 源代码目录
│   ├── main.js            # Vue应用入口
│   ├── App.vue            # 主应用组件
│   ├── router/            # 路由配置
│   │   └── index.js       # 路由定义
│   ├── components/        # 通用组件
│   │   └── SideNav.vue    # 侧边栏导航
│   └── views/             # 页面组件
│       ├── Home.vue       # 首页
│       └── examples/      # 学习案例页面
│           ├── BasicScene.vue          # 基础场景
│           ├── Geometries.vue          # 几何体
│           ├── MaterialsAndLighting.vue # 材质与光照
│           ├── Animation.vue           # 动画系统
│           ├── CameraControls.vue      # 相机控制
│           ├── Textures.vue            # 纹理贴图
│           ├── PostProcessing.vue      # 后处理效果
│           ├── ModelLoading.vue        # 模型加载
│           ├── Particles.vue           # 粒子系统
│           ├── Physics.vue             # 物理引擎
│           └── Shaders.vue             # 自定义着色器
├── examples/               # 原始示例（保留）
└── README.md              # 本文件
```

## 🎯 学习路径

### 第一阶段：基础概念 (1-2周)

#### 1. Three.js 核心概念
- **场景 (Scene)**: 3D世界的容器
- **相机 (Camera)**: 观察者的视角
- **渲染器 (Renderer)**: 将3D场景渲染到2D屏幕
- **几何体 (Geometry)**: 3D对象的形状
- **材质 (Material)**: 3D对象的外观
- **网格 (Mesh)**: 几何体 + 材质的组合

#### 2. 基础场景设置
```javascript
// 1. 创建场景
const scene = new THREE.Scene();

// 2. 创建相机
const camera = new THREE.PerspectiveCamera(
    75,                                   // 视野角度
    window.innerWidth / window.innerHeight, // 宽高比
    0.1,                                  // 近平面
    1000                                  // 远平面
);

// 3. 创建渲染器
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 4. 创建对象
const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// 5. 渲染循环
function animate() {
    requestAnimationFrame(animate);
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    renderer.render(scene, camera);
}
animate();
```

#### 3. 学习要点
- [ ] 理解Three.js的基本工作流程
- [ ] 掌握场景、相机、渲染器的关系
- [ ] 学会创建简单的3D对象
- [ ] 理解坐标系统（右手坐标系）
- [ ] 掌握基本的动画循环

### 第二阶段：几何体与材质 (2-3周)

#### 1. 内置几何体
- **BoxGeometry**: 立方体
- **SphereGeometry**: 球体
- **CylinderGeometry**: 圆柱体
- **ConeGeometry**: 圆锥体
- **PlaneGeometry**: 平面
- **TorusGeometry**: 环形几何体
- **各种多面体**: 八面体、十二面体、二十面体等

#### 2. 材质类型
- **MeshBasicMaterial**: 基础材质，不受光照影响
- **MeshLambertMaterial**: Lambert材质，漫反射
- **MeshPhongMaterial**: Phong材质，支持镜面反射
- **MeshStandardMaterial**: 标准材质，基于物理渲染(PBR)
- **MeshToonMaterial**: 卡通材质
- **MeshNormalMaterial**: 法向量材质

#### 3. 学习要点
- [ ] 熟悉各种几何体的参数配置
- [ ] 理解不同材质的特性和应用场景
- [ ] 学会材质属性的调整（颜色、透明度、线框等）
- [ ] 掌握纹理贴图的基本使用

### 第三阶段：光照系统 (2-3周)

#### 1. 光源类型
- **AmbientLight**: 环境光，均匀照亮所有对象
- **DirectionalLight**: 方向光，类似太阳光
- **PointLight**: 点光源，从一点向四周发散
- **SpotLight**: 聚光灯，锥形光束
- **HemisphereLight**: 半球光，模拟天空和地面的反射

#### 2. 阴影系统
```javascript
// 启用阴影
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// 光源投射阴影
directionalLight.castShadow = true;

// 对象投射阴影
cube.castShadow = true;

// 对象接收阴影
plane.receiveShadow = true;
```

#### 3. 学习要点
- [ ] 理解不同光源的特性和应用
- [ ] 掌握光照对材质的影响
- [ ] 学会设置阴影系统
- [ ] 优化光照性能

### 第四阶段：相机控制与交互 (2周)

#### 1. 相机类型
- **PerspectiveCamera**: 透视相机，模拟人眼视觉
- **OrthographicCamera**: 正交相机，无透视效果

#### 2. 相机控制
- **OrbitControls**: 轨道控制器，围绕目标旋转
- **FlyControls**: 飞行控制器
- **FirstPersonControls**: 第一人称控制器

#### 3. 学习要点
- [ ] 理解透视相机和正交相机的区别
- [ ] 掌握相机参数的调整
- [ ] 学会使用控制器
- [ ] 实现自定义相机动画

### 第五阶段：动画系统 (2-3周)

#### 1. 基础动画
```javascript
// 手动动画
function animate() {
    requestAnimationFrame(animate);
    cube.rotation.x += 0.01;
    renderer.render(scene, camera);
}

// 使用Clock计算时间差
const clock = new THREE.Clock();
function animate() {
    const deltaTime = clock.getDelta();
    cube.rotation.x += deltaTime;
    renderer.render(scene, camera);
}
```

#### 2. Tween动画
- 使用Tween.js库实现平滑动画
- 缓动函数的应用

#### 3. 关键帧动画
- AnimationMixer的使用
- 从建模软件导入动画

#### 4. 学习要点
- [ ] 掌握基础的动画循环
- [ ] 理解时间和帧率的概念
- [ ] 学会使用动画库
- [ ] 实现复杂的动画序列

### 第六阶段：纹理与材质进阶 (2-3周)

#### 1. 纹理贴图
```javascript
const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load('path/to/texture.jpg');
const material = new THREE.MeshStandardMaterial({ map: texture });
```

#### 2. 高级纹理
- **法线贴图 (Normal Map)**: 增加表面细节
- **高度贴图 (Height Map)**: 创建位移效果
- **金属度贴图 (Metalness Map)**: 控制金属反射
- **粗糙度贴图 (Roughness Map)**: 控制表面粗糙度
- **环境贴图 (Environment Map)**: 反射环境

#### 3. 学习要点
- [ ] 掌握纹理加载和应用
- [ ] 理解PBR材质工作流
- [ ] 学会创建逼真的材质效果
- [ ] 优化纹理性能

### 第七阶段：几何体操作与自定义 (2-3周)

#### 1. 几何体操作
- 合并几何体 (BufferGeometryUtils.mergeBufferGeometries)
- 几何体变换 (平移、旋转、缩放)
- 几何体修改器

#### 2. 自定义几何体
```javascript
const geometry = new THREE.BufferGeometry();
const vertices = new Float32Array([
    -1.0, -1.0,  1.0,
     1.0, -1.0,  1.0,
     1.0,  1.0,  1.0,
]);
geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
```

#### 3. 学习要点
- [ ] 掌握几何体的基本操作
- [ ] 学会创建自定义几何体
- [ ] 理解顶点、面、UV坐标的概念
- [ ] 优化几何体性能

### 第八阶段：后处理效果 (2-3周)

#### 1. 后处理通道
- EffectComposer的使用
- RenderPass基础渲染通道
- 各种效果通道

#### 2. 常用后处理效果
- **BloomPass**: 辉光效果
- **FilmPass**: 胶片效果
- **HalftonePass**: 半调效果
- **OutlinePass**: 描边效果
- **SMAAPass**: 抗锯齿

#### 3. 学习要点
- [ ] 理解后处理的概念和工作流程
- [ ] 掌握常用后处理效果
- [ ] 学会组合多个效果
- [ ] 优化后处理性能

### 第九阶段：3D模型加载 (2-3周)

#### 1. 模型格式
- **GLTF/GLB**: 推荐格式，支持动画、材质、纹理
- **OBJ**: 常用的几何体格式
- **FBX**: Autodesk格式，支持动画
- **STL**: 3D打印常用格式

#### 2. 加载器使用
```javascript
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
loader.load('model.gltf', (gltf) => {
    scene.add(gltf.scene);
});
```

#### 3. 学习要点
- [ ] 掌握不同格式的特点和用途
- [ ] 学会使用各种加载器
- [ ] 处理模型的材质和纹理
- [ ] 优化模型性能

### 第十阶段：性能优化 (2-3周)

#### 1. 渲染优化
- 减少绘制调用 (Draw Calls)
- 使用LOD (Level of Detail)
- 视锥体剔除 (Frustum Culling)
- 遮挡剔除 (Occlusion Culling)

#### 2. 几何体优化
- 减少顶点数量
- 使用实例化渲染 (InstancedMesh)
- 几何体合并

#### 3. 纹理优化
- 压缩纹理格式
- Mipmap的使用
- 纹理图集 (Texture Atlas)

#### 4. 学习要点
- [ ] 理解性能瓶颈的识别方法
- [ ] 掌握各种优化技术
- [ ] 学会使用性能分析工具
- [ ] 在质量和性能间找到平衡

### 第十一阶段：高级技术 (3-4周)

#### 1. 着色器编程
- 顶点着色器 (Vertex Shader)
- 片段着色器 (Fragment Shader)
- ShaderMaterial的使用

#### 2. 物理引擎集成
- Cannon.js物理引擎
- 刚体物理模拟
- 碰撞检测

#### 3. 高级光照
- 全局光照 (Global Illumination)
- 体积光 (Volumetric Lighting)
- IBL (Image-Based Lighting)

#### 4. 学习要点
- [ ] 掌握GLSL着色器语言基础
- [ ] 学会创建自定义着色器效果
- [ ] 理解物理模拟的基本概念
- [ ] 实现高级光照效果

## 📚 学习资源

### 官方文档
- [Three.js 官方文档](https://threejs.org/docs/)
- [Three.js 示例](https://threejs.org/examples/)

### 在线教程
- [Three.js Journey](https://threejs-journey.com/) - 最全面的Three.js课程
- [Three.js Fundamentals](https://threejsfundamentals.org/) - 基础教程
- [Discover Three.js](https://discoverthreejs.com/) - 免费教程书籍

### 书籍推荐
- "Learning Three.js" by Jos Dirksen
- "Three.js Cookbook" by Jos Dirksen
- "WebGL Programming Guide" by Kouichi Matsuda

### 社区资源
- [Three.js Discord](https://discord.gg/HF4UdyF)
- [Three.js 论坛](https://discourse.threejs.org/)
- [Stack Overflow Three.js 标签](https://stackoverflow.com/questions/tagged/three.js)

## 🛠️ 实践项目建议

### 初级项目
1. **3D 产品展示器** - 创建一个可旋转查看的3D产品模型
2. **简单游戏** - 如3D贪吃蛇或俄罗斯方块
3. **数据可视化** - 将2D图表转换为3D形式

### 中级项目
1. **室内场景漫游** - 创建可交互的3D房间
2. **粒子系统** - 实现火焰、雨滴、雪花等效果
3. **3D Web体验** - 结合UI设计的沉浸式网页

### 高级项目
1. **WebXR应用** - VR/AR体验
2. **实时多人3D应用** - 结合WebSocket的协作工具
3. **3D引擎封装** - 基于Three.js创建自己的3D引擎

## 📊 学习进度跟踪

使用这个清单来跟踪你的学习进度：

- [ ] 第一阶段：基础概念 (1-2周)
- [ ] 第二阶段：几何体与材质 (2-3周)
- [ ] 第三阶段：光照系统 (2-3周)
- [ ] 第四阶段：相机控制与交互 (2周)
- [ ] 第五阶段：动画系统 (2-3周)
- [ ] 第六阶段：纹理与材质进阶 (2-3周)
- [ ] 第七阶段：几何体操作与自定义 (2-3周)
- [ ] 第八阶段：后处理效果 (2-3周)
- [ ] 第九阶段：3D模型加载 (2-3周)
- [ ] 第十阶段：性能优化 (2-3周)
- [ ] 第十一阶段：高级技术 (3-4周)

## 🔧 开发建议

### 开发环境配置
1. 使用现代代码编辑器（VS Code推荐）
2. 安装Three.js相关的代码片段扩展
3. 使用浏览器开发者工具进行调试
4. 配置ESLint和Prettier保持代码规范

### 学习方法建议
1. **理论与实践结合**：每学一个概念都要动手实现
2. **循序渐进**：不要跳跃式学习，扎实掌握每个阶段
3. **多看示例**：Three.js官方有丰富的示例代码
4. **加入社区**：遇到问题及时寻求帮助
5. **记录笔记**：建立自己的知识库
6. **制作项目**：用学到的知识做实际项目

### 常见问题解决
1. **性能问题**：检查是否有不必要的重复渲染
2. **模型显示问题**：检查相机位置和模型尺寸
3. **光照问题**：确保使用了正确的材质类型
4. **加载问题**：检查文件路径和跨域设置

## 🎉 项目特色

- ✨ **Vue3 + TDesign**: 现代化的组件式开发体验
- 🎮 **交互式侧边栏**: 清晰的导航结构，快速访问各个学习模块
- 📱 **响应式布局**: 完美支持桌面和移动设备
- 🔧 **完整开发环境**: Vite + Vue3 的快速开发体验
- 📖 **详细学习指南**: 每个模块都有详细的代码示例和理论说明
- 🎯 **分阶段学习**: 从基础到高级的完整学习路径
- 💡 **实时代码演示**: 所有效果都可以实时预览和交互
- 📊 **学习进度跟踪**: 自动记录学习进度，激励持续学习

## 🏗️ 技术栈

- **前端框架**: Vue 3 (Composition API)
- **UI组件库**: TDesign Vue Next
- **3D图形库**: Three.js
- **构建工具**: Vite
- **路由管理**: Vue Router 4
- **开发语言**: JavaScript (ES6+)

## 🎯 新功能特色

### 🧭 智能侧边栏导航
- 分类清晰的学习模块
- 实时显示学习进度
- 自动记录访问过的章节
- 支持快速搜索定位

### 🎨 现代化界面设计
- 基于 TDesign 的专业UI组件
- 渐变背景和毛玻璃效果
- 流畅的动画过渡
- 暗色主题的侧边栏

### 📊 学习进度管理
- 自动跟踪学习进度
- 本地存储学习记录
- 可视化进度展示
- 激励完成所有模块

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个学习项目！

---

**开始你的Three.js学习之旅吧！** 🚀

记住：3D图形学习是一个渐进的过程，不要急于求成。每一个阶段都有其重要性，扎实的基础会让你在后续的学习中更加游刃有余。

祝你学习愉快！🎉
