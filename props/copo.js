import * as THREE from "../js/three.module.js";

export default function ESC00018({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

// CENTRO 

var geoOval = new THREE.SphereGeometry(1, 16, 16);
var matCopo = new THREE.MeshLambertMaterial({ color: 0xE0F7FA });

var centroCopo = new THREE.Mesh(geoOval, matCopo);
centroCopo.position.set(0, 0, 0);
centroCopo.scale.set(0.25, 0.25, 0.08);

// BRAZOS PRINCIPALES 

var brazoH = new THREE.Mesh(geoOval, matCopo);
brazoH.position.set(0, 0, 0);
brazoH.scale.set(1.1, 0.18, 0.05); // Ancho aumentado

var brazoV = new THREE.Mesh(geoOval, matCopo);
brazoV.position.set(0, 0, 0);
brazoV.scale.set(0.18, 1.1, 0.05); // Ancho aumentado

var brazoD1 = new THREE.Mesh(geoOval, matCopo);
brazoD1.position.set(0, 0, 0);
brazoD1.scale.set(1.1, 0.18, 0.05); // Ancho aumentado
brazoD1.rotation.z = Math.PI / 4;

var brazoD2 = new THREE.Mesh(geoOval, matCopo);
brazoD2.position.set(0, 0, 0);
brazoD2.scale.set(1.1, 0.18, 0.05); // Ancho aumentado
brazoD2.rotation.z = -Math.PI / 4;

// RAMIFICACIONES EN LAS PUNTAS
var ramaSupIzq = new THREE.Mesh(geoOval, matCopo);
ramaSupIzq.position.set(-0.7, 0.7, 0);
ramaSupIzq.scale.set(0.2, 0.06, 0.05);
ramaSupIzq.rotation.z = Math.PI / 4;

var ramaSupDer = new THREE.Mesh(geoOval, matCopo);
ramaSupDer.position.set(0.7, 0.7, 0);
ramaSupDer.scale.set(0.2, 0.06, 0.05);
ramaSupDer.rotation.z = -Math.PI / 4;

var ramaInfIzq = new THREE.Mesh(geoOval, matCopo);
ramaInfIzq.position.set(-0.7, -0.7, 0);
ramaInfIzq.scale.set(0.2, 0.06, 0.05);
ramaInfIzq.rotation.z = -Math.PI / 4;

var ramaInfDer = new THREE.Mesh(geoOval, matCopo);
ramaInfDer.position.set(0.7, -0.7, 0);
ramaInfDer.scale.set(0.2, 0.06, 0.05);
ramaInfDer.rotation.z = Math.PI / 4;

// HILO 

var geoHilo = new THREE.CylinderGeometry(0.3, 0.02, 1.2, 8);
var matHilo = new THREE.MeshLambertMaterial({ color: 0xF5F527 });
var hiloColgante = new THREE.Mesh(geoHilo, matHilo);
hiloColgante.position.set(0, 1.6, 0);


var copoNieve = new THREE.Group();
copoNieve.add(centroCopo,brazoH,brazoV,brazoD1,brazoD2,ramaSupIzq,ramaSupDer,ramaInfIzq,ramaInfDer,hiloColgante);

copoNieve.position.set(0, 2, 0);
//scene.add(copoNieve);


const ESC00018 = new THREE.Group();
ESC00018.add(copoNieve);
ESC00018.position.set (x,y,z);
return ESC00018;

}