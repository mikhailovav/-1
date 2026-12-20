// Интерактивный просмотр 3D-модели изделия с помощью Three.js и GLTFLoader.
// Модель из GLB ориентируется по вертикали и автоматически масштабируется
// под размер области просмотра.

const activeViewers = new WeakMap();

export async function renderProductModel(container) {
  if (!container) return;

  // Если пользователь открыл другую карточку товара, освобождаем старый рендерер.
  activeViewers.get(container)?.();
  container.innerHTML = '<div class="s-model-loading">Загрузка 3D-модели…</div>';

  let renderer;
  let resizeObserver;
  let animationId;
  let modelGroup;

  try {
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
    const { GLTFLoader } = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js');

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4f1eb);

    const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 100);
    camera.position.set(0, 0.35, 4.2);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0xf4f1eb, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x77716a, 2.1));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xffffff, 1.1);
    fillLight.position.set(-4, 2, 2);
    scene.add(fillLight);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(2.2, 48),
      new THREE.MeshStandardMaterial({ color: 0xe7e1d8, roughness: 1 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.55;
    scene.add(floor);

    modelGroup = new THREE.Group();
    scene.add(modelGroup);

    const loader = new GLTFLoader();
    const gltf = await new Promise((resolve, reject) => {
      loader.load(
        './models/12storeez-coat.glb',
        resolve,
        undefined,
        reject
      );
    });

    const model = gltf.scene;
    // В исходном GLB длинная ось изделия направлена по Z, поворачиваем её вверх.
    model.rotation.x = -Math.PI / 2;
    modelGroup.add(model);

    // Центрируем и подбираем масштаб по реальным габаритам GLB.
    let bounds = new THREE.Box3().setFromObject(modelGroup);
    const center = bounds.getCenter(new THREE.Vector3());
    model.position.sub(center);
    bounds = new THREE.Box3().setFromObject(modelGroup);
    const size = bounds.getSize(new THREE.Vector3());
    const largestDimension = Math.max(size.x, size.y, size.z, 0.1);
    const scale = 2.45 / largestDimension;
    modelGroup.scale.setScalar(scale);
    modelGroup.position.y = -0.05;

    // Обновляем материалы, чтобы модель хорошо читалась при мягком освещении.
    model.traverse((part) => {
      if (part.isMesh) {
        part.castShadow = true;
        part.receiveShadow = true;
        if (part.material) {
          const materials = Array.isArray(part.material) ? part.material : [part.material];
          materials.forEach((material) => {
            material.side = THREE.DoubleSide;
            material.color.setRGB(1, 1, 1);
            material.needsUpdate = true;
          });
        }
      }
    });

    const resize = () => {
      const width = Math.max(container.clientWidth, 260);
      const height = 360;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let dragging = false;
    let previousX = 0;
    let previousY = 0;
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.addEventListener('pointerdown', (event) => {
      dragging = true;
      previousX = event.clientX;
      previousY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    });
    renderer.domElement.addEventListener('pointerup', () => { dragging = false; });
    renderer.domElement.addEventListener('pointercancel', () => { dragging = false; });
    renderer.domElement.addEventListener('pointermove', (event) => {
      if (!dragging || !modelGroup) return;
      modelGroup.rotation.y += (event.clientX - previousX) * 0.012;
      modelGroup.rotation.x += (event.clientY - previousY) * 0.006;
      previousX = event.clientX;
      previousY = event.clientY;
    });

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    const cleanup = () => {
      cancelAnimationFrame(animationId);
      resizeObserver?.disconnect();
      renderer?.dispose();
      renderer?.domElement.remove();
      scene.traverse((part) => {
        if (part.isMesh) {
          part.geometry?.dispose();
          if (Array.isArray(part.material)) part.material.forEach((material) => material.dispose());
          else part.material?.dispose();
        }
      });
    };
    activeViewers.set(container, cleanup);
  } catch (error) {
    console.error('Не удалось отобразить 3D-модель:', error);
    resizeObserver?.disconnect();
    renderer?.dispose();
    container.innerHTML = '<p class="s-model-error">Не удалось отобразить 3D-модель. Проверьте подключение к интернету и наличие файла models/12storeez-coat.glb.</p>';
  }
}
