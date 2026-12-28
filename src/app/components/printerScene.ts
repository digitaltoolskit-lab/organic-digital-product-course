import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export async function createPrinter(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const model = await new GLTFLoader().loadAsync(
    import.meta.env.BASE_URL + "ProToolsKit-Printer.glb",
  );
  const scene = new THREE.Scene();
  scene.add(model.scene);
  // The original animated cafÃ© ticket is replaced by the selectable HTML receipt.
  const ticket = scene.getObjectByName("Receipt");
  if (ticket) ticket.visible = false;
  const disposeModel = () => {
    scene.traverse((part) => {
      if (!(part instanceof THREE.Mesh)) return;
      part.geometry.dispose();
      part.material.map?.dispose();
      part.material.dispose();
    });
  };
  if (signal.aborted) {
    disposeModel();
    return;
  }
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const room = new RoomEnvironment();
  const generator = new THREE.PMREMGenerator(renderer);
  const environment = generator.fromScene(room);
  room.dispose();
  generator.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 1.2;
  const light = new THREE.DirectionalLight(0xfff9ed, 1.55);
  light.position.set(-4, 6, 4);
  scene.add(light, new THREE.HemisphereLight(0xf3f7ff, 0xe4d8c5, 1.25));

  // Pivot around the cutter. The slot stays 40% down the canvas at every angle.
  const camera = new THREE.OrthographicCamera(-1.775, 1.775, 1.704, -2.556, 0.1, 30);
  const slot = new THREE.Vector3(0, 1.89, 0.56);
  signal.addEventListener("abort", () => {
    disposeModel();
    environment.dispose();
    renderer.dispose();
  });
  let lastAngle = -1;
  return (angle: number, width: number) => {
    const pixels = Math.min(2048, Math.round(width * Math.min(2, Math.max(1.25, devicePixelRatio))));
    if (canvas.width !== pixels) renderer.setSize(pixels, Math.round(pixels * 0.95), false);
    else if (Math.abs(lastAngle - angle) < 0.001) return;
    lastAngle = angle;
    camera.position.set(0, 10 * Math.sin(angle), 10 * Math.cos(angle)).add(slot);
    camera.lookAt(slot);
    renderer.render(scene, camera);
  };
}
