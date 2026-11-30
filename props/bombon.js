import * as THREE from "../js/three.module.js";

export default function ESC01({ x, y, z }) {
    
// Cabeza (Piel)
var geometryCabeza = new THREE.SphereGeometry(0.45, 32, 32);
var materialCabeza = new THREE.MeshLambertMaterial({color:0xFFCC99, side: THREE.DoubleSide});
var meshCabeza = new THREE.Mesh(geometryCabeza, materialCabeza);
//scene.add(meshCabeza);
meshCabeza.castShadow = true;
meshCabeza.position.set(0, 0.6, 0);

// Cabello / Fleco (Naranja)
var geometryCabelloBase = new THREE.SphereGeometry(0.46, 32, 32);
var materialCabelloBase = new THREE.MeshLambertMaterial({color:0xFA8B0C, side: THREE.DoubleSide});
var meshCabelloBase = new THREE.Mesh(geometryCabelloBase, materialCabelloBase);
//scene.add(meshCabelloBase);
meshCabelloBase.position.set(0, 0.63, -0.04);

// --- OJOS ---

// Ojo Izquierdo - Fondo Blanco
var geometryOjoIzqFondo = new THREE.SphereGeometry(0.22, 32, 32);
var materialOjoIzqFondo = new THREE.MeshLambertMaterial({color:0xFFFFFF, side: THREE.DoubleSide});
var meshOjoIzqFondo = new THREE.Mesh(geometryOjoIzqFondo, materialOjoIzqFondo);
//scene.add(meshOjoIzqFondo);
meshOjoIzqFondo.position.set(-0.18, 0.6, 0.41);
meshOjoIzqFondo.rotation.set(0, -0.35, 0);
meshOjoIzqFondo.scale.set(1, 1.1, 0.03);

// Ojo Izquierdo - Iris Rosa
var geometryOjoIzqIris = new THREE.SphereGeometry(0.18, 32, 32);
var materialOjoIzqIris = new THREE.MeshLambertMaterial({color:0xE340A9, side: THREE.DoubleSide});
var meshOjoIzqIris = new THREE.Mesh(geometryOjoIzqIris, materialOjoIzqIris);
//scene.add(meshOjoIzqIris);
meshOjoIzqIris.position.set(-0.17, 0.6, 0.42);
meshOjoIzqIris.rotation.set(0, -0.35, 0);
meshOjoIzqIris.scale.set(1, 1.05, 0.03);

// Ojo Izquierdo - Pupila Negra
var geometryOjoIzqPupila = new THREE.SphereGeometry(0.14, 32, 32);
var materialOjoIzqPupila = new THREE.MeshLambertMaterial({color:0x000000, side: THREE.DoubleSide});
var meshOjoIzqPupila = new THREE.Mesh(geometryOjoIzqPupila, materialOjoIzqPupila);
//scene.add(meshOjoIzqPupila);
meshOjoIzqPupila.position.set(-0.16, 0.6, 0.43);
meshOjoIzqPupila.rotation.set(0, -0.35, 0);
meshOjoIzqPupila.scale.set(1, 1, 0.03);

// Ojo Izquierdo - Brillo Blanco
var geometryOjoIzqBrillo = new THREE.SphereGeometry(0.05, 32, 32);
var materialOjoIzqBrillo = new THREE.MeshLambertMaterial({color:0xFFFFFF, side: THREE.DoubleSide});
var meshOjoIzqBrillo = new THREE.Mesh(geometryOjoIzqBrillo, materialOjoIzqBrillo);
//scene.add(meshOjoIzqBrillo);
meshOjoIzqBrillo.position.set(-0.11, 0.66, 0.44);
meshOjoIzqBrillo.rotation.set(0, -0.35, 0);
meshOjoIzqBrillo.scale.set(1, 1, 0.03);

// Ojo Derecho - Fondo Blanco
var geometryOjoDerFondo = new THREE.SphereGeometry(0.22, 32, 32);
var materialOjoDerFondo = new THREE.MeshLambertMaterial({color:0xFFFFFF, side: THREE.DoubleSide});
var meshOjoDerFondo = new THREE.Mesh(geometryOjoDerFondo, materialOjoDerFondo);
//scene.add(meshOjoDerFondo);
meshOjoDerFondo.position.set(0.18, 0.6, 0.41);
meshOjoDerFondo.rotation.set(0, 0.35, 0);
meshOjoDerFondo.scale.set(1, 1.1, 0.03);

// Ojo Derecho - Iris Rosa
var geometryOjoDerIris = new THREE.SphereGeometry(0.18, 32, 32);
var materialOjoDerIris = new THREE.MeshLambertMaterial({color:0xE340A9, side: THREE.DoubleSide});
var meshOjoDerIris = new THREE.Mesh(geometryOjoDerIris, materialOjoDerIris);
//scene.add(meshOjoDerIris);
meshOjoDerIris.position.set(0.17, 0.6, 0.42);
meshOjoDerIris.rotation.set(0, 0.35, 0);
meshOjoDerIris.scale.set(1, 1.05, 0.03);

// Ojo Derecho - Pupila Negra
var geometryOjoDerPupila = new THREE.SphereGeometry(0.14, 32, 32);
var materialOjoDerPupila = new THREE.MeshLambertMaterial({color:0x000000, side: THREE.DoubleSide});
var meshOjoDerPupila = new THREE.Mesh(geometryOjoDerPupila, materialOjoDerPupila);
//scene.add(meshOjoDerPupila);
meshOjoDerPupila.position.set(0.16, 0.6, 0.43);
meshOjoDerPupila.rotation.set(0, 0.35, 0);
meshOjoDerPupila.scale.set(1, 1, 0.03);

// Ojo Derecho - Brillo Blanco
var geometryOjoDerBrillo = new THREE.SphereGeometry(0.05, 32, 32);
var materialOjoDerBrillo = new THREE.MeshLambertMaterial({color:0xFFFFFF, side: THREE.DoubleSide});
var meshOjoDerBrillo = new THREE.Mesh(geometryOjoDerBrillo, materialOjoDerBrillo);
//scene.add(meshOjoDerBrillo);
meshOjoDerBrillo.position.set(0.11, 0.66, 0.44);
meshOjoDerBrillo.rotation.set(0, 0.35, 0);
meshOjoDerBrillo.scale.set(1, 1, 0.03);

// --- ROPA Y CUERPO ---

// Vestido (Rosa)
var geometryVestido = new THREE.CylinderGeometry(0.08, 0.16, 0.32, 32);
var materialVestido = new THREE.MeshLambertMaterial({color:0xE340A9, side: THREE.DoubleSide});
var meshVestido = new THREE.Mesh(geometryVestido, materialVestido);
//scene.add(meshVestido);
meshVestido.position.set(0, 0.18, 0);

// Cinturón (Negro)
var geometryCinturon = new THREE.CylinderGeometry(0.11, 0.13, 0.08, 32);
var materialCinturon = new THREE.MeshLambertMaterial({color:0x000000, side: THREE.DoubleSide});
var meshCinturon = new THREE.Mesh(geometryCinturon, materialCinturon);
//scene.add(meshCinturon);
meshCinturon.position.set(0, 0.16, 0);

// Línea Negra del Vestido
var geometryLineaVestido = new THREE.CylinderGeometry(0.161, 0.161, 0.015, 32);
var materialLineaVestido = new THREE.MeshLambertMaterial({color:0x000000, side: THREE.DoubleSide});
var meshLineaVestido = new THREE.Mesh(geometryLineaVestido, materialLineaVestido);
//scene.add(meshLineaVestido);
meshLineaVestido.position.set(0, 0.02, 0);

// Cabello Trasero (Naranja)
var geometryCabelloTrasero = new THREE.BoxGeometry(0.4, 0.6, 0.15);
var materialCabelloTrasero = new THREE.MeshLambertMaterial({color:0xFA8B0C, side: THREE.DoubleSide});
var meshCabelloTrasero = new THREE.Mesh(geometryCabelloTrasero, materialCabelloTrasero);
//scene.add(meshCabelloTrasero);
meshCabelloTrasero.position.set(0, 0.35, -0.2);

// Brazo Izquierdo (Piel)
var geometryBrazoIzq = new THREE.CylinderGeometry(0.025, 0.025, 0.2, 16);
var materialBrazoIzq = new THREE.MeshLambertMaterial({color:0xFFCC99, side: THREE.DoubleSide});
var meshBrazoIzq = new THREE.Mesh(geometryBrazoIzq, materialBrazoIzq);
//scene.add(meshBrazoIzq);
meshBrazoIzq.position.set(-0.14, 0.15, 0);

// Brazo Derecho (Piel)
var geometryBrazoDer = new THREE.CylinderGeometry(0.025, 0.025, 0.2, 16);
var materialBrazoDer = new THREE.MeshLambertMaterial({color:0xFFCC99, side: THREE.DoubleSide});
var meshBrazoDer = new THREE.Mesh(geometryBrazoDer, materialBrazoDer);
//scene.add(meshBrazoDer);
meshBrazoDer.position.set(0.14, 0.15, 0);

// Pierna Izquierda (Blanca)
var geometryPiernaIzq = new THREE.CylinderGeometry(0.035, 0.035, 0.16, 16);
var materialPiernaIzq = new THREE.MeshLambertMaterial({color:0xFFFFFF, side: THREE.DoubleSide});
var meshPiernaIzq = new THREE.Mesh(geometryPiernaIzq, materialPiernaIzq);
//scene.add(meshPiernaIzq);
meshPiernaIzq.position.set(-0.06, -0.06, 0);

// Pierna Derecha (Blanca)
var geometryPiernaDer = new THREE.CylinderGeometry(0.035, 0.035, 0.16, 16);
var materialPiernaDer = new THREE.MeshLambertMaterial({color:0xFFFFFF, side: THREE.DoubleSide});
var meshPiernaDer = new THREE.Mesh(geometryPiernaDer, materialPiernaDer);
//scene.add(meshPiernaDer);
meshPiernaDer.position.set(0.06, -0.06, 0);

// Zapato Izquierdo (Negro)
var geometryZapatoIzq = new THREE.BoxGeometry(0.075, 0.06, 0.1);
var materialZapatoIzq = new THREE.MeshLambertMaterial({color:0x000000, side: THREE.DoubleSide});
var meshZapatoIzq = new THREE.Mesh(geometryZapatoIzq, materialZapatoIzq);
//scene.add(meshZapatoIzq);
meshZapatoIzq.position.set(-0.06, -0.16, 0.015);

// Zapato Derecho (Negro)
var geometryZapatoDer = new THREE.BoxGeometry(0.075, 0.06, 0.1);
var materialZapatoDer = new THREE.MeshLambertMaterial({color:0x000000, side: THREE.DoubleSide});
var meshZapatoDer = new THREE.Mesh(geometryZapatoDer, materialZapatoDer);
//scene.add(meshZapatoDer);
meshZapatoDer.position.set(0.06, -0.16, 0.015);

// --- MOÑO SUPERIOR ---

// Lazo Izquierdo del Moño (Rojo)
var geometryLazoIzq = new THREE.SphereGeometry(1, 32, 32);
var materialLazoIzq = new THREE.MeshLambertMaterial({color:0xFF0000, shininess:100, specular:0xFA8B0C});
var meshLazoIzq = new THREE.Mesh(geometryLazoIzq, materialLazoIzq);
meshLazoIzq.position.set(-0.15, 1.15, 0);
meshLazoIzq.rotation.set(0, 0, 0.5);
meshLazoIzq.scale.set(0.15, 0.25, 0.05);
meshLazoIzq.castShadow = true;
//scene.add(meshLazoIzq);

// Lazo Derecho del Moño (Rojo)
var geometryLazoDer = new THREE.SphereGeometry(1, 32, 32);
var materialLazoDer = new THREE.MeshLambertMaterial({color:0xFF0000, shininess:100, specular:0xFA8B0C});
var meshLazoDer = new THREE.Mesh(geometryLazoDer, materialLazoDer);
meshLazoDer.position.set(0.15, 1.15, 0);
meshLazoDer.rotation.set(0, 0, -0.5);
meshLazoDer.scale.set(0.15, 0.25, 0.05);
meshLazoDer.castShadow = true;
//scene.add(meshLazoDer);

// Centro del Moño (Rojo)
var geometryCentroMono = new THREE.SphereGeometry(1, 32, 32);
var materialCentroMono = new THREE.MeshLambertMaterial({color:0xFF0000, shininess:100, specular:0xFA8B0C});
var meshCentroMono = new THREE.Mesh(geometryCentroMono, materialCentroMono);
meshCentroMono.position.set(0, 1.05, 0.05);
meshCentroMono.rotation.set(0, 0, 0);
meshCentroMono.scale.set(0.08, 0.08, 0.08);
meshCentroMono.castShadow = true;
//scene.add(meshCentroMono);

const ESC01 = new THREE.Group();
ESC01.add(meshCabeza,meshCabelloBase,meshOjoIzqFondo,meshOjoIzqIris,meshOjoIzqPupila,meshOjoIzqBrillo,meshOjoDerFondo,meshOjoDerIris,meshOjoDerPupila,meshOjoDerBrillo,meshVestido,meshCinturon,meshLineaVestido,meshCabelloTrasero,meshBrazoIzq,meshBrazoDer,meshPiernaIzq,meshPiernaDer,meshZapatoIzq,meshZapatoDer,meshLazoIzq,meshLazoDer,meshCentroMono);
ESC01.position.set (x,y,z);
return ESC01;
}