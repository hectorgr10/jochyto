import * as THREE from "../js/three.module.js";

export default function ESC0008({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

// PIERNA 
var geometryPierna = new THREE.CylinderGeometry(0.2, 0.17,0.85, 16);
var tex = new THREE.TextureLoader().load('assets/ali1.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var pierna = new THREE.Mesh(geometryPierna, material1);
pierna.position.set(0, 0.5, 0);
//scene.add(pierna);

// TALÓN 
var geometryBasePie = new THREE.CylinderGeometry(0.18, 0.16, 0.35, 16);
var tex = new THREE.TextureLoader().load('assets/ali1.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var basePie = new THREE.Mesh(geometryBasePie, material1);
basePie.position.set(0, 0.1, 0.1);
basePie.rotation.x = 1.5708; 
//scene.add(basePie);

var geometry = new THREE.SphereGeometry(0.18, 16, 16);
var tex = new THREE.TextureLoader().load('iassets/ali1.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var ta = new THREE.Mesh(geometry, material1);
ta.position.set(0, 0.12, -0.01);
ta.scale.set(0.9, 1, 1); 
//scene.add(ta);

// PUNTA DEL PIE 
var geometryPunta = new THREE.SphereGeometry(0.18, 16, 16);
var materialPunta = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var punta = new THREE.Mesh(geometryPunta, materialPunta);
punta.position.set(0, 0.1, 0.28);
punta.scale.set(0.9, 1, 1.1); 
//scene.add(punta);

//  BORDE
var geometryBorde = new THREE.CylinderGeometry(0.22, 0.22, 0.2, 16);
var materialBorde = new THREE.MeshLambertMaterial({ color: 0xFFFFFF }); 
var borde = new THREE.Mesh(geometryBorde, materialBorde);
borde.position.set(0, 0.98, 0);
//scene.add(borde);

// DETALLE 
var geometryAdorno = new THREE.SphereGeometry(0.05, 12, 12);
var materialAdorno = new THREE.MeshLambertMaterial({ color: 0xFFD700 }); 
var adorno = new THREE.Mesh(geometryAdorno, materialAdorno);
adorno.position.set(0, 0.9, 0.24);
//scene.add(adorno);

const ESC0008 = new THREE.Group();
ESC0008.add(pierna,basePie,ta,punta,borde,adorno);
ESC0008.position.set (x,y,z);
return ESC0008;

}