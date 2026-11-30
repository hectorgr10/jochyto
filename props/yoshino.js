import * as THREE from "../js/three.module.js";

export default function ESC00013({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶
// Cáscara 
var geoCascara = new THREE.SphereGeometry(1, 32, 32);
var matCascara = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var cascaraHuevo = new THREE.Mesh(geoCascara, matCascara);
cascaraHuevo.position.set(0, 0, 0);
cascaraHuevo.scale.set(1.2, 1.5, 1.2);

// Manchas 
var geoMancha1 = new THREE.SphereGeometry(1, 16, 16);
var matMancha1 = new THREE.MeshLambertMaterial({ color: 0x00A843 });
var mancha1 = new THREE.Mesh(geoMancha1, matMancha1);
mancha1.position.set(-0.85, 0.4, 0.45);
mancha1.scale.set(0.42, 0.41, 0.30);
mancha1.rotation.y = -0.6;

var geoMancha2 = new THREE.SphereGeometry(1, 16, 16);
var matMancha2 = new THREE.MeshLambertMaterial({ color: 0x00A843 });
var mancha2 = new THREE.Mesh(geoMancha2, matMancha2);
mancha2.position.set(0.85, 0.1, 0.25);
mancha2.scale.set(0.55, 0.55, 0.35);
mancha2.rotation.y = 0.6;

var geoMancha3 = new THREE.SphereGeometry(1, 16, 16);
var matMancha3 = new THREE.MeshLambertMaterial({ color: 0x00A843 });
var mancha3 = new THREE.Mesh(geoMancha3, matMancha3);
mancha3.position.set(0, -0.4, 0.9);
mancha3.scale.set(0.55, 0.55, 0.35);
mancha3.rotation.x = 0.5;

// Orificio 
 var geoBorde = new THREE.CylinderGeometry(0.7, 0.8, 0.2, 16);
    var matBorde = new THREE.MeshLambertMaterial({ color: 0xD4D4D4, side: THREE.DoubleSide });
    var bordeAbertura = new THREE.Mesh(geoBorde, matBorde);
    bordeAbertura.position.set(0, 1.05, 0.55);
    bordeAbertura.rotation.x = 0.75;

var Huevo = new THREE.Group();
Huevo.add(cascaraHuevo, mancha1, mancha2, mancha3, bordeAbertura);
//scene.add(Huevo);

// Cabeza
var geometriaCabeza = new THREE.SphereGeometry(1, 16, 16);
var materialCabeza = new THREE.MeshLambertMaterial({ color: 0x00A843 });
var cabezaBase = new THREE.Mesh(geometriaCabeza, materialCabeza);
cabezaBase.position.set(0, 1.1, 0.1);
cabezaBase.scale.set(0.45, 0.45, 0.45);

//  Hocico
var geometriaHocico = new THREE.SphereGeometry(1, 16, 16);
var materialHocico = new THREE.MeshLambertMaterial({ color: 0x00A843 });
var hocico = new THREE.Mesh(geometriaHocico, materialHocico);
hocico.position.set(0, 1.05, 0.55);
hocico.scale.set(0.45, 0.42, 0.5);

//  Cachetes
var geometriaCachete = new THREE.SphereGeometry(1, 16, 16);
var materialCachete = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var cachete = new THREE.Mesh(geometriaCachete, materialCachete);
cachete.position.set(0, 0.85, 0.3);
cachete.scale.set(0.5, 0.4, 0.45);

// Ojo Izquierdo
var geometriaOjoIzq = new THREE.SphereGeometry(1, 16, 16);
var materialOjoIzq = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var ojoIzquierdo = new THREE.Mesh(geometriaOjoIzq, materialOjoIzq);
ojoIzquierdo.position.set(-0.16, 1.4, 0.25);
ojoIzquierdo.scale.set(0.16, 0.32, 0.18);
ojoIzquierdo.rotation.z = -0.1;

// Ojo Derecho
var geometriaOjoDer = new THREE.SphereGeometry(1, 16, 16);
var materialOjoDer = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var ojoDerecho = new THREE.Mesh(geometriaOjoDer, materialOjoDer);
ojoDerecho.position.set(0.16, 1.4, 0.25);
ojoDerecho.scale.set(0.16, 0.32, 0.18);
ojoDerecho.rotation.z = 0.1;

// Pupila Izquierda
var geometriaPupilaIzq = new THREE.SphereGeometry(1, 16, 16);
var materialPupilaIzq = new THREE.MeshLambertMaterial({ color: 0x000000 });
var pupilaIzquierda = new THREE.Mesh(geometriaPupilaIzq, materialPupilaIzq);
pupilaIzquierda.position.set(-0.11, 1.38, 0.4);
pupilaIzquierda.scale.set(0.06, 0.18, 0.05);

// Pupila Derecha
var geometriaPupilaDer = new THREE.SphereGeometry(1, 16, 16);
var materialPupilaDer = new THREE.MeshLambertMaterial({ color: 0x000000 });
var pupilaDerecha = new THREE.Mesh(geometriaPupilaDer, materialPupilaDer);
pupilaDerecha.position.set(0.11, 1.38, 0.4);
pupilaDerecha.scale.set(0.06, 0.18, 0.05);

// Párpado Izquierdo
var geometriaParpadoIzq = new THREE.SphereGeometry(1, 16, 16);
var materialParpadoIzq = new THREE.MeshLambertMaterial({ color: 0x00A843 });
var parpadoIzquierdo = new THREE.Mesh(geometriaParpadoIzq, materialParpadoIzq);
parpadoIzquierdo.position.set(-0.17, 1.42, 0.2);
parpadoIzquierdo.scale.set(0.18, 0.34, 0.18);

// Párpado Derecho
var geometriaParpadoDer = new THREE.SphereGeometry(1, 16, 16);
var materialParpadoDer = new THREE.MeshLambertMaterial({ color: 0x00A843 });
var parpadoDerecho = new THREE.Mesh(geometriaParpadoDer, materialParpadoDer);
parpadoDerecho.position.set(0.17, 1.42, 0.2);
parpadoDerecho.scale.set(0.18, 0.34, 0.18);

// Cresta 1
var geometriaCresta1 = new THREE.SphereGeometry(1, 16, 16);
var materialCresta1 = new THREE.MeshLambertMaterial({ color: 0xFF6600 });
var cresta1 = new THREE.Mesh(geometriaCresta1, materialCresta1);
cresta1.position.set(0, 1.3, -0.25);
cresta1.scale.set(0.12, 0.18, 0.14);
cresta1.rotation.x = -0.4;

// Cresta 2
var geometriaCresta2 = new THREE.SphereGeometry(1, 16, 16);
var materialCresta2 = new THREE.MeshLambertMaterial({ color: 0xFF6600 });
var cresta2 = new THREE.Mesh(geometriaCresta2, materialCresta2);
cresta2.position.set(0, 1.0, -0.32);
cresta2.scale.set(0.12, 0.18, 0.14);
cresta2.rotation.x = -0.4;

// Base 
var geometryBaseGorro = new THREE.CylinderGeometry(0.52, 0.52, 0.3, 16);
var materialBaseGorro = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var baseGorro = new THREE.Mesh(geometryBaseGorro, materialBaseGorro);
baseGorro.position.set(0, 1.46, 0.05);
baseGorro.scale.set(0.5, 0.8, 0.5);

// Cuerpo 
var geometryCuerpoGorro = new THREE.ConeGeometry(0.5, 1.1, 16);
var materialCuerpoGorro = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var cuerpoGorro = new THREE.Mesh(geometryCuerpoGorro, materialCuerpoGorro);
cuerpoGorro.position.set(0, 1.9, 0.05);
cuerpoGorro.scale.set(0.45, 0.8, 0.45);

//  Pompón
var geometryPompon = new THREE.SphereGeometry(0.3, 16, 16);
var materialPompon = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var pompon = new THREE.Mesh(geometryPompon, materialPompon);
pompon.position.set(0, 2.3, 0.05); 
pompon.scale.set(0.4, 0.4, 0.4);


var CabezaYoshi = new THREE.Group();
CabezaYoshi.add(cabezaBase, hocico, cachete, ojoIzquierdo, ojoDerecho, pupilaIzquierda, pupilaDerecha,
      parpadoIzquierdo, parpadoDerecho,  cresta1, cresta2, baseGorro, cuerpoGorro, pompon);
//scene.add(CabezaYoshi);
CabezaYoshi.position.set(0, 0.4, 0.9); 
CabezaYoshi.rotation.x = -0.3;


const ESC00013 = new THREE.Group();
ESC00013.add(Huevo, CabezaYoshi);
ESC00013.position.set (x,y,z);
return ESC00013;

}
