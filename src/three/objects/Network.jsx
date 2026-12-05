import * as THREE from "three";

export function createNetwork() {
  const material = new THREE.MeshStandardMaterial({
    color: 0x333333,
    metalness: 0.7,
    roughness: 0.3,
  });
  const geometry = new THREE.BoxGeometry(0.09, 0.09, 0.09);
  const nodes = [];
  const group = new THREE.InstancedMesh(geometry, material, 30);
  group.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  group.frustumCulled = false;
  const transform = new THREE.Object3D();
  for (let i = 0; i < group.count; i++) {
    const angle = i * 2.39996;
    const radius = 2.3 + (i % 5) * 0.12;
    const scatter = new THREE.Vector3(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      Math.sin(i * 3.1) * 1.3,
    );
    const structured = new THREE.Vector3(
      ((i % 3) - 1) * 0.34,
      ((Math.floor(i / 3) % 3) - 1) * 0.34,
      (Math.floor(i / 9) - 1.2) * 0.34,
    );
    const deploy = new THREE.Vector3(
      Math.cos(angle) * 2.25,
      Math.sin(angle) * 0.8,
      Math.sin(angle) * 2.25,
    );
    nodes.push({ position: scatter.clone(), targets: [scatter, structured, deploy] });
    transform.position.copy(scatter);
    transform.updateMatrix();
    group.setMatrixAt(i, transform.matrix);
  }
  const update = (stage, elapsed, blend) => {
    nodes.forEach(({ position, targets }, i) => {
      transform.position.copy(position.lerp(targets[stage], blend));
      transform.rotation.set(elapsed * 0.16 + i, elapsed * 0.12, i);
      transform.updateMatrix();
      group.setMatrixAt(i, transform.matrix);
    });
    group.instanceMatrix.needsUpdate = true;
  };
  return { group, update };
}
