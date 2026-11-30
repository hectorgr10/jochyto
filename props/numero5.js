import * as THREE from "../js/three.module.js";

export default function ESC0005({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶


// Cuerpo principal 
var geometryCopa = new THREE.SphereGeometry(0.6, 16, 16);
var materialGorra = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var copa = new THREE.Mesh(geometryCopa, materialGorra);
copa.scale.set(1.4, 0.55, 1.3); 
copa.position.set(0, 0.55, 0);
copa.rotation.x = 0.1;        
//scene.add(copa);

// Ala frontal 
var geometryVisera = new THREE.SphereGeometry(0.45, 16, 16);
var materialVisera = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var visera = new THREE.Mesh(geometryVisera, materialVisera);
visera.scale.set(1.45, 0.19, 1); 
visera.position.set(0, 0.42, 0.70); 
visera.rotation.x = -0.3;       
//scene.add(visera);

// Botón 
var geometryBoton = new THREE.CylinderGeometry(0.05, 0.05, 0.04, 8);
var materialBoton = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
var boton = new THREE.Mesh(geometryBoton, materialBoton);
boton.position.set(0, 0.90, -0.15); 
//scene.add(boton);

const ESC0005 = new THREE.Group();
ESC0005.add(copa,visera,boton);
ESC0005.position.set (x,y,z);
return ESC0005;

}