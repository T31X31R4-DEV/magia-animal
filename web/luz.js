import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
// Luz de brinquedo na janela: sol quente de um lado, céu azul do outro, sombra macia.
export function luzes(cena, render, sombra = 1024) {
  const p = new THREE.PMREMGenerator(render); cena.environment = p.fromScene(new RoomEnvironment(), .04).texture; cena.environmentIntensity = .34; p.dispose();
  const sol = new THREE.DirectionalLight("#fff0d2", 2.5); sol.position.set(3.2, 6, 4.2); sol.castShadow = true; sol.shadow.mapSize.set(sombra, sombra); sol.shadow.radius = 5; sol.shadow.bias = -.0006; sol.shadow.normalBias = .03;
  Object.assign(sol.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: .5, far: 16 }); cena.add(sol, new THREE.HemisphereLight("#cfeaff", "#f2d9b8", 1.35));
  return sol;
}
export function pintor(canvas, alpha) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: !!alpha, powerPreference: "high-performance", preserveDrawingBuffer: alpha === true });
  r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = .92; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  return r;
}
