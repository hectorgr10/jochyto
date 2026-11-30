import * as THREE from "../js/three.module.js";

export default function ESC00020({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

// Caja 
var geoCajaVerde = new THREE.BoxGeometry(1.4, 1.0, 1.4);
var matCajaVerde = new THREE.MeshLambertMaterial({ color: 0x00C4F5 });
var cajaVerde = new THREE.Mesh(geoCajaVerde, matCajaVerde);
cajaVerde.position.set(0, 0.5, 0);

// Cinta horizonta
var geoCintaVerdeH = new THREE.BoxGeometry(1.44, 1.02, 0.22);
var matCintaRoja = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var cintaVerdeH = new THREE.Mesh(geoCintaVerdeH, matCintaRoja);
cintaVerdeH.position.set(0, 0.5, 0);

// Cinta transversa
var geoCintaVerdeV = new THREE.BoxGeometry(0.22, 1.02, 1.44);
var cintaVerdeV = new THREE.Mesh(geoCintaVerdeV, matCintaRoja);
cintaVerdeV.position.set(0, 0.5, 0);

// Nudo 
var geoNudoRojo = new THREE.SphereGeometry(0.16, 16, 16);
var nudoRojo = new THREE.Mesh(geoNudoRojo, matCintaRoja);
nudoRojo.position.set(0, 1.05, 0);
nudoRojo.scale.set(1.1, 0.8, 1.1);

// Oreja 
var geoOrejaRojo1 = new THREE.ConeGeometry(0.28, 0.6, 16);
var orejaRojo1 = new THREE.Mesh(geoOrejaRojo1, matCintaRoja);
orejaRojo1.position.set(-0.3, 1.15, 0);
orejaRojo1.scale.set(0.6, 1.0, 0.4);
orejaRojo1.rotation.z = Math.PI / 2.5;

var geoOrejaRojo2 = new THREE.ConeGeometry(0.28, 0.6, 16);
var orejaRojo2 = new THREE.Mesh(geoOrejaRojo2, matCintaRoja);
orejaRojo2.position.set(0.3, 1.15, 0);
orejaRojo2.scale.set(0.6, 1.0, 0.4);
orejaRojo2.rotation.z = -Math.PI / 2.5;

var geoOrejaRojo3 = new THREE.ConeGeometry(0.28, 0.6, 16);
var orejaRojo3 = new THREE.Mesh(geoOrejaRojo3, matCintaRoja);
orejaRojo3.position.set(0, 1.15, 0.3);
orejaRojo3.scale.set(0.4, 1.0, 0.6);
orejaRojo3.rotation.x = -Math.PI / 2.5;

var geoOrejaRojo4 = new THREE.ConeGeometry(0.28, 0.6, 16);
var orejaRojo4 = new THREE.Mesh(geoOrejaRojo4, matCintaRoja);
orejaRojo4.position.set(0, 1.15, -0.3);
orejaRojo4.scale.set(0.4, 1.0, 0.6);
orejaRojo4.rotation.x = Math.PI / 2.5;

var regaloVerde = new THREE.Group();
regaloVerde.add( cajaVerde,cintaVerdeH,cintaVerdeV, nudoRojo, orejaRojo1, orejaRojo2, orejaRojo3, orejaRojo4);

regaloVerde.position.set(0, 0, 0);
//scene.add(regaloVerde);

const ESC00020 = new THREE.Group();
ESC00020.add(regaloVerde);
ESC00020.position.set (x,y,z);
return ESC00020;

}