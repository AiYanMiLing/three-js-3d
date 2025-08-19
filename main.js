import * as THREE from 'three';

// 基础场景设置
class ThreeJSScene {
    constructor() {
        // 场景、相机、渲染器
        this.scene = null;
        this.camera = null;
        this.renderer = null;

        // 3D对象
        this.cube = null;
        this.sphere = null;
        this.torus = null;

        // 动画控制
        this.rotationSpeed = 0.01;

        this.init();
        this.setupEventListeners();
        this.animate();
    }

    init() {
        // 创建场景
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x222222);

        // 创建相机
        this.camera = new THREE.PerspectiveCamera(
            75, // 视野角度
            window.innerWidth / window.innerHeight, // 宽高比
            0.1, // 近平面
            1000 // 远平面
        );
        this.camera.position.z = 5;

        // 创建渲染器
        const canvas = document.getElementById('three-canvas');
        this.renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth * 0.8, window.innerHeight * 0.8);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // 添加光源
        this.setupLighting();

        // 创建3D对象
        this.createObjects();

        // 处理窗口大小变化
        window.addEventListener('resize', () => this.onWindowResize());
    }

    setupLighting() {
        // 环境光
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);

        // 方向光
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);

        // 点光源
        const pointLight = new THREE.PointLight(0xff6b6b, 0.8, 100);
        pointLight.position.set(-5, 3, -5);
        this.scene.add(pointLight);
    }

    createObjects() {
        // 创建立方体
        const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
        const cubeMaterial = new THREE.MeshPhongMaterial({ color: 0x00ff00 });
        this.cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
        this.cube.position.x = -2;
        this.cube.castShadow = true;
        this.scene.add(this.cube);

        // 创建球体
        const sphereGeometry = new THREE.SphereGeometry(0.7, 32, 32);
        const sphereMaterial = new THREE.MeshPhongMaterial({ color: 0x0077ff });
        this.sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        this.sphere.position.x = 0;
        this.sphere.castShadow = true;
        this.scene.add(this.sphere);

        // 创建环形几何体
        const torusGeometry = new THREE.TorusGeometry(0.7, 0.3, 16, 100);
        const torusMaterial = new THREE.MeshPhongMaterial({ color: 0xff7700 });
        this.torus = new THREE.Mesh(torusGeometry, torusMaterial);
        this.torus.position.x = 2;
        this.torus.castShadow = true;
        this.scene.add(this.torus);

        // 创建地面
        const planeGeometry = new THREE.PlaneGeometry(10, 10);
        const planeMaterial = new THREE.MeshPhongMaterial({ color: 0x808080 });
        const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        plane.rotation.x = -Math.PI / 2;
        plane.position.y = -2;
        plane.receiveShadow = true;
        this.scene.add(plane);
    }

    setupEventListeners() {
        // 旋转速度控制
        const rotationSlider = document.getElementById('rotation-speed');
        rotationSlider.addEventListener('input', (e) => {
            this.rotationSpeed = parseFloat(e.target.value);
        });

        // 线框模式切换
        const wireframeCheckbox = document.getElementById('wireframe');
        wireframeCheckbox.addEventListener('change', (e) => {
            const wireframe = e.target.checked;
            this.cube.material.wireframe = wireframe;
            this.sphere.material.wireframe = wireframe;
            this.torus.material.wireframe = wireframe;
        });

        // 重置相机
        const resetButton = document.getElementById('reset-camera');
        resetButton.addEventListener('click', () => {
            this.camera.position.set(0, 0, 5);
            this.camera.rotation.set(0, 0, 0);
        });
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth * 0.8, window.innerHeight * 0.8);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // 旋转动画
        if (this.cube) {
            this.cube.rotation.x += this.rotationSpeed;
            this.cube.rotation.y += this.rotationSpeed;
        }

        if (this.sphere) {
            this.sphere.rotation.x += this.rotationSpeed * 0.8;
            this.sphere.rotation.y += this.rotationSpeed * 0.8;
        }

        if (this.torus) {
            this.torus.rotation.x += this.rotationSpeed * 1.2;
            this.torus.rotation.y += this.rotationSpeed * 1.2;
        }

        // 渲染场景
        this.renderer.render(this.scene, this.camera);
    }
}

// 初始化场景
new ThreeJSScene();
