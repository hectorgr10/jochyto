import * as THREE from "../js/three.module.js";

export default function ESC00033({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶
// BASE 
var geometryBaseFar = new THREE.CylinderGeometry(1.5, 2.1, 0.9, 24);
var materialBaseFar = new THREE.MeshLambertMaterial({ color: 0x1B4D24 });
var baseFar = new THREE.Mesh(geometryBaseFar, materialBaseFar);
baseFar.position.set(0, 0.45, 0);

var geometryAroBaseFar = new THREE.TorusGeometry(1.55, 0.22, 12, 24);
var materialAroBaseFar = new THREE.MeshLambertMaterial({ color: 0xD4AF37 });
var aroBaseFar = new THREE.Mesh(geometryAroBaseFar, materialAroBaseFar);
aroBaseFar.position.set(0, 0.9, 0);
aroBaseFar.rotation.x = Math.PI / 2;

// POSTE
// Tramo 1 (blanco)
var geometryTramoFar1 = new THREE.CylinderGeometry(0.55, 0.55, 2.0, 20);
var materialTramoFar1 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var tramoFar1 = new THREE.Mesh(geometryTramoFar1, materialTramoFar1);
tramoFar1.position.set(0, 1.9, 0);

// Tramo 2 (rojo)
var geometryTramoFar2 = new THREE.CylinderGeometry(0.55, 0.55, 2.0, 20);
var materialTramoFar2 = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var tramoFar2 = new THREE.Mesh(geometryTramoFar2, materialTramoFar2);
tramoFar2.position.set(0, 3.9, 0);

// Tramo 3 (blanco)
var geometryTramoFar3 = new THREE.CylinderGeometry(0.55, 0.55, 2.0, 20);
var materialTramoFar3 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var tramoFar3 = new THREE.Mesh(geometryTramoFar3, materialTramoFar3);
tramoFar3.position.set(0, 5.9, 0);

// Tramo 4 (rojo)
var geometryTramoFar4 = new THREE.CylinderGeometry(0.55, 0.55, 2.0, 20);
var materialTramoFar4 = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var tramoFar4 = new THREE.Mesh(geometryTramoFar4, materialTramoFar4);
tramoFar4.position.set(0, 7.9, 0);

// Tramo 5 (blanco)
var geometryTramoFar5 = new THREE.CylinderGeometry(0.55, 0.55, 2.0, 20);
var materialTramoFar5 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var tramoFar5 = new THREE.Mesh(geometryTramoFar5, materialTramoFar5);
tramoFar5.position.set(0, 9.9, 0);

// Tramo 6 (rojo)
var geometryTramoFar6 = new THREE.CylinderGeometry(0.55, 0.55, 2.0, 20);
var materialTramoFar6 = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var tramoFar6 = new THREE.Mesh(geometryTramoFar6, materialTramoFar6);
tramoFar6.position.set(0, 11.9, 0);

// GANCHO 
// Arco curvo rojo
var geometryGanchoFar1 = new THREE.TorusGeometry(2.0, 0.55, 16, 32, Math.PI);
var materialGanchoFar1 = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var ganchoFar1 = new THREE.Mesh(geometryGanchoFar1, materialGanchoFar1);
ganchoFar1.position.set(2.0, 12.9, 0);

// Franja blanca intermedia en el gancho
var geometryGanchoFar2 = new THREE.TorusGeometry(2.0, 0.57, 16, 24, 0.8);
var materialGanchoFar2 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var ganchoFar2 = new THREE.Mesh(geometryGanchoFar2, materialGanchoFar2);
ganchoFar2.position.set(2.0, 12.9, 0);
ganchoFar2.rotation.z = 1.15;

// Punta redondeada blanca del bastón
var geometryPuntaFar = new THREE.SphereGeometry(0.55, 16, 16);
var materialPuntaFar = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var puntaFar = new THREE.Mesh(geometryPuntaFar, materialPuntaFar);
puntaFar.position.set(4.0, 12.9, 0);

// MOÑO 
var geometryNudoFar = new THREE.SphereGeometry(0.45, 16, 16);
var materialNudoFar = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var nudoFar = new THREE.Mesh(geometryNudoFar, materialNudoFar);
nudoFar.position.set(0, 11.2, 0.65);

var geometryLazoFar1 = new THREE.ConeGeometry(0.65, 1.3, 12);
var materialLazoFar1 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var lazoFar1 = new THREE.Mesh(geometryLazoFar1, materialLazoFar1);
lazoFar1.position.set(-0.75, 11.2, 0.65);
lazoFar1.rotation.z = -Math.PI / 2;

var geometryLazoFar2 = new THREE.ConeGeometry(0.65, 1.3, 12);
var materialLazoFar2 = new THREE.MeshLambertMaterial({ color: 0x1E8F1E });
var lazoFar2 = new THREE.Mesh(geometryLazoFar2, materialLazoFar2);
lazoFar2.position.set(0.75, 11.2, 0.65);
lazoFar2.rotation.z = Math.PI / 2;

// Cadena/gancho de sujeción
var geometryCadenaFar = new THREE.CylinderGeometry(0.08, 0.08, 1.1, 10);
var materialCadenaFar = new THREE.MeshLambertMaterial({ color: 0x1C1C1C });
var cadenaFar = new THREE.Mesh(geometryCadenaFar, materialCadenaFar);
cadenaFar.position.set(4.0, 11.9, 0);

// Techo del farol
var geometryTechoFar = new THREE.ConeGeometry(1.35, 1.1, 6);
var materialTechoFar = new THREE.MeshLambertMaterial({ color: 0x1C1C1C });
var techoFar = new THREE.Mesh(geometryTechoFar, materialTechoFar);
techoFar.position.set(4.0, 10.9, 0);

// Remate dorado superior del farol
var geometryRemateFar = new THREE.SphereGeometry(0.22, 12, 12);
var materialRemateFar = new THREE.MeshLambertMaterial({ color: 0xD4AF37 });
var remateFar = new THREE.Mesh(geometryRemateFar, materialRemateFar);
remateFar.position.set(4.0, 11.5, 0);

// Cristal / núcleo luminoso del farol
var geometryCristalFar = new THREE.CylinderGeometry(0.95, 0.72, 1.7, 6);
var materialCristalFar = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var cristalFar = new THREE.Mesh(geometryCristalFar, materialCristalFar);
cristalFar.position.set(4.0, 9.5, 0);

// Base inferior del farol
var geometryFondoFar = new THREE.CylinderGeometry(0.78, 0.45, 0.45, 6);
var materialFondoFar = new THREE.MeshLambertMaterial({ color: 0x1C1C1C });
var fondoFar = new THREE.Mesh(geometryFondoFar, materialFondoFar);
fondoFar.position.set(4.0, 8.45, 0);

var faroBaston = new THREE.Group();
faroBaston.add(baseFar,aroBaseFar,tramoFar1,tramoFar2,tramoFar3,tramoFar4,tramoFar5,tramoFar6,ganchoFar1,
    ganchoFar2,puntaFar,nudoFar,lazoFar1,lazoFar2,cadenaFar,techoFar,remateFar,cristalFar,fondoFar);

faroBaston.position.set(0, 0, 0);
//scene.add(faroBaston);

const ESC00033 = new THREE.Group();
ESC00033.add(faroBaston);
ESC00033.position.set (x,y,z);
return ESC00033;
}