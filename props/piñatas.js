import * as THREE from "../js/three.module.js";

export default function ESC00028({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

// ESFERA 
var geometryEsferaPi2 = new THREE.SphereGeometry(5, 32, 32);
var materialEsferaPi2 = new THREE.MeshLambertMaterial({ color: 0xD31A1A });
var esferaPi2 = new THREE.Mesh(geometryEsferaPi2, materialEsferaPi2);
esferaPi2.position.set(0, 0, 0);
esferaPi2.scale.set(1, 1, 1);
//scene.add(esferaPi2);

// Corona 
var geometryCopetePi2 = new THREE.CylinderGeometry(1.4, 1.5, 1.3, 24);
var materialCopetePi2 = new THREE.MeshLambertMaterial({ color: 0xE6B800 });
var copetePi2 = new THREE.Mesh(geometryCopetePi2, materialCopetePi2);
copetePi2.position.set(0, 5.1, 0);
copetePi2.scale.set(1, 1, 1);
//scene.add(copetePi2);

// ESTRELLA 
var geometryEstrellaVerde = new THREE.OctahedronGeometry(2.3, 0);
var materialEstrellaVerde = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var estrellaVerde = new THREE.Mesh(geometryEstrellaVerde, materialEstrellaVerde);
estrellaVerde.position.set(0, 0.3, 4.7);
estrellaVerde.rotation.z = Math.PI / 4;
estrellaVerde.scale.set(1.1, 1.1, 0.25);
//scene.add(estrellaVerde);

// Estrella 1
var geometryEstrellaDorada1 = new THREE.OctahedronGeometry(2.2, 0);
var materialEstrellaDorada1 = new THREE.MeshLambertMaterial({ color: 0xFFD700 });
var estrellaDorada1 = new THREE.Mesh(geometryEstrellaDorada1, materialEstrellaDorada1);
estrellaDorada1.position.set(0, 0.3, 4.9);
estrellaDorada1.scale.set(1.1, 1.1, 0.25);
//scene.add(estrellaDorada1);

// Estrella 2
var geometryEstrellaDorada2 = new THREE.OctahedronGeometry(2.2, 0);
var materialEstrellaDorada2 = new THREE.MeshLambertMaterial({ color: 0xE6B800 });
var estrellaDorada2 = new THREE.Mesh(geometryEstrellaDorada2, materialEstrellaDorada2);
estrellaDorada2.position.set(0, 0.3, 4.95);
estrellaDorada2.rotation.z = Math.PI / 4;
estrellaDorada2.scale.set(1.0, 1.0, 0.25);
//scene.add(estrellaDorada2);

var geometryEstrellaVerdeTras = new THREE.OctahedronGeometry(2.3, 0);
var materialEstrellaVerdeTras = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var estrellaVerdeTras = new THREE.Mesh(geometryEstrellaVerdeTras, materialEstrellaVerdeTras);
estrellaVerdeTras.position.set(0, 0.3, -4.7);
estrellaVerdeTras.rotation.z = Math.PI / 4;
estrellaVerdeTras.scale.set(1.1, 1.1, 0.25);
//scene.add(estrellaVerdeTras);

var geometryEstrellaDorada1Tras = new THREE.OctahedronGeometry(2.2, 0);
var materialEstrellaDorada1Tras = new THREE.MeshLambertMaterial({ color: 0xFFD700 });
var estrellaDorada1Tras = new THREE.Mesh(geometryEstrellaDorada1Tras, materialEstrellaDorada1Tras);
estrellaDorada1Tras.position.set(0, 0.3, -4.9);
estrellaDorada1Tras.scale.set(1.1, 1.1, 0.25);
//scene.add(estrellaDorada1Tras);

var geometryEstrellaDorada2Tras = new THREE.OctahedronGeometry(2.2, 0);
var materialEstrellaDorada2Tras = new THREE.MeshLambertMaterial({ color: 0xE6B800 });
var estrellaDorada2Tras = new THREE.Mesh(geometryEstrellaDorada2Tras, materialEstrellaDorada2Tras);
estrellaDorada2Tras.position.set(0, 0.3, -4.95);
estrellaDorada2Tras.rotation.z = Math.PI / 4;
estrellaDorada2Tras.scale.set(1.0, 1.0, 0.25);
//scene.add(estrellaDorada2Tras);

var geometryCentroEstrellaTras = new THREE.SphereGeometry(0.45, 16, 16);
var materialCentroEstrellaTras = new THREE.MeshLambertMaterial({ color: 0xD31A1A });
var centroEstrellaTras = new THREE.Mesh(geometryCentroEstrellaTras, materialCentroEstrellaTras);
centroEstrellaTras.position.set(0, 0.3, -5.25);
centroEstrellaTras.scale.set(1, 1, 0.5);
//scene.add(centroEstrellaTras);

// Centro 
var geometryCentroEstrella = new THREE.SphereGeometry(0.45, 16, 16);
var materialCentroEstrella = new THREE.MeshLambertMaterial({ color: 0xD31A1A });
var centroEstrella = new THREE.Mesh(geometryCentroEstrella, materialCentroEstrella);
centroEstrella.position.set(0, 0.3, 5.25);
centroEstrella.scale.set(1, 1, 0.5);
//scene.add(centroEstrella);

var geometryConoNav1 = new THREE.ConeGeometry(1.7, 9.5, 32);
var materialConoNav1 = new THREE.MeshLambertMaterial({ color: 0xE6B800 });
var conoNav1 = new THREE.Mesh(geometryConoNav1, materialConoNav1);
conoNav1.position.set(-6.8, 4.8, 0);
conoNav1.rotation.z = 0.95;
conoNav1.scale.set(1, 1, 1);
//scene.add(conoNav1);

var geometryBaseNav1 = new THREE.CylinderGeometry(1.85, 1.95, 1.3, 24);
var materialBaseNav1 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var baseNav1 = new THREE.Mesh(geometryBaseNav1, materialBaseNav1);
baseNav1.position.set(-3.7, 2.6, 0);
baseNav1.rotation.z = 0.95;
baseNav1.scale.set(1, 1, 1);
//scene.add(baseNav1);

var geometryPuntaNav1 = new THREE.TorusGeometry(0.35, 0.25, 12, 24);
var materialPuntaNav1 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var puntaNav1 = new THREE.Mesh(geometryPuntaNav1, materialPuntaNav1);
puntaNav1.position.set(-10.6, 7.5, 0);
puntaNav1.rotation.x = Math.PI / 2;
puntaNav1.rotation.z = -0.95;
puntaNav1.scale.set(1, 1, 1);
//scene.add(puntaNav1);

var geometryBarbaNav1 = new THREE.CylinderGeometry(0.2, 1.0, 7.5, 16);
var materialBarbaNav1 = new THREE.MeshLambertMaterial({ color: 0xD31A1A });
var barbaNav1 = new THREE.Mesh(geometryBarbaNav1, materialBarbaNav1);
barbaNav1.position.set(-10.6, 3.8, 0);
barbaNav1.scale.set(1, 1, 1);
//scene.add(barbaNav1);

var geometryConoNav2 = new THREE.ConeGeometry(1.7, 9.5, 32);
var materialConoNav2 = new THREE.MeshLambertMaterial({ color: 0xE6B800 });
var conoNav2 = new THREE.Mesh(geometryConoNav2, materialConoNav2);
conoNav2.position.set(6.8, 4.8, 0);
conoNav2.rotation.z = -0.95;
conoNav2.scale.set(1, 1, 1);
//scene.add(conoNav2);

var geometryBaseNav2 = new THREE.CylinderGeometry(1.85, 1.95, 1.3, 24);
var materialBaseNav2 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var baseNav2 = new THREE.Mesh(geometryBaseNav2, materialBaseNav2);
baseNav2.position.set(3.7, 2.6, 0);
baseNav2.rotation.z = -0.95;
baseNav2.scale.set(1, 1, 1);
//scene.add(baseNav2);

var geometryPuntaNav2 = new THREE.TorusGeometry(0.35, 0.25, 12, 24);
var materialPuntaNav2 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var puntaNav2 = new THREE.Mesh(geometryPuntaNav2, materialPuntaNav2);
puntaNav2.position.set(10.6, 7.5, 0);
puntaNav2.rotation.x = Math.PI / 2;
puntaNav2.rotation.z = 0.95;
puntaNav2.scale.set(1, 1, 1);
//scene.add(puntaNav2);

var geometryBarbaNav2 = new THREE.CylinderGeometry(0.2, 1.0, 7.5, 16);
var materialBarbaNav2 = new THREE.MeshLambertMaterial({ color: 0xD31A1A });
var barbaNav2 = new THREE.Mesh(geometryBarbaNav2, materialBarbaNav2);
barbaNav2.position.set(10.6, 3.8, 0);
barbaNav2.scale.set(1, 1, 1);
//scene.add(barbaNav2);

var geometryConoNav3 = new THREE.ConeGeometry(1.7, 9.5, 32);
var materialConoNav3 = new THREE.MeshLambertMaterial({ color: 0xE6B800 });
var conoNav3 = new THREE.Mesh(geometryConoNav3, materialConoNav3);
conoNav3.position.set(-6.8, -4.2, 0);
conoNav3.rotation.z = 2.15;
conoNav3.scale.set(1, 1, 1);
//scene.add(conoNav3);

var geometryBaseNav3 = new THREE.CylinderGeometry(1.85, 1.95, 1.3, 24);
var materialBaseNav3 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var baseNav3 = new THREE.Mesh(geometryBaseNav3, materialBaseNav3);
baseNav3.position.set(-3.7, -2.3, 0);
baseNav3.rotation.z = 2.15;
baseNav3.scale.set(1, 1, 1);
//scene.add(baseNav3);

var geometryPuntaNav3 = new THREE.TorusGeometry(0.35, 0.25, 12, 24);
var materialPuntaNav3 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var puntaNav3 = new THREE.Mesh(geometryPuntaNav3, materialPuntaNav3);
puntaNav3.position.set(-10.7, -6.7, 0);
puntaNav3.rotation.x = Math.PI / 2;
puntaNav3.rotation.z = -2.15;
puntaNav3.scale.set(1, 1, 1);
//scene.add(puntaNav3);

var geometryBarbaNav3 = new THREE.CylinderGeometry(0.2, 1.0, 7.5, 16);
var materialBarbaNav3 = new THREE.MeshLambertMaterial({ color: 0xD31A1A });
var barbaNav3 = new THREE.Mesh(geometryBarbaNav3, materialBarbaNav3);
barbaNav3.position.set(-10.7, -10.4, 0);
barbaNav3.scale.set(1, 1, 1);
//scene.add(barbaNav3);

var geometryConoNav4 = new THREE.ConeGeometry(1.7, 9.5, 32);
var materialConoNav4 = new THREE.MeshLambertMaterial({ color: 0xE6B800 });
var conoNav4 = new THREE.Mesh(geometryConoNav4, materialConoNav4);
conoNav4.position.set(6.8, -4.2, 0);
conoNav4.rotation.z = -2.15;
conoNav4.scale.set(1, 1, 1);
//scene.add(conoNav4);

var geometryBaseNav4 = new THREE.CylinderGeometry(1.85, 1.95, 1.3, 24);
var materialBaseNav4 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var baseNav4 = new THREE.Mesh(geometryBaseNav4, materialBaseNav4);
baseNav4.position.set(3.7, -2.3, 0);
baseNav4.rotation.z = -2.15;
baseNav4.scale.set(1, 1, 1);
//scene.add(baseNav4);

var geometryPuntaNav4 = new THREE.TorusGeometry(0.35, 0.25, 12, 24);
var materialPuntaNav4 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var puntaNav4 = new THREE.Mesh(geometryPuntaNav4, materialPuntaNav4);
puntaNav4.position.set(10.7, -6.7, 0);
puntaNav4.rotation.x = Math.PI / 2;
puntaNav4.rotation.z = 2.15;
puntaNav4.scale.set(1, 1, 1);
//scene.add(puntaNav4);

var geometryBarbaNav4 = new THREE.CylinderGeometry(0.2, 1.0, 7.5, 16);
var materialBarbaNav4 = new THREE.MeshLambertMaterial({ color: 0xD31A1A });
var barbaNav4 = new THREE.Mesh(geometryBarbaNav4, materialBarbaNav4);
barbaNav4.position.set(10.7, -10.4, 0);
barbaNav4.scale.set(1, 1, 1);
//scene.add(barbaNav4);

var geometryConoNav5 = new THREE.ConeGeometry(1.7, 9.5, 32);
var materialConoNav5 = new THREE.MeshLambertMaterial({ color: 0xE6B800 });
var conoNav5 = new THREE.Mesh(geometryConoNav5, materialConoNav5);
conoNav5.position.set(0, -8.5, 0);
conoNav5.rotation.z = Math.PI;
conoNav5.scale.set(1, 1, 1);
//scene.add(conoNav5);

var geometryBaseNav5 = new THREE.CylinderGeometry(1.85, 1.95, 1.3, 24);
var materialBaseNav5 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var baseNav5 = new THREE.Mesh(geometryBaseNav5, materialBaseNav5);
baseNav5.position.set(0, -4.6, 0);
baseNav5.scale.set(1, 1, 1);
//scene.add(baseNav5);

var geometryPuntaNav5 = new THREE.TorusGeometry(0.35, 0.25, 12, 24);
var materialPuntaNav5 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var puntaNav5 = new THREE.Mesh(geometryPuntaNav5, materialPuntaNav5);
puntaNav5.position.set(0, -13.2, 0);
puntaNav5.rotation.x = Math.PI / 2;
puntaNav5.scale.set(1, 1, 1);
//scene.add(puntaNav5);

var geometryBarbaNav5 = new THREE.CylinderGeometry(0.2, 1.0, 6.0, 16);
var materialBarbaNav5 = new THREE.MeshLambertMaterial({ color: 0xD31A1A });
var barbaNav5 = new THREE.Mesh(geometryBarbaNav5, materialBarbaNav5);
barbaNav5.position.set(0, -16.2, 0);
barbaNav5.scale.set(1, 1, 1);
//scene.add(barbaNav5);

// CUERDA 
var geometryAroPi2 = new THREE.TorusGeometry(0.9, 0.12, 12, 24);
var materialAroPi2 = new THREE.MeshLambertMaterial({ color: 0xD2B48C });
var aroPi2 = new THREE.Mesh(geometryAroPi2, materialAroPi2);
aroPi2.position.set(0, 6.3, 0);
aroPi2.scale.set(1, 1, 1);
//scene.add(aroPi2);

var geometryCuerdaPi2 = new THREE.CylinderGeometry(0.1, 0.1, 8, 16);
var materialCuerdaPi2 = new THREE.MeshLambertMaterial({ color: 0xD2B48C });
var cuerdaPi2 = new THREE.Mesh(geometryCuerdaPi2, materialCuerdaPi2);
cuerdaPi2.position.set(0, 11.1, 0);
cuerdaPi2.scale.set(1, 1, 1);
//scene.add(cuerdaPi2);


const ESC00028 = new THREE.Group();
ESC00028.add(esferaPi2, copetePi2,
    estrellaVerde, estrellaDorada1, estrellaDorada2, centroEstrella,estrellaVerdeTras,
    estrellaDorada1Tras,estrellaDorada2Tras,centroEstrellaTras,conoNav1, baseNav1, puntaNav1, barbaNav1,
    conoNav2, baseNav2, puntaNav2, barbaNav2,
    conoNav3, baseNav3, puntaNav3, barbaNav3,
    conoNav4, baseNav4, puntaNav4, barbaNav4,
    conoNav5, baseNav5, puntaNav5, barbaNav5,
    aroPi2, cuerdaPi2);
ESC00028.position.set (x,y,z);
return ESC00028;
}