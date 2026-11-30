import * as THREE from "../js/three.module.js";

export default function ESC00019({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶
//OBJETOS  ✏️✏️✏️✏️  🪶

// Caja 
var geoCajaRoja = new THREE.BoxGeometry(1.2, 1.2, 1.2);
var matCajaRoja = new THREE.MeshLambertMaterial({ color: 0xC62828 });
var cajaRoja = new THREE.Mesh(geoCajaRoja, matCajaRoja);
cajaRoja.position.set(0, 0.6, 0);

// Cinta horizontal
var geoCintaRojaH = new THREE.BoxGeometry(1.24, 1.22, 0.2);
var matCintaAmarilla = new THREE.MeshLambertMaterial({ color: 0xFBC02D });
var cintaRojaH = new THREE.Mesh(geoCintaRojaH, matCintaAmarilla);
cintaRojaH.position.set(0, 0.6, 0);

// Cinta transversa
var geoCintaRojaV = new THREE.BoxGeometry(0.2, 1.22, 1.24);
var cintaRojaV = new THREE.Mesh(geoCintaRojaV, matCintaAmarilla);
cintaRojaV.position.set(0, 0.6, 0);

// Nudo 
var geoNudoAmarillo = new THREE.SphereGeometry(0.14, 16, 16);
var nudoAmarillo = new THREE.Mesh(geoNudoAmarillo, matCintaAmarilla);
nudoAmarillo.position.set(0, 1.25, 0);
nudoAmarillo.scale.set(1.1, 0.8, 1.1);

// Oreja 
var geoOrejaAmarilla1 = new THREE.ConeGeometry(0.25, 0.55, 16);
var orejaAmarilla1 = new THREE.Mesh(geoOrejaAmarilla1, matCintaAmarilla);
orejaAmarilla1.position.set(-0.25, 1.35, 0);
orejaAmarilla1.scale.set(0.6, 1.0, 0.4);
orejaAmarilla1.rotation.z = Math.PI / 2.5;

var geoOrejaAmarilla2 = new THREE.ConeGeometry(0.25, 0.55, 16);
var orejaAmarilla2 = new THREE.Mesh(geoOrejaAmarilla2, matCintaAmarilla);
orejaAmarilla2.position.set(0.25, 1.35, 0);
orejaAmarilla2.scale.set(0.6, 1.0, 0.4);
orejaAmarilla2.rotation.z = -Math.PI / 2.5;

var geoOrejaAmarilla3 = new THREE.ConeGeometry(0.25, 0.55, 16);
var orejaAmarilla3 = new THREE.Mesh(geoOrejaAmarilla3, matCintaAmarilla);
orejaAmarilla3.position.set(0, 1.35, 0.25);
orejaAmarilla3.scale.set(0.4, 1.0, 0.6);
orejaAmarilla3.rotation.x = -Math.PI / 2.5;

var geoOrejaAmarilla4 = new THREE.ConeGeometry(0.25, 0.55, 16);
var orejaAmarilla4 = new THREE.Mesh(geoOrejaAmarilla4, matCintaAmarilla);
orejaAmarilla4.position.set(0, 1.35, -0.25);
orejaAmarilla4.scale.set(0.4, 1.0, 0.6);
orejaAmarilla4.rotation.x = Math.PI / 2.5;

var regaloRojo = new THREE.Group();
regaloRojo.add(cajaRoja, cintaRojaH,cintaRojaV,nudoAmarillo,orejaAmarilla1,orejaAmarilla2,orejaAmarilla3,orejaAmarilla4);

regaloRojo.position.set(0, 0, 0);
//scene.add(regaloRojo);

const ESC00019 = new THREE.Group();
ESC00019.add(regaloRojo);
ESC00019.position.set (x,y,z);
return ESC00019;

}