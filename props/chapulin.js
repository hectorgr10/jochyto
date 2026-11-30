import * as THREE from "../js/three.module.js";

export default function ESC00030({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶
// CABEZA 
var geometryCabezaChap = new THREE.SphereGeometry(4.5, 32, 32);
var materialCabezaChap = new THREE.MeshLambertMaterial({ color: 0x8BC34A });
var cabezaChap = new THREE.Mesh(geometryCabezaChap, materialCabezaChap);
cabezaChap.position.set(0, 5.2, 2.6);
cabezaChap.scale.set(1.12, 0.95, 1.0);

var geometryCoronaGorraChap = new THREE.SphereGeometry(4.65, 32, 32, 0, Math.PI * 2, 0, Math.PI / 1.85);
var materialCoronaGorraChap = new THREE.MeshLambertMaterial({ color: 0xDEC09A });
var coronaGorraChap = new THREE.Mesh(geometryCoronaGorraChap, materialCoronaGorraChap);
coronaGorraChap.position.set(0, 5.45, 2.35);
coronaGorraChap.rotation.x = -0.32;
coronaGorraChap.scale.set(1.13, 0.98, 1.03);

var geometryBotonGorraChap = new THREE.SphereGeometry(0.4, 16, 16);
var materialBotonGorraChap = new THREE.MeshLambertMaterial({ color: 0xC9A87E });
var botonGorraChap = new THREE.Mesh(geometryBotonGorraChap, materialBotonGorraChap);
botonGorraChap.position.set(0, 9.85, 0.9);
botonGorraChap.scale.set(1, 0.55, 1);

var geometryViseraGorraChap = new THREE.SphereGeometry(3.7, 28, 20);
var materialViseraGorraChap = new THREE.MeshLambertMaterial({ color: 0xDEC09A });
var viseraGorraChap = new THREE.Mesh(geometryViseraGorraChap, materialViseraGorraChap);
viseraGorraChap.position.set(0, 6.7, 5.45);
viseraGorraChap.rotation.x = 0.25;
viseraGorraChap.scale.set(1.06, 0.22, 1.15);

var geometryBordeViseraChap = new THREE.TorusGeometry(3.55, 0.15, 12, 32, Math.PI);
var materialBordeViseraChap = new THREE.MeshLambertMaterial({ color: 0xC9A87E });
var bordeViseraChap = new THREE.Mesh(geometryBordeViseraChap, materialBordeViseraChap);
bordeViseraChap.position.set(0, 6.67, 5.55);
bordeViseraChap.rotation.x = Math.PI / 2 + 0.25;
bordeViseraChap.scale.set(1.06, 1.15, 1);

// ANTEOJOS 
var geometryLenteChap1 = new THREE.TorusGeometry(2.0, 0.16, 14, 36);
var materialLenteChap1 = new THREE.MeshLambertMaterial({ color: 0x261E1B });
var lenteChap1 = new THREE.Mesh(geometryLenteChap1, materialLenteChap1);
lenteChap1.position.set(-2.25, 4.65, 7.05);
lenteChap1.rotation.y = -0.18;
lenteChap1.scale.set(1.08, 0.95, 1);

var geometryLenteChap2 = new THREE.TorusGeometry(2.0, 0.16, 14, 36);
var materialLenteChap2 = new THREE.MeshLambertMaterial({ color: 0x261E1B });
var lenteChap2 = new THREE.Mesh(geometryLenteChap2, materialLenteChap2);
lenteChap2.position.set(2.25, 4.65, 7.05);
lenteChap2.rotation.y = 0.18;
lenteChap2.scale.set(1.08, 0.95, 1);

var geometryPuenteChap = new THREE.CylinderGeometry(0.13, 0.13, 1.0, 12);
var materialPuenteChap = new THREE.MeshLambertMaterial({ color: 0x261E1B });
var puenteChap = new THREE.Mesh(geometryPuenteChap, materialPuenteChap);
puenteChap.position.set(0, 4.95, 7.55);
puenteChap.rotation.z = Math.PI / 2;

var geometryPatillaChap1 = new THREE.CylinderGeometry(0.13, 0.13, 5.0, 12);
var materialPatillaChap1 = new THREE.MeshLambertMaterial({ color: 0x261E1B });
var patillaChap1 = new THREE.Mesh(geometryPatillaChap1, materialPatillaChap1);
patillaChap1.position.set(-4.4, 4.9, 4.7);
patillaChap1.rotation.x = Math.PI / 2;
patillaChap1.rotation.z = 0.15;

var geometryPatillaChap2 = new THREE.CylinderGeometry(0.13, 0.13, 5.0, 12);
var materialPatillaChap2 = new THREE.MeshLambertMaterial({ color: 0x261E1B });
var patillaChap2 = new THREE.Mesh(geometryPatillaChap2, materialPatillaChap2);
patillaChap2.position.set(4.4, 4.9, 4.7);
patillaChap2.rotation.x = Math.PI / 2;
patillaChap2.rotation.z = -0.15;

// ROSTRO 
var geometryOjoChap1 = new THREE.SphereGeometry(0.8, 20, 20);
var materialOjoChap1 = new THREE.MeshLambertMaterial({ color: 0x261E1B });
var ojoChap1 = new THREE.Mesh(geometryOjoChap1, materialOjoChap1);
ojoChap1.position.set(-1.9, 4.65, 6.75);
ojoChap1.scale.set(0.88, 1.15, 0.4);

var geometryBrilloChap1 = new THREE.SphereGeometry(0.23, 12, 12);
var materialBrilloChap1 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var brilloChap1 = new THREE.Mesh(geometryBrilloChap1, materialBrilloChap1);
brilloChap1.position.set(-1.75, 4.95, 7.0);
brilloChap1.scale.set(1, 1, 0.4);

var geometryOjoChap2 = new THREE.SphereGeometry(0.8, 20, 20);
var materialOjoChap2 = new THREE.MeshLambertMaterial({ color: 0x261E1B });
var ojoChap2 = new THREE.Mesh(geometryOjoChap2, materialOjoChap2);
ojoChap2.position.set(1.9, 4.65, 6.75);
ojoChap2.scale.set(0.88, 1.15, 0.4);

var geometryBrilloChap2 = new THREE.SphereGeometry(0.23, 12, 12);
var materialBrilloChap2 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var brilloChap2 = new THREE.Mesh(geometryBrilloChap2, materialBrilloChap2);
brilloChap2.position.set(2.05, 4.95, 7.0);
brilloChap2.scale.set(1, 1, 0.4);

var geometrySonrisaChap = new THREE.TorusGeometry(0.55, 0.11, 10, 24, Math.PI);
var materialSonrisaChap = new THREE.MeshLambertMaterial({ color: 0x261E1B });
var sonrisaChap = new THREE.Mesh(geometrySonrisaChap, materialSonrisaChap);
sonrisaChap.position.set(0, 3.4, 7.05);
sonrisaChap.rotation.z = Math.PI;

// ANTENAS 
var geometryAntenaBaseChap1 = new THREE.CylinderGeometry(0.18, 0.22, 3.4, 14);
var materialAntenaBaseChap1 = new THREE.MeshLambertMaterial({ color: 0x689F38 });
var antenaBaseChap1 = new THREE.Mesh(geometryAntenaBaseChap1, materialAntenaBaseChap1);
antenaBaseChap1.position.set(-1.35, 10.1, 2.4);
antenaBaseChap1.rotation.z = 0.28;

var geometryAntenaPuntaChap1 = new THREE.SphereGeometry(0.58, 18, 18);
var materialAntenaPuntaChap1 = new THREE.MeshLambertMaterial({ color: 0x8BC34A });
var antenaPuntaChap1 = new THREE.Mesh(geometryAntenaPuntaChap1, materialAntenaPuntaChap1);
antenaPuntaChap1.position.set(-2.65, 11.8, 2.4);
antenaPuntaChap1.rotation.z = -0.35;
antenaPuntaChap1.scale.set(2.3, 0.52, 0.52);

var geometryAntenaBaseChap2 = new THREE.CylinderGeometry(0.18, 0.22, 3.4, 14);
var materialAntenaBaseChap2 = new THREE.MeshLambertMaterial({ color: 0x689F38 });
var antenaBaseChap2 = new THREE.Mesh(geometryAntenaBaseChap2, materialAntenaBaseChap2);
antenaBaseChap2.position.set(1.35, 10.1, 2.4);
antenaBaseChap2.rotation.z = -0.28;

var geometryAntenaPuntaChap2 = new THREE.SphereGeometry(0.58, 18, 18);
var materialAntenaPuntaChap2 = new THREE.MeshLambertMaterial({ color: 0x8BC34A });
var antenaPuntaChap2 = new THREE.Mesh(geometryAntenaPuntaChap2, materialAntenaPuntaChap2);
antenaPuntaChap2.position.set(2.65, 11.8, 2.4);
antenaPuntaChap2.rotation.z = 0.35;
antenaPuntaChap2.scale.set(2.3, 0.52, 0.52);

// CUERPO 
var geometryPechoChap = new THREE.SphereGeometry(2.5, 24, 24);
var materialPechoChap = new THREE.MeshLambertMaterial({ color: 0xC5E1A5 });
var pechoChap = new THREE.Mesh(geometryPechoChap, materialPechoChap);
pechoChap.position.set(0, 0.4, 0.1);
pechoChap.rotation.x = 0.55;
pechoChap.scale.set(0.88, 1.35, 1.15);

var geometryCuerpoChap = new THREE.SphereGeometry(2.85, 28, 28);
var materialCuerpoChap = new THREE.MeshLambertMaterial({ color: 0x8BC34A });
var cuerpoChap = new THREE.Mesh(geometryCuerpoChap, materialCuerpoChap);
cuerpoChap.position.set(0, -1.6, -3.4);
cuerpoChap.rotation.x = 0.32;
cuerpoChap.scale.set(0.92, 0.95, 2.15);

//PATAS 
var geometryPataDelChap1 = new THREE.CylinderGeometry(0.24, 0.18, 5.2, 12);
var materialPataDelChap1 = new THREE.MeshLambertMaterial({ color: 0x689F38 });
var pataDelChap1 = new THREE.Mesh(geometryPataDelChap1, materialPataDelChap1);
pataDelChap1.position.set(-2.1, -2.5, 0.4);
pataDelChap1.rotation.x = 0.25;
pataDelChap1.rotation.z = -0.18;

// Pie delantero izquierdo
var geometryPieDelChap1 = new THREE.SphereGeometry(0.38, 12, 12);
var materialPieDelChap1 = new THREE.MeshLambertMaterial({ color: 0x8BC34A });
var pieDelChap1 = new THREE.Mesh(geometryPieDelChap1, materialPieDelChap1);
pieDelChap1.position.set(-2.5, -5.0, 1.3);
pieDelChap1.scale.set(0.75, 0.35, 1.9);

// Pata delantera derecha
var geometryPataDelChap2 = new THREE.CylinderGeometry(0.24, 0.18, 5.2, 12);
var materialPataDelChap2 = new THREE.MeshLambertMaterial({ color: 0x689F38 });
var pataDelChap2 = new THREE.Mesh(geometryPataDelChap2, materialPataDelChap2);
pataDelChap2.position.set(2.1, -2.5, 0.4);
pataDelChap2.rotation.x = 0.25;
pataDelChap2.rotation.z = 0.18;

// Pie delantero derecho
var geometryPieDelChap2 = new THREE.SphereGeometry(0.38, 12, 12);
var materialPieDelChap2 = new THREE.MeshLambertMaterial({ color: 0x8BC34A });
var pieDelChap2 = new THREE.Mesh(geometryPieDelChap2, materialPieDelChap2);
pieDelChap2.position.set(2.5, -5.0, 1.3);
pieDelChap2.scale.set(0.75, 0.35, 1.9);

// Muslo trasero izquierdo
var geometryMusloTrasChap1 = new THREE.SphereGeometry(0.95, 20, 20);
var materialMusloTrasChap1 = new THREE.MeshLambertMaterial({ color: 0x8BC34A });
var musloTrasChap1 = new THREE.Mesh(geometryMusloTrasChap1, materialMusloTrasChap1);
musloTrasChap1.position.set(-2.9, -0.2, -4.6);
musloTrasChap1.rotation.x = -0.82;
musloTrasChap1.scale.set(0.55, 0.88, 4.0);

// Pierna trasera izquierda
var geometryPiernaTrasChap1 = new THREE.CylinderGeometry(0.26, 0.18, 2.2, 12);
var materialPiernaTrasChap1 = new THREE.MeshLambertMaterial({ color: 0x689F38 });
var piernaTrasChap1 = new THREE.Mesh(geometryPiernaTrasChap1, materialPiernaTrasChap1);
piernaTrasChap1.position.set(-3.0, -3.8, -7.2);
piernaTrasChap1.rotation.x = 0.08;

// Pie trasero izquierdo
var geometryPieTrasChap1 = new THREE.SphereGeometry(0.38, 12, 12);
var materialPieTrasChap1 = new THREE.MeshLambertMaterial({ color: 0x8BC34A });
var pieTrasChap1 = new THREE.Mesh(geometryPieTrasChap1, materialPieTrasChap1);
pieTrasChap1.position.set(-3.0, -5.0, -6.5);
pieTrasChap1.scale.set(0.85, 0.38, 2.3);

// Muslo trasero derecho
var geometryMusloTrasChap2 = new THREE.SphereGeometry(0.95, 20, 20);
var materialMusloTrasChap2 = new THREE.MeshLambertMaterial({ color: 0x8BC34A });
var musloTrasChap2 = new THREE.Mesh(geometryMusloTrasChap2, materialMusloTrasChap2);
musloTrasChap2.position.set(2.9, -0.2, -4.6);
musloTrasChap2.rotation.x = -0.82;
musloTrasChap2.scale.set(0.55, 0.88, 4.0);

// Pierna trasera derecha
var geometryPiernaTrasChap2 = new THREE.CylinderGeometry(0.26, 0.18, 2.2, 12);
var materialPiernaTrasChap2 = new THREE.MeshLambertMaterial({ color: 0x689F38 });
var piernaTrasChap2 = new THREE.Mesh(geometryPiernaTrasChap2, materialPiernaTrasChap2);
piernaTrasChap2.position.set(3.0, -3.8, -7.2);
piernaTrasChap2.rotation.x = 0.08;

// Pie trasero derecho
var geometryPieTrasChap2 = new THREE.SphereGeometry(0.38, 12, 12);
var materialPieTrasChap2 = new THREE.MeshLambertMaterial({ color: 0x8BC34A });
var pieTrasChap2 = new THREE.Mesh(geometryPieTrasChap2, materialPieTrasChap2);
pieTrasChap2.position.set(3.0, -5.0, -6.5);
pieTrasChap2.scale.set(0.85, 0.1, 2.3);

var chapulin = new THREE.Group();
chapulin.add(cabezaChap,coronaGorraChap,botonGorraChap,viseraGorraChap,bordeViseraChap,
    lenteChap1,lenteChap2,puenteChap, patillaChap1,patillaChap2,ojoChap1,brilloChap1,ojoChap2,
    brilloChap2,sonrisaChap,antenaBaseChap1, antenaPuntaChap1,antenaBaseChap2,antenaPuntaChap2,
    pechoChap,cuerpoChap, pataDelChap1, pieDelChap1, pataDelChap2, pieDelChap2, musloTrasChap1,
    piernaTrasChap1,pieTrasChap1,musloTrasChap2,piernaTrasChap2,pieTrasChap2);

chapulin.position.set(0, 0, 0);
//scene.add(chapulin);

const ESC00030 = new THREE.Group();
ESC00030.add(chapulin);
ESC00030.position.set (x,y,z);
return ESC00030;
}