import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { View } from "./OfficeViewer";

export type SceneControls = ReturnType<typeof setup>;

export async function createScene(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const response = await fetch("/axsuite/Studio-04.glb", { signal });
  if (!response.ok) throw new Error("Model unavailable");
  const model = await new GLTFLoader().parseAsync(await response.arrayBuffer(), "");
  signal.throwIfAborted();
  return setup(canvas, model.scene);
}

function setup(canvas: HTMLCanvasElement, model: THREE.Group) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0xf5f5f6);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const light = new THREE.DirectionalLight(0xfff6e8, 2.05);
  light.position.set(-2, 20, 4);
  light.target.position.set(8, 0, -5);
  light.castShadow = true;
  Object.assign(light.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 50 });
  light.shadow.camera.updateProjectionMatrix();
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.normalBias = .012;
  model.traverse(node => {
    if (node instanceof THREE.Mesh) {
      node.castShadow = node.receiveShadow = !node.material.transparent;
    }
  });
  scene.add(model, light, light.target, new THREE.HemisphereLight(0xf9fbff, 0xe6e2dc, 2.1));
  const camera = new THREE.OrthographicCamera(-11, 11, 8, -8, .1, 100);
  const controls = new OrbitControls(camera, canvas);
  controls.minZoom = .65;
  controls.maxZoom = 5;
  controls.maxPolarAngle = Math.PI / 2 - .04;
  // Draw only on interaction, layer changes or resize.
  let frame = 0;
  const render = () => {
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      renderer.render(scene, camera);
    });
  };
  controls.addEventListener("change", render);
  let current: View = "studio";
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const half = Math.max(current === "plan" ? 5.6 : 7.6, (current === "plan" ? 8.75 : 10.55) * h / w);
    camera.top = half;
    camera.bottom = -half;
    camera.left = -half * w / h;
    camera.right = -camera.left;
    camera.updateProjectionMatrix();
    render();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  function reset() {
    const plan = current === "plan";
    controls.enableRotate = !plan;
    controls.mouseButtons.LEFT = plan ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
    controls.touches.ONE = plan ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE;
    controls.target.set(8, 1.28, -5);
    if (plan) camera.position.set(8, 32, -4.999);
    else camera.position.set(18, 20, 18);
    camera.zoom = 1;
    controls.update();
    resize();
  }
  reset();
  return {
    reset,
    switchView(view: View) {
      const reframe = (view === "plan") !== (current === "plan");
      current = view;
      model.children.forEach(node => {
        if (node.name.startsWith("Furniture")) node.visible = view !== "shell";
        if (node.name.startsWith("HVAC")) node.visible = view === "systems";
      });
      if (reframe) reset();
      else render();
    },
    rotate(direction: number) {
      camera.position.sub(controls.target).applyAxisAngle(camera.up, direction * Math.PI / 8).add(controls.target);
      controls.update();
    },
    zoom(ratio: number) {
      camera.zoom = THREE.MathUtils.clamp(camera.zoom * ratio, controls.minZoom, controls.maxZoom);
      camera.updateProjectionMatrix();
      render();
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      controls.dispose();
      model.traverse(node => {
        if (node instanceof THREE.Mesh) {
          node.geometry.dispose();
          node.material.dispose();
        }
      });
      light.shadow.dispose();
      renderer.dispose();
    },
  };
}
