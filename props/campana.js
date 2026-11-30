import * as THREE from "../js/three.module.js";

export default function ESC00017({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶
// CAMPANA IZQUIERDA 

var geoCuerpoCampanaIzq = new THREE.CylinderGeometry(0.3, 0.9, 1.3, 16);
var matCuerpoCampanaIzq = new THREE.MeshLambertMaterial({ color: 0xFFB300 });
var cuerpoCampanaIzq = new THREE.Mesh(geoCuerpoCampanaIzq, matCuerpoCampanaIzq);
cuerpoCampanaIzq.position.set(0, -0.65, 0);

var geoCupulaIzq = new THREE.SphereGeometry(0.3, 16, 16);
var matCupulaIzq = new THREE.MeshLambertMaterial({ color: 0xFFB300 });
var cupulaIzq = new THREE.Mesh(geoCupulaIzq, matCupulaIzq);
cupulaIzq.position.set(0, 0, 0);

var geoBordeCampanaIzq = new THREE.TorusGeometry(0.9, 0.1, 16, 32);
var matBordeCampanaIzq = new THREE.MeshLambertMaterial({ color: 0xFFA000 });
var bordeCampanaIzq = new THREE.Mesh(geoBordeCampanaIzq, matBordeCampanaIzq);
bordeCampanaIzq.position.set(0, -1.3, 0);
bordeCampanaIzq.rotation.x = Math.PI / 2;

var geoBadajoIzq = new THREE.SphereGeometry(0.25, 16, 16);
var matBadajoIzq = new THREE.MeshLambertMaterial({ color: 0xFF8F00 });
var badajoIzq = new THREE.Mesh(geoBadajoIzq, matBadajoIzq);
badajoIzq.position.set(0, -1.35, 0);

var CampanaIzq = new THREE.Group();
CampanaIzq.add(cuerpoCampanaIzq, cupulaIzq, bordeCampanaIzq, badajoIzq);
CampanaIzq.position.set(-0.35, 0.2, 0);
CampanaIzq.rotation.z = -0.45;

// CAMPANA DERECHA 
var geoCuerpoCampanaDer = new THREE.CylinderGeometry(0.3, 0.9, 1.3, 16);
var matCuerpoCampanaDer = new THREE.MeshLambertMaterial({ color: 0xFFB300 });
var cuerpoCampanaDer = new THREE.Mesh(geoCuerpoCampanaDer, matCuerpoCampanaDer);
cuerpoCampanaDer.position.set(0, -0.65, 0);

var geoCupulaDer = new THREE.SphereGeometry(0.3, 16, 16);
var matCupulaDer = new THREE.MeshLambertMaterial({ color: 0xFFB300 });
var cupulaDer = new THREE.Mesh(geoCupulaDer, matCupulaDer);
cupulaDer.position.set(0, 0, 0);

var geoBordeCampanaDer = new THREE.TorusGeometry(0.9, 0.1, 16, 32);
var matBordeCampanaDer = new THREE.MeshLambertMaterial({ color: 0xFFA000 });
var bordeCampanaDer = new THREE.Mesh(geoBordeCampanaDer, matBordeCampanaDer);
bordeCampanaDer.position.set(0, -1.3, 0);
bordeCampanaDer.rotation.x = Math.PI / 2;

var geoBadajoDer = new THREE.SphereGeometry(0.25, 16, 16);
var matBadajoDer = new THREE.MeshLambertMaterial({ color: 0xFF8F00 });
var badajoDer = new THREE.Mesh(geoBadajoDer, matBadajoDer);
badajoDer.position.set(0, -1.35, 0);

var CampanaDer = new THREE.Group();
CampanaDer.add(cuerpoCampanaDer, cupulaDer, bordeCampanaDer, badajoDer);
CampanaDer.position.set(0.35, 0.2, 0);
CampanaDer.rotation.z = 0.45;


// MOÑO ROJO TRASERO
var geoNudoMoño = new THREE.SphereGeometry(0.22, 16, 16);
var matNudoMoño = new THREE.MeshLambertMaterial({ color: 0xC62828 });
var nudoMoño = new THREE.Mesh(geoNudoMoño, matNudoMoño);
nudoMoño.position.set(0, 0.35, 0.2);
nudoMoño.scale.set(1.1, 0.9, 0.8);

var geoOrejaIzqMoño = new THREE.ConeGeometry(0.55, 0.9, 16);
var matOrejaIzqMoño = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var orejaIzqMoño = new THREE.Mesh(geoOrejaIzqMoño, matOrejaIzqMoño);
orejaIzqMoño.position.set(-0.6, 0.45, 0.1);
orejaIzqMoño.scale.set(0.7, 1.0, 0.4);
orejaIzqMoño.rotation.z = Math.PI / 2.3;

var geoOrejaDerMoño = new THREE.ConeGeometry(0.55, 0.9, 16);
var matOrejaDerMoño = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var orejaDerMoño = new THREE.Mesh(geoOrejaDerMoño, matOrejaDerMoño);
orejaDerMoño.position.set(0.6, 0.45, 0.1);
orejaDerMoño.scale.set(0.7, 1.0, 0.4);
orejaDerMoño.rotation.z = -Math.PI / 2.3;

var Moño = new THREE.Group();
Moño.add(nudoMoño, orejaIzqMoño, orejaDerMoño);

//  HOJAS 
var geoHoja1 = new THREE.ConeGeometry(0.25, 0.7, 4);
var matHoja1 = new THREE.MeshLambertMaterial({ color: 0x1B5E20 });
var hoja1 = new THREE.Mesh(geoHoja1, matHoja1);
hoja1.position.set(0, 0.65, 0.3);
hoja1.scale.set(1.0, 1.0, 0.3);

var geoHoja2 = new THREE.ConeGeometry(0.25, 0.7, 4);
var matHoja2 = new THREE.MeshLambertMaterial({ color: 0x1B5E20 });
var hoja2 = new THREE.Mesh(geoHoja2, matHoja2);
hoja2.position.set(-0.35, 0.5, 0.3);
hoja2.scale.set(1.0, 1.0, 0.3);
hoja2.rotation.z = 0.6;

var geoHoja3 = new THREE.ConeGeometry(0.25, 0.7, 4);
var matHoja3 = new THREE.MeshLambertMaterial({ color: 0x1B5E20 });
var hoja3 = new THREE.Mesh(geoHoja3, matHoja3);
hoja3.position.set(0.35, 0.5, 0.3);
hoja3.scale.set(1.0, 1.0, 0.3);
hoja3.rotation.z = -0.6;

// Bayas 
var geoBaya = new THREE.SphereGeometry(0.08, 12, 12);
var matBaya = new THREE.MeshLambertMaterial({ color: 0xE53935 });
var baya1 = new THREE.Mesh(geoBaya, matBaya);
baya1.position.set(0, 0.4, 0.38);

var geoBaya = new THREE.SphereGeometry(0.08, 12, 12);
var matBaya = new THREE.MeshLambertMaterial({ color: 0xE53935 });
var baya2 = new THREE.Mesh(geoBaya, matBaya);
baya2.position.set(-0.09, 0.35, 0.38);

var geoBaya = new THREE.SphereGeometry(0.08, 12, 12);
var matBaya = new THREE.MeshLambertMaterial({ color: 0xE53935 });
var baya3 = new THREE.Mesh(geoBaya, matBaya);
baya3.position.set(0.09, 0.35, 0.38);

var geoBaya = new THREE.SphereGeometry(0.08, 12, 12);
var matBaya = new THREE.MeshLambertMaterial({ color: 0xE53935 });
var baya4 = new THREE.Mesh(geoBaya, matBaya);
baya4.position.set(0, 0.28, 0.38);

var geoBaya = new THREE.SphereGeometry(0.08, 12, 12);
var matBaya = new THREE.MeshLambertMaterial({ color: 0xE53935 });
var Hojas = new THREE.Group();
Hojas.add(hoja1, hoja2, hoja3, baya1, baya2, baya3, baya4);

var campanaNavi= new THREE.Group();
campanaNavi.add(
   CampanaIzq,CampanaDer,Moño,Hojas);
//scene.add(campanaNavi);

const ESC00017 = new THREE.Group();
ESC00017.add(campanaNavi);
ESC00017.position.set (x,y,z);
return ESC00017;

}