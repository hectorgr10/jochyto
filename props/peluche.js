import * as THREE from "../js/three.module.js";

export default function ESC00029({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

// CABEZA 
var geometryCabezaPel = new THREE.SphereGeometry(5, 32, 32);
var materialCabezaPel = new THREE.MeshLambertMaterial({ color: 0xF898A4 });
var cabezaPel = new THREE.Mesh(geometryCabezaPel, materialCabezaPel);
cabezaPel.position.set(0, 4.2, 0);
cabezaPel.scale.set(1.08, 0.96, 0.95);

var geometryOrejaPel1 = new THREE.SphereGeometry(1.1, 24, 24);
var materialOrejaPel1 = new THREE.MeshLambertMaterial({ color: 0xF898A4 });
var orejaPel1 = new THREE.Mesh(geometryOrejaPel1, materialOrejaPel1);
orejaPel1.position.set(-3.4, 8.2, -0.3);
orejaPel1.scale.set(1, 1, 0.7);

var geometryOrejaPel2 = new THREE.SphereGeometry(1.1, 24, 24);
var materialOrejaPel2 = new THREE.MeshLambertMaterial({ color: 0xF898A4 });
var orejaPel2 = new THREE.Mesh(geometryOrejaPel2, materialOrejaPel2);
orejaPel2.position.set(3.4, 8.2, -0.3);
orejaPel2.scale.set(1, 1, 0.7);

// CABELLO
var geometryPeloSupPel = new THREE.SphereGeometry(5.12, 32, 32);
var materialPeloSupPel = new THREE.MeshLambertMaterial({ color: 0x2B1B17 });
var peloSupPel = new THREE.Mesh(geometryPeloSupPel, materialPeloSupPel);
peloSupPel.position.set(0, 4.45, -0.45);
peloSupPel.rotation.x = -0.35;
peloSupPel.scale.set(1.09, 0.98, 0.96);

var geometryFlecoIzqPel = new THREE.SphereGeometry(1.75, 24, 24);
var materialFlecoIzqPel = new THREE.MeshLambertMaterial({ color: 0x2B1B17 });
var flecoIzqPel = new THREE.Mesh(geometryFlecoIzqPel, materialFlecoIzqPel);
flecoIzqPel.position.set(-3.15, 6.0, 2.75);
flecoIzqPel.rotation.x = -0.35;
flecoIzqPel.rotation.y = -0.72;
flecoIzqPel.rotation.z = -0.52;
flecoIzqPel.scale.set(0.75, 1.6, 0.55);

var geometryFlecoDerPel = new THREE.SphereGeometry(1.75, 24, 24);
var materialFlecoDerPel = new THREE.MeshLambertMaterial({ color: 0x2B1B17 });
var flecoDerPel = new THREE.Mesh(geometryFlecoDerPel, materialFlecoDerPel);
flecoDerPel.position.set(3.15, 6.0, 2.75);
flecoDerPel.rotation.x = -0.35;
flecoDerPel.rotation.y = 0.72;
flecoDerPel.rotation.z = 0.52;
flecoDerPel.scale.set(0.75, 1.6, 0.55);

var geometryMechonPel1 = new THREE.CylinderGeometry(0.95, 0.35, 7.6, 20);
var materialMechonPel1 = new THREE.MeshLambertMaterial({ color: 0x2B1B17 });
var mechonPel1 = new THREE.Mesh(geometryMechonPel1, materialMechonPel1);
mechonPel1.position.set(-4.85, 2.9, 1.35);
mechonPel1.rotation.z = -0.14;
mechonPel1.scale.set(0.65, 1, 1.75);

var geometryMechonPel2 = new THREE.CylinderGeometry(0.95, 0.35, 7.6, 20);
var materialMechonPel2 = new THREE.MeshLambertMaterial({ color: 0x2B1B17 });
var mechonPel2 = new THREE.Mesh(geometryMechonPel2, materialMechonPel2);
mechonPel2.position.set(4.85, 2.9, 1.35);
mechonPel2.rotation.z = 0.14;
mechonPel2.scale.set(0.65, 1, 1.75);

var geometryHebraPel1 = new THREE.CylinderGeometry(0.05, 0.05, 3.8, 8);
var materialHebraPel1 = new THREE.MeshLambertMaterial({ color: 0x2B1B17 });
var hebraPel1 = new THREE.Mesh(geometryHebraPel1, materialHebraPel1);
hebraPel1.position.set(-0.85, 6.4, 4.05);
hebraPel1.rotation.x = -0.45;
hebraPel1.rotation.z = -0.25;
hebraPel1.scale.set(1, 1, 1);

var geometryHebraPel2 = new THREE.CylinderGeometry(0.05, 0.05, 3.6, 8);
var materialHebraPel2 = new THREE.MeshLambertMaterial({ color: 0x2B1B17 });
var hebraPel2 = new THREE.Mesh(geometryHebraPel2, materialHebraPel2);
hebraPel2.position.set(-0.22, 6.5, 4.18);
hebraPel2.rotation.x = -0.48;
hebraPel2.rotation.z = -0.07;
hebraPel2.scale.set(1, 1, 1);

var geometryHebraPel3 = new THREE.CylinderGeometry(0.05, 0.05, 3.6, 8);
var materialHebraPel3 = new THREE.MeshLambertMaterial({ color: 0x2B1B17 });
var hebraPel3 = new THREE.Mesh(geometryHebraPel3, materialHebraPel3);
hebraPel3.position.set(0.32, 6.5, 4.18);
hebraPel3.rotation.x = -0.48;
hebraPel3.rotation.z = 0.09;
hebraPel3.scale.set(1, 1, 1);

var geometryHebraPel4 = new THREE.CylinderGeometry(0.05, 0.05, 3.8, 8);
var materialHebraPel4 = new THREE.MeshLambertMaterial({ color: 0x2B1B17 });
var hebraPel4 = new THREE.Mesh(geometryHebraPel4, materialHebraPel4);
hebraPel4.position.set(0.90, 6.4, 4.05);
hebraPel4.rotation.x = -0.45;
hebraPel4.rotation.z = 0.25;
hebraPel4.scale.set(1, 1, 1);

// ROSTRO
var geometryOjoPel1 = new THREE.SphereGeometry(0.55, 20, 20);
var materialOjoPel1 = new THREE.MeshLambertMaterial({ color: 0x111111 });
var ojoPel1 = new THREE.Mesh(geometryOjoPel1, materialOjoPel1);
ojoPel1.position.set(-1.7, 4.3, 4.55);
ojoPel1.scale.set(0.85, 1.15, 0.4);

var geometryBrilloPel1 = new THREE.SphereGeometry(0.16, 12, 12);
var materialBrilloPel1 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var brilloPel1 = new THREE.Mesh(geometryBrilloPel1, materialBrilloPel1);
brilloPel1.position.set(-1.55, 4.5, 4.75);
brilloPel1.scale.set(1, 1, 0.5);

var geometryOjoPel2 = new THREE.SphereGeometry(0.55, 20, 20);
var materialOjoPel2 = new THREE.MeshLambertMaterial({ color: 0x111111 });
var ojoPel2 = new THREE.Mesh(geometryOjoPel2, materialOjoPel2);
ojoPel2.position.set(1.7, 4.3, 4.55);
ojoPel2.scale.set(0.85, 1.15, 0.4);

var geometryBrilloPel2 = new THREE.SphereGeometry(0.16, 12, 12);
var materialBrilloPel2 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var brilloPel2 = new THREE.Mesh(geometryBrilloPel2, materialBrilloPel2);
brilloPel2.position.set(1.85, 4.5, 4.75);
brilloPel2.scale.set(1, 1, 0.5);

var geometryNarizPel = new THREE.SphereGeometry(0.75, 24, 24);
var materialNarizPel = new THREE.MeshLambertMaterial({ color: 0xB80F0A });
var narizPel = new THREE.Mesh(geometryNarizPel, materialNarizPel);
narizPel.position.set(0, 3.1, 4.95);
narizPel.scale.set(1.1, 0.9, 0.65);

var geometryBocaPel = new THREE.SphereGeometry(1.1, 24, 24);
var materialBocaPel = new THREE.MeshLambertMaterial({ color: 0xA61010 });
var bocaPel = new THREE.Mesh(geometryBocaPel, materialBocaPel);
bocaPel.position.set(0, 1.45, 4.55);
bocaPel.scale.set(1.25, 0.55, 0.35);

var geometryDientePel1 = new THREE.BoxGeometry(0.52, 0.45, 0.25);
var materialDientePel1 = new THREE.MeshLambertMaterial({ color: 0xF5F5F5 });
var dientePel1 = new THREE.Mesh(geometryDientePel1, materialDientePel1);
dientePel1.position.set(-0.28, 1.72, 4.82);
dientePel1.scale.set(1, 1, 1);

var geometryDientePel2 = new THREE.BoxGeometry(0.52, 0.45, 0.25);
var materialDientePel2 = new THREE.MeshLambertMaterial({ color: 0xF5F5F5 });
var dientePel2 = new THREE.Mesh(geometryDientePel2, materialDientePel2);
dientePel2.position.set(0.28, 1.72, 4.82);
dientePel2.scale.set(1, 1, 1);

// LENTES
var geometryLentePel1 = new THREE.TorusGeometry(2.15, 0.11, 16, 36);
var materialLentePel1 = new THREE.MeshLambertMaterial({ color: 0x1F1A18 });
var lentePel1 = new THREE.Mesh(geometryLentePel1, materialLentePel1);
lentePel1.position.set(-2.45, 4.1, 5.35);
lentePel1.rotation.y = -0.22;
lentePel1.scale.set(1.05, 0.95, 1);

var geometryLentePel2 = new THREE.TorusGeometry(2.15, 0.11, 16, 36);
var materialLentePel2 = new THREE.MeshLambertMaterial({ color: 0x1F1A18 });
var lentePel2 = new THREE.Mesh(geometryLentePel2, materialLentePel2);
lentePel2.position.set(2.45, 4.1, 5.35);
lentePel2.rotation.y = 0.22;
lentePel2.scale.set(1.05, 0.95, 1);

var geometryPuenteLente = new THREE.CylinderGeometry(0.08, 0.08, 1.1, 12);
var materialPuenteLente = new THREE.MeshLambertMaterial({ color: 0x1F1A18 });
var puenteLente = new THREE.Mesh(geometryPuenteLente, materialPuenteLente);
puenteLente.position.set(0, 4.45, 5.75);
puenteLente.rotation.z = Math.PI / 2;
puenteLente.scale.set(1, 1, 1);

var geometryPatillaPel1 = new THREE.CylinderGeometry(0.08, 0.08, 5.2, 12);
var materialPatillaPel1 = new THREE.MeshLambertMaterial({ color: 0x1F1A18 });
var patillaPel1 = new THREE.Mesh(geometryPatillaPel1, materialPatillaPel1);
patillaPel1.position.set(-4.95, 4.3, 2.6);
patillaPel1.rotation.x = Math.PI / 2;
patillaPel1.rotation.z = 0.15;
patillaPel1.scale.set(1, 1, 1);

var geometryPatillaPel2 = new THREE.CylinderGeometry(0.08, 0.08, 5.2, 12);
var materialPatillaPel2 = new THREE.MeshLambertMaterial({ color: 0x1F1A18 });
var patillaPel2 = new THREE.Mesh(geometryPatillaPel2, materialPatillaPel2);
patillaPel2.position.set(4.95, 4.3, 2.6);
patillaPel2.rotation.x = Math.PI / 2;
patillaPel2.rotation.z = -0.15;
patillaPel2.scale.set(1, 1, 1);

// CUERPO
var geometryCuerpoPel = new THREE.SphereGeometry(4.3, 32, 32);
var materialCuerpoPel = new THREE.MeshLambertMaterial({ color: 0xF898A4 });
var cuerpoPel = new THREE.Mesh(geometryCuerpoPel, materialCuerpoPel);
cuerpoPel.position.set(0, -3.2, -0.2);
cuerpoPel.scale.set(0.95, 1.15, 0.9);

var geometryPanzaPel = new THREE.SphereGeometry(3.2, 32, 32);
var materialPanzaPel = new THREE.MeshLambertMaterial({ color: 0xF7F7F7 });
var panzaPel = new THREE.Mesh(geometryPanzaPel, materialPanzaPel);
panzaPel.position.set(0, -3.5, 2.6);
panzaPel.scale.set(0.88, 1.18, 0.45);

var geometryBrazoPel1 = new THREE.CylinderGeometry(0.85, 1.15, 3.4, 20);
var materialBrazoPel1 = new THREE.MeshLambertMaterial({ color: 0xF898A4 });
var brazoPel1 = new THREE.Mesh(geometryBrazoPel1, materialBrazoPel1);
brazoPel1.position.set(-4.3, -1.6, 0.4);
brazoPel1.rotation.z = -0.85;
brazoPel1.scale.set(1, 1, 0.9);

var geometryGarraPel1A = new THREE.ConeGeometry(0.32, 1.4, 12);
var materialGarraPel1A = new THREE.MeshLambertMaterial({ color: 0xD62848 });
var garraPel1A = new THREE.Mesh(geometryGarraPel1A, materialGarraPel1A);
garraPel1A.position.set(-6.05, -2.95, 0.4);
garraPel1A.rotation.z = 2.28;
garraPel1A.scale.set(1, 1, 1);

var geometryGarraPel1B = new THREE.ConeGeometry(0.30, 1.3, 12);
var materialGarraPel1B = new THREE.MeshLambertMaterial({ color: 0xD62848 });
var garraPel1B = new THREE.Mesh(geometryGarraPel1B, materialGarraPel1B);
garraPel1B.position.set(-5.95, -2.9, 0.85);
garraPel1B.rotation.z = 2.28;
garraPel1B.rotation.y = 0.25;
garraPel1B.scale.set(1, 1, 1);

var geometryGarraPel1C = new THREE.ConeGeometry(0.30, 1.3, 12);
var materialGarraPel1C = new THREE.MeshLambertMaterial({ color: 0xD62848 });
var garraPel1C = new THREE.Mesh(geometryGarraPel1C, materialGarraPel1C);
garraPel1C.position.set(-5.95, -2.9, -0.05);
garraPel1C.rotation.z = 2.28;
garraPel1C.rotation.y = -0.25;
garraPel1C.scale.set(1, 1, 1);

var geometryBrazoPel2 = new THREE.CylinderGeometry(0.85, 1.15, 3.4, 20);
var materialBrazoPel2 = new THREE.MeshLambertMaterial({ color: 0xF898A4 });
var brazoPel2 = new THREE.Mesh(geometryBrazoPel2, materialBrazoPel2);
brazoPel2.position.set(4.3, -1.6, 0.4);
brazoPel2.rotation.z = 0.85;
brazoPel2.scale.set(1, 1, 0.9);

var geometryGarraPel2A = new THREE.ConeGeometry(0.32, 1.4, 12);
var materialGarraPel2A = new THREE.MeshLambertMaterial({ color: 0xD62848 });
var garraPel2A = new THREE.Mesh(geometryGarraPel2A, materialGarraPel2A);
garraPel2A.position.set(6.05, -2.95, 0.4);
garraPel2A.rotation.z = -2.28;
garraPel2A.scale.set(1, 1, 1);

var geometryGarraPel2B = new THREE.ConeGeometry(0.30, 1.3, 12);
var materialGarraPel2B = new THREE.MeshLambertMaterial({ color: 0xD62848 });
var garraPel2B = new THREE.Mesh(geometryGarraPel2B, materialGarraPel2B);
garraPel2B.position.set(5.95, -2.9, 0.85);
garraPel2B.rotation.z = -2.28;
garraPel2B.rotation.y = -0.25;
garraPel2B.scale.set(1, 1, 1);

var geometryGarraPel2C = new THREE.ConeGeometry(0.30, 1.3, 12);
var materialGarraPel2C = new THREE.MeshLambertMaterial({ color: 0xD62848 });
var garraPel2C = new THREE.Mesh(geometryGarraPel2C, materialGarraPel2C);
garraPel2C.position.set(5.95, -2.9, -0.05);
garraPel2C.rotation.z = -2.28;
garraPel2C.rotation.y = 0.25;
garraPel2C.scale.set(1, 1, 1);

var geometryPataPel1 = new THREE.SphereGeometry(1.5, 24, 24);
var materialPataPel1 = new THREE.MeshLambertMaterial({ color: 0xE62E5C });
var pataPel1 = new THREE.Mesh(geometryPataPel1, materialPataPel1);
pataPel1.position.set(-2.1, -8.1, 0.6);
pataPel1.scale.set(1.15, 0.55, 1.4);

var geometryPataPel2 = new THREE.SphereGeometry(1.5, 24, 24);
var materialPataPel2 = new THREE.MeshLambertMaterial({ color: 0xE62E5C });
var pataPel2 = new THREE.Mesh(geometryPataPel2, materialPataPel2);
pataPel2.position.set(2.1, -8.1, 0.6);
pataPel2.scale.set(1.15, 0.55, 1.4);

var peluche = new THREE.Group();
peluche.add(
    cabezaPel,orejaPel1, orejaPel2, peloSupPel,flecoIzqPel, flecoDerPel,mechonPel1,mechonPel2, hebraPel1,hebraPel2,
    hebraPel3,hebraPel4, ojoPel1, brilloPel1,ojoPel2,brilloPel2, narizPel,bocaPel,dientePel1,dientePel2,
    lentePel1,lentePel2,puenteLente,patillaPel1,patillaPel2,cuerpoPel,panzaPel,brazoPel1,
    garraPel1A,garraPel1B,garraPel1C,brazoPel2,garraPel2A,garraPel2B,garraPel2C,pataPel1,pataPel2);
peluche.position.set(0, 0, 0);
//scene.add(peluche);


const ESC00029 = new THREE.Group();
ESC00029.add(peluche);
ESC00029.position.set (x,y,z);
return ESC00029;
}