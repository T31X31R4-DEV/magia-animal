// Só para montar o álbum: fotografa cada bicho com fundo transparente.
import * as THREE from "three"; import { cria } from "./corpo.js"; import { luzes, pintor } from "./luz.js";
const c = document.createElement("canvas"), T = 384, r = pintor(c, true); r.setSize(T, T, false); const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, .1, 50); luzes(cena, r); let atual;
window.foto = async (nome, giro = -.62, cr = null, modo = "calmo") => {
  atual?.solta(); atual = await cria(nome, cr); atual.t = 1; atual.faz(modo); atual.anima(.001); if (modo !== "calmo") for (let i = 0; i < 40; i++) atual.anima(.02);
  const p = new THREE.Group(); p.add(atual.grupo); p.rotation.y = atual.r.giro ?? giro; cena.add(p); p.updateWorldMatrix(true, true);
  const cx = new THREE.Box3(); atual.grupo.traverse((o) => { if (o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh) cx.expandByObject(o); }); cx.union(atual.caixa.clone().applyMatrix4(p.matrixWorld));
  const m = cx.getCenter(new THREE.Vector3()), t = cx.getSize(new THREE.Vector3()), d = Math.max(t.y, Math.hypot(t.x, 0) * .96) * .5 / Math.tan(12 * Math.PI / 180) + 1.05;
  cam.position.set(m.x, m.y + d * .16, m.z + d); cam.lookAt(m); r.render(cena, cam); const u = c.toDataURL("image/webp", .86); p.removeFromParent(); return u;
};
window.pronto = true;
