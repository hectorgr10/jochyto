import * as THREE from "../js/three.module.js";

export default function ESC00016({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

// FUNDA

var geoFunda = new THREE.BoxGeometry(3.0, 3.0, 0.08);
var tex = new THREE.TextureLoader().load('assets/tay.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var funda = new THREE.Mesh(geoFunda, material1);
funda.position.set(0, 0, 0);
//scene.add(funda);

// DISCO 

var geoVinilo = new THREE.CylinderGeometry(1.4, 1.4, 0.02, 32);
var matVinilo = new THREE.MeshLambertMaterial({ color: 0x111111 });
var vinilo = new THREE.Mesh(geoVinilo, matVinilo);
vinilo.rotation.x = Math.PI / 2;

var geoEtiqueta = new THREE.CylinderGeometry(0.45, 0.45, 0.03, 32);
var matEtiqueta = new THREE.MeshLambertMaterial({ color: 0xFBC02D });
var etiquetaVinilo = new THREE.Mesh(geoEtiqueta, matEtiqueta);
etiquetaVinilo.rotation.x = Math.PI / 2;
etiquetaVinilo.position.set(0, 0, 0.015);

var geoAgujero = new THREE.CylinderGeometry(0.06, 0.06, 0.04, 16);
var matAgujero = new THREE.MeshLambertMaterial({ color: 0x000000 });
var agujeroVinilo = new THREE.Mesh(geoAgujero, matAgujero);
agujeroVinilo.rotation.x = Math.PI / 2;
agujeroVinilo.position.set(0, 0, 0.018);

var coVinilo = new THREE.Group();
coVinilo.add(vinilo, etiquetaVinilo, agujeroVinilo);
coVinilo.position.set(1.5, 0, -0.02);
//scene.add(coVinilo);

const ESC00016 = new THREE.Group();
ESC00016.add(coVinilo,funda);
ESC00016.position.set (x,y,z);
return ESC00016;

}