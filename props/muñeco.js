import * as THREE from "../js/three.module.js";

export default function ESC00034({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶
// Base inferior
var geometryBaseNie = new THREE.SphereGeometry(4.2, 32, 32);
var materialBaseNie = new THREE.MeshLambertMaterial({ color: 0xF5F7FA });
var baseNie = new THREE.Mesh(geometryBaseNie, materialBaseNie);
baseNie.position.set(0, -3.5, 0);
baseNie.scale.set(1.05, 0.95, 1.05);

// Torso medio
var geometryTorsoNie = new THREE.SphereGeometry(3.1, 32, 32);
var materialTorsoNie = new THREE.MeshLambertMaterial({ color: 0xF5F7FA });
var torsoNie = new THREE.Mesh(geometryTorsoNie, materialTorsoNie);
torsoNie.position.set(0, 2.2, 0);
torsoNie.scale.set(1.02, 0.96, 1.02);

// Cabeza
var geometryCabezaNie = new THREE.SphereGeometry(2.2, 32, 32);
var materialCabezaNie = new THREE.MeshLambertMaterial({ color: 0xF5F7FA });
var cabezaNie = new THREE.Mesh(geometryCabezaNie, materialCabezaNie);
cabezaNie.position.set(0, 6.4, 0);
cabezaNie.scale.set(1, 0.98, 1);

// Ojo izquierdo
var geometryOjoNie1 = new THREE.SphereGeometry(0.28, 16, 16);
var materialOjoNie1 = new THREE.MeshLambertMaterial({ color: 0x1A1A1A });
var ojoNie1 = new THREE.Mesh(geometryOjoNie1, materialOjoNie1);
ojoNie1.position.set(-0.75, 6.95, 2.02);

// Ojo derecho
var geometryOjoNie2 = new THREE.SphereGeometry(0.28, 16, 16);
var materialOjoNie2 = new THREE.MeshLambertMaterial({ color: 0x1A1A1A });
var ojoNie2 = new THREE.Mesh(geometryOjoNie2, materialOjoNie2);
ojoNie2.position.set(0.75, 6.95, 2.02);

// Nariz de zanahoria
var geometryNarizNie = new THREE.ConeGeometry(0.35, 1.8, 20);
var materialNarizNie = new THREE.MeshLambertMaterial({ color: 0xF57C00 });
var narizNie = new THREE.Mesh(geometryNarizNie, materialNarizNie);
narizNie.position.set(0, 6.35, 2.95);
narizNie.rotation.x = Math.PI / 2;

// Sonrisa (5 bolitas de carbón)
var geometryBocaNie1 = new THREE.SphereGeometry(0.14, 12, 12);
var materialBocaNie1 = new THREE.MeshLambertMaterial({ color: 0x1A1A1A });
var bocaNie1 = new THREE.Mesh(geometryBocaNie1, materialBocaNie1);
bocaNie1.position.set(-0.8, 5.75, 1.95);

var geometryBocaNie2 = new THREE.SphereGeometry(0.14, 12, 12);
var materialBocaNie2 = new THREE.MeshLambertMaterial({ color: 0x1A1A1A });
var bocaNie2 = new THREE.Mesh(geometryBocaNie2, materialBocaNie2);
bocaNie2.position.set(-0.42, 5.48, 2.08);

var geometryBocaNie3 = new THREE.SphereGeometry(0.14, 12, 12);
var materialBocaNie3 = new THREE.MeshLambertMaterial({ color: 0x1A1A1A });
var bocaNie3 = new THREE.Mesh(geometryBocaNie3, materialBocaNie3);
bocaNie3.position.set(0, 5.4, 2.12);

var geometryBocaNie4 = new THREE.SphereGeometry(0.14, 12, 12);
var materialBocaNie4 = new THREE.MeshLambertMaterial({ color: 0x1A1A1A });
var bocaNie4 = new THREE.Mesh(geometryBocaNie4, materialBocaNie4);
bocaNie4.position.set(0.42, 5.48, 2.08);

var geometryBocaNie5 = new THREE.SphereGeometry(0.14, 12, 12);
var materialBocaNie5 = new THREE.MeshLambertMaterial({ color: 0x1A1A1A });
var bocaNie5 = new THREE.Mesh(geometryBocaNie5, materialBocaNie5);
bocaNie5.position.set(0.8, 5.75, 1.95);

// SOMBRERO 
// Ala del sombrero
var geometryAlaSomNie = new THREE.CylinderGeometry(2.7, 2.7, 0.22, 32);
var materialAlaSomNie = new THREE.MeshLambertMaterial({ color: 0x1C1C1C });
var alaSomNie = new THREE.Mesh(geometryAlaSomNie, materialAlaSomNie);
alaSomNie.position.set(0, 8.25, 0);
alaSomNie.rotation.z = -0.12;

// Cinta roja
var geometryCintaSomNie = new THREE.CylinderGeometry(1.75, 1.75, 0.45, 32);
var materialCintaSomNie = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var cintaSomNie = new THREE.Mesh(geometryCintaSomNie, materialCintaSomNie);
cintaSomNie.position.set(0.05, 8.58, 0);
cintaSomNie.rotation.z = -0.12;

// Copa del sombrero
var geometryCopaSomNie = new THREE.CylinderGeometry(1.65, 1.72, 2.3, 32);
var materialCopaSomNie = new THREE.MeshLambertMaterial({ color: 0x1C1C1C });
var copaSomNie = new THREE.Mesh(geometryCopaSomNie, materialCopaSomNie);
copaSomNie.position.set(0.18, 9.75, 0);
copaSomNie.rotation.z = -0.12;

// BUFANDA 
// Aro de la bufanda alrededor del cuello
var geometryBufandaAroNie = new THREE.TorusGeometry(2.05, 0.45, 16, 32);
var materialBufandaAroNie = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var bufandaAroNie = new THREE.Mesh(geometryBufandaAroNie, materialBufandaAroNie);
bufandaAroNie.position.set(0, 4.55, 0);
bufandaAroNie.rotation.x = Math.PI / 2;


// Botones 
var geometryBotonNie1 = new THREE.SphereGeometry(0.28, 16, 16);
var materialBotonNie1 = new THREE.MeshLambertMaterial({ color: 0x1A1A1A });
var botonNie1 = new THREE.Mesh(geometryBotonNie1, materialBotonNie1);
botonNie1.position.set(0, 3.1, 2.95);

var geometryBotonNie2 = new THREE.SphereGeometry(0.28, 16, 16);
var materialBotonNie2 = new THREE.MeshLambertMaterial({ color: 0x1A1A1A });
var botonNie2 = new THREE.Mesh(geometryBotonNie2, materialBotonNie2);
botonNie2.position.set(0, 2.0, 3.12);

var geometryBotonNie3 = new THREE.SphereGeometry(0.28, 16, 16);
var materialBotonNie3 = new THREE.MeshLambertMaterial({ color: 0x1A1A1A });
var botonNie3 = new THREE.Mesh(geometryBotonNie3, materialBotonNie3);
botonNie3.position.set(0, 0.9, 2.85);

// BRAZOS 
// Brazo izquierdo
var geometryBrazoNie1 = new THREE.CylinderGeometry(0.14, 0.22, 4.4, 12);
var materialBrazoNie1 = new THREE.MeshLambertMaterial({ color: 0x5D4037 });
var brazoNie1 = new THREE.Mesh(geometryBrazoNie1, materialBrazoNie1);
brazoNie1.position.set(-4.3, 3.1, 0);
brazoNie1.rotation.z = 1.05;

// Ramita/dedo izquierdo
var geometryDedoNie1 = new THREE.CylinderGeometry(0.08, 0.12, 1.3, 10);
var materialDedoNie1 = new THREE.MeshLambertMaterial({ color: 0x5D4037 });
var dedoNie1 = new THREE.Mesh(geometryDedoNie1, materialDedoNie1);
dedoNie1.position.set(-5.7, 4.2, 0);
dedoNie1.rotation.z = 0.45;

// Brazo derecho
var geometryBrazoNie2 = new THREE.CylinderGeometry(0.14, 0.22, 4.4, 12);
var materialBrazoNie2 = new THREE.MeshLambertMaterial({ color: 0x5D4037 });
var brazoNie2 = new THREE.Mesh(geometryBrazoNie2, materialBrazoNie2);
brazoNie2.position.set(4.3, 3.1, 0);
brazoNie2.rotation.z = -1.05;

// Ramita/dedo derecho
var geometryDedoNie2 = new THREE.CylinderGeometry(0.08, 0.12, 1.3, 10);
var materialDedoNie2 = new THREE.MeshLambertMaterial({ color: 0x5D4037 });
var dedoNie2 = new THREE.Mesh(geometryDedoNie2, materialDedoNie2);
dedoNie2.position.set(5.7, 4.2, 0);
dedoNie2.rotation.z = -0.45;

var muñecoNieve = new THREE.Group();
muñecoNieve.add( baseNie,torsoNie,cabezaNie,ojoNie1, ojoNie2,narizNie,bocaNie1, bocaNie2,
    bocaNie3, bocaNie4,bocaNie5,alaSomNie, cintaSomNie, copaSomNie,bufandaAroNie,
    botonNie1,botonNie2,botonNie3, brazoNie1, dedoNie1, brazoNie2, dedoNie2);

muñecoNieve.position.set(0, 0, 0);
//scene.add(munecoNieve);

const ESC00034 = new THREE.Group();
ESC00034.add(muñecoNieve);
ESC00034.position.set (x,y,z);
return ESC00034;
}