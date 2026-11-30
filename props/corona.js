import * as THREE from "../js/three.module.js";

export default function ESC00012({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶
//  BASE 

var geometryBaseCorona = new THREE.TorusGeometry(1.0, 0.28, 16, 32);
var materialBaseCorona = new THREE.MeshLambertMaterial({ color: 0x0F5257 }); // Verde follaje pino
var baseCorona = new THREE.Mesh(geometryBaseCorona, materialBaseCorona);
baseCorona.position.set(0, 0, 0);
//scene.add(baseCorona);

// MOÑO 

var geometryNudoMoño = new THREE.SphereGeometry(0.1, 16, 16);
var materialNudoMoño = new THREE.MeshLambertMaterial({ color: 0xFF1438 }); // Rojo navideño
var nudoMoño = new THREE.Mesh(geometryNudoMoño, materialNudoMoño);
nudoMoño.position.set(0, 1.0, 0.28);
//scene.add(nudoMoño);

var geometryLazoIzq = new THREE.BoxGeometry(0.4, 0.2, 0.08);
var materialLazoIzq = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var lazoIzq = new THREE.Mesh(geometryLazoIzq, materialLazoIzq);
lazoIzq.position.set(-0.25, 1.1, 0.28);
lazoIzq.rotation.z = 0.4;
//scene.add(lazoIzq);

var geometryLazoDer = new THREE.BoxGeometry(0.4, 0.2, 0.08);
var materialLazoDer = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var lazoDer = new THREE.Mesh(geometryLazoDer, materialLazoDer);
lazoDer.position.set(0.25, 1.1, 0.28);
lazoDer.rotation.z = -0.4;
//scene.add(lazoDer);

var geometryCintaIzq = new THREE.BoxGeometry(0.12, 0.45, 0.06);
var materialCintaIzq = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var cintaIzq = new THREE.Mesh(geometryCintaIzq, materialCintaIzq);
cintaIzq.position.set(-0.12, 0.72, 0.28);
cintaIzq.rotation.z = 0.25;
//scene.add(cintaIzq);

var geometryCintaDer = new THREE.BoxGeometry(0.12, 0.45, 0.06);
var materialCintaDer = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var cintaDer = new THREE.Mesh(geometryCintaDer, materialCintaDer);
cintaDer.position.set(0.12, 0.72, 0.28);
cintaDer.rotation.z = -0.25;
//scene.add(cintaDer);

var geometryListon = new THREE.BoxGeometry(0.06, 0.4, 0.04);
var materialListon = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var liston = new THREE.Mesh(geometryListon, materialListon);
liston.position.set(0, 1.3, 0.28);
//scene.add(liston);

// Esfera 
var geometryEsfera1 = new THREE.SphereGeometry(0.1, 16, 16);
var materialEsfera1 = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var esfera1 = new THREE.Mesh(geometryEsfera1, materialEsfera1);
esfera1.position.set(0, -0.98, 0.28);
//scene.add(esfera1);

var geometryEsfera2 = new THREE.SphereGeometry(0.09, 16, 16);
var materialEsfera2 = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var esfera2 = new THREE.Mesh(geometryEsfera2, materialEsfera2);
esfera2.position.set(-0.7, -0.7, 0.28);
//scene.add(esfera2);

var geometryEsfera3 = new THREE.SphereGeometry(0.09, 16, 16);
var materialEsfera3 = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var esfera3 = new THREE.Mesh(geometryEsfera3, materialEsfera3);
esfera3.position.set(0.7, -0.7, 0.28);
//scene.add(esfera3);

var geometryEsfera4 = new THREE.SphereGeometry(0.1, 16, 16);
var materialEsfera4 = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var esfera4 = new THREE.Mesh(geometryEsfera4, materialEsfera4);
esfera4.position.set(-0.98, 0, 0.28);
//scene.add(esfera4);

var geometryEsfera5 = new THREE.SphereGeometry(0.1, 16, 16);
var materialEsfera5 = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var esfera5 = new THREE.Mesh(geometryEsfera5, materialEsfera5);
esfera5.position.set(0.98, 0, 0.28);
//scene.add(esfera5);

var geometryEsfera6 = new THREE.SphereGeometry(0.09, 16, 16);
var materialEsfera6 = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var esfera6 = new THREE.Mesh(geometryEsfera6, materialEsfera6);
esfera6.position.set(-0.7, 0.7, 0.28);
//scene.add(esfera6);

var geometryEsfera7 = new THREE.SphereGeometry(0.09, 16, 16);
var materialEsfera7 = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var esfera7 = new THREE.Mesh(geometryEsfera7, materialEsfera7);
esfera7.position.set(0.7, 0.7, 0.28);
//scene.add(esfera7);


const ESC00012 = new THREE.Group();
ESC00012.add(baseCorona,nudoMoño,lazoIzq,lazoDer,cintaIzq,cintaDer,liston,esfera1,esfera2,esfera3,
    esfera4,esfera5,esfera6,esfera7);
ESC00012.position.set (x,y,z);
return ESC00012;

}