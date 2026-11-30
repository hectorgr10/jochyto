import * as THREE from "../js/three.module.js";

export default function ESC0003({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶


var geometry = new THREE.CylinderGeometry(0.5, 1, 1, 25);
var material = new THREE.MeshLambertMaterial({color:0x453401, side: THREE.DoubleSide});
var tronco = new THREE.Mesh(geometry,material);
//scene.add(tronco);
tronco.position.set(0,1,0);

var geometry1 = new THREE.CylinderGeometry(1, 1.5, 0.5, 10);
var material1 = new THREE.MeshLambertMaterial({color:0x046611, side: THREE.DoubleSide});
var hoja = new THREE.Mesh(geometry1,material1);
//scene.add(hoja);
hoja.position.set(0,1.5,0);

var geometry1 = new THREE.CylinderGeometry(0.8, 1.3, 0.5, 15);
var material1 = new THREE.MeshLambertMaterial({color:0x046611, side: THREE.DoubleSide});
var hoja1 = new THREE.Mesh(geometry1,material1);
//scene.add(hoja1);
hoja1.position.set(0,2,0);

var geometry1 = new THREE.CylinderGeometry(0.5, 1, 0.5, 10);
var material1 = new THREE.MeshLambertMaterial({color:0x046611, side: THREE.DoubleSide});
var hoja2 = new THREE.Mesh(geometry1,material1);
//scene.add(hoja2);
hoja2.position.set(0,2.5,0);

var geometry1 = new THREE.ConeGeometry(0.8, 0.75, 15);
var material1 = new THREE.MeshLambertMaterial({color:0x046611, side: THREE.DoubleSide});
var hoja3 = new THREE.Mesh(geometry1,material1);
//scene.add(hoja3);
hoja3.position.set(0,3,0);

//estrella

var geometry1 = new THREE.CylinderGeometry(0.18, 0.18, 0.2, 5);
var material1 = new THREE.MeshLambertMaterial({color:0xFBFF00});
var centro = new THREE.Mesh(geometry1, material1);
//scene.add(centro);
centro.position.set(0, 3.5, 0);
centro.rotation.x = Math.PI / 2;

var geometry1 = new THREE.ConeGeometry(0.1, 0.3, 20);
var material1 = new THREE.MeshLambertMaterial({color:0xFBFF00, side: THREE.DoubleSide});
var punta = new THREE.Mesh(geometry1,material1);
//scene.add(punta);
punta.position.set(0,3.8,0);

var geometry1 = new THREE.ConeGeometry(0.1, 0.3, 20);
var material1 = new THREE.MeshLambertMaterial({color:0xFBFF00, side: THREE.DoubleSide});
var punta1 = new THREE.Mesh(geometry1,material1);
//scene.add(punta1);
punta1.position.set(0.25,3.6,0);
punta1.rotation.z = -1.26;

var geometry1 = new THREE.ConeGeometry(0.1, 0.3, 20);
var material1 = new THREE.MeshLambertMaterial({color:0xFBFF00, side: THREE.DoubleSide});
var punta2 = new THREE.Mesh(geometry1,material1);
//scene.add(punta2);
punta2.position.set(-0.25,3.6,0);
punta2.rotation.z = 1.26;

var geometry1 = new THREE.ConeGeometry(0.1, 0.3, 20);
var material1 = new THREE.MeshLambertMaterial({color:0xFBFF00, side: THREE.DoubleSide});
var punta3 = new THREE.Mesh(geometry1,material1);
//scene.add(punta3);
punta3.position.set(0.17,3.3,0);
punta3.rotation.z =  -2.51;

var geometry1 = new THREE.ConeGeometry(0.1, 0.3, 20);
var material1 = new THREE.MeshLambertMaterial({color:0xFBFF00, side: THREE.DoubleSide});
var punta4 = new THREE.Mesh(geometry1,material1);
//scene.add(punta4);
punta4.position.set(-0.17,3.3,0);
punta4.rotation.z =  2.51;


// ESFERAS DEL NIVEL INFERIOR

var gEsfera1 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera1 = new THREE.MeshLambertMaterial({color:0xFF0000});
var esfera1 = new THREE.Mesh(gEsfera1,mEsfera1);
//scene.add(esfera1);
esfera1.position.set(-1.1,1.5,0.8);

var gEsfera2 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera2 = new THREE.MeshLambertMaterial({color:0xFFFF00});
var esfera2 = new THREE.Mesh(gEsfera2,mEsfera2);
//scene.add(esfera2);
esfera2.position.set(0.9,1.5,1.0);

var gEsfera3 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera3 = new THREE.MeshLambertMaterial({color:0x800080});
var esfera3 = new THREE.Mesh(gEsfera3,mEsfera3);
//scene.add(esfera3);
esfera3.position.set(0.7,1.5,-1.0);

var gEsfera4 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera4 = new THREE.MeshLambertMaterial({color:0x0000FF});
var esfera4 = new THREE.Mesh(gEsfera4,mEsfera4);
//scene.add(esfera4);
esfera4.position.set(-0.9,1.5,-0.9);


// ESFERAS DEL NIVEL MEDIO

var gEsfera5 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera5 = new THREE.MeshLambertMaterial({color:0xFFFF00});
var esfera5 = new THREE.Mesh(gEsfera5,mEsfera5);
//scene.add(esfera5);
esfera5.position.set(-0.9,2,0.5);

var gEsfera6 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera6 = new THREE.MeshLambertMaterial({color:0xFF0000});
var esfera6 = new THREE.Mesh(gEsfera6,mEsfera6);
//scene.add(esfera6);
esfera6.position.set(0.8,2,0.7);

var gEsfera7 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera7 = new THREE.MeshLambertMaterial({color:0x0000FF});
var esfera7 = new THREE.Mesh(gEsfera7,mEsfera7);
//scene.add(esfera7);
esfera7.position.set(0.7,2,-0.7);

var gEsfera8 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera8 = new THREE.MeshLambertMaterial({color:0x800080});
var esfera8 = new THREE.Mesh(gEsfera8,mEsfera8);
//scene.add(esfera8);
esfera8.position.set(-0.6,2,-0.8);


// ESFERAS DEL NIVEL SUPERIOR

var gEsfera9 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera9 = new THREE.MeshLambertMaterial({color:0x800080});
var esfera9 = new THREE.Mesh(gEsfera9,mEsfera9);
//scene.add(esfera9);
esfera9.position.set(-0.5,2.5,0.4);

var gEsfera10 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera10 = new THREE.MeshLambertMaterial({color:0x0000FF});
var esfera10 = new THREE.Mesh(gEsfera10,mEsfera10);
//scene.add(esfera10);
esfera10.position.set(0.45,2.5,0.45);

var gEsfera11 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera11 = new THREE.MeshLambertMaterial({color:0xFF0000});
var esfera11 = new THREE.Mesh(gEsfera11,mEsfera11);
//scene.add(esfera11);
esfera11.position.set(0.4,2.5,-0.5);

var gEsfera12 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera12 = new THREE.MeshLambertMaterial({color:0xFFFF00});
var esfera12 = new THREE.Mesh(gEsfera12,mEsfera12);
//scene.add(esfera12);
esfera12.position.set(-0.4,2.5,-0.5);


// ESFERAS DE LA PUNTA SUPERIOR

var gEsfera13 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera13 = new THREE.MeshLambertMaterial({color:0xFF0000});
var esfera13 = new THREE.Mesh(gEsfera13,mEsfera13);
//scene.add(esfera13);
esfera13.position.set(-0.25,2.9,0.25);

var gEsfera14 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera14 = new THREE.MeshLambertMaterial({color:0x800080});
var esfera14 = new THREE.Mesh(gEsfera14,mEsfera14);
//scene.add(esfera14);
esfera14.position.set(0.25,2.9,0.3);

var gEsfera15 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera15 = new THREE.MeshLambertMaterial({color:0xFFFF00});
var esfera15 = new THREE.Mesh(gEsfera15,mEsfera15);
//scene.add(esfera15);
esfera15.position.set(0.3,2.9,-0.25);

var gEsfera16 = new THREE.SphereGeometry(0.15, 16, 16);
var mEsfera16 = new THREE.MeshLambertMaterial({color:0x0000FF});
var esfera16 = new THREE.Mesh(gEsfera16,mEsfera16);
//scene.add(esfera16);
esfera16.position.set(-0.3,2.9,-0.3);

// LUCES AZUL CLARO 

var geoLuz1 = new THREE.OctahedronGeometry(0.12);
var matLuz1 = new THREE.MeshLambertMaterial({color:0x87CEFA, transparent:true, opacity:0.85});
var luz1 = new THREE.Mesh(geoLuz1,matLuz1);
//scene.add(luz1);
luz1.position.set(0.0, 1.45, 1.5);

var geoLuz2 = new THREE.OctahedronGeometry(0.12);
var matLuz2 = new THREE.MeshLambertMaterial({color:0x87CEFA, transparent:true, opacity:0.85});
var luz2 = new THREE.Mesh(geoLuz2,matLuz2);
//scene.add(luz2);
luz2.position.set(-1.4, 1.45, -0.6);

var geoLuz3 = new THREE.OctahedronGeometry(0.12);
var matLuz3 = new THREE.MeshLambertMaterial({color:0x87CEFA, transparent:true, opacity:0.85});
var luz3 = new THREE.Mesh(geoLuz3,matLuz3);
//scene.add(luz3);
luz3.position.set(1.1, 1.95, -0.3);

var geoLuz4 = new THREE.OctahedronGeometry(0.12);
var matLuz4 = new THREE.MeshLambertMaterial({color:0x87CEFA, transparent:true, opacity:0.85});
var luz4 = new THREE.Mesh(geoLuz4,matLuz4);
//scene.add(luz4);
luz4.position.set(-0.3, 1.95, 1.1);

var geoLuz5 = new THREE.OctahedronGeometry(0.12);
var matLuz5 = new THREE.MeshLambertMaterial({color:0x87CEFA, transparent:true, opacity:0.85});
var luz5 = new THREE.Mesh(geoLuz5,matLuz5);
//scene.add(luz5);
luz5.position.set(0.8, 2.45, -0.4);

var geoLuz6 = new THREE.OctahedronGeometry(0.12);
var matLuz6 = new THREE.MeshLambertMaterial({color:0x87CEFA, transparent:true, opacity:0.85});
var luz6 = new THREE.Mesh(geoLuz6,matLuz6);
//scene.add(luz6);
luz6.position.set(-0.8, 2.45, -0.3);

var geoLuz7 = new THREE.OctahedronGeometry(0.12);
var matLuz7 = new THREE.MeshLambertMaterial({color:0x87CEFA, transparent:true, opacity:0.85});
var luz7 = new THREE.Mesh(geoLuz7,matLuz7);
//scene.add(luz7);
luz7.position.set(0.5, 2.85, 0.5);

var geoLuz8 = new THREE.OctahedronGeometry(0.12);
var matLuz8 = new THREE.MeshLambertMaterial({color:0x87CEFA, transparent:true, opacity:0.85});
var luz8 = new THREE.Mesh(geoLuz8,matLuz8);
//scene.add(luz8);
luz8.position.set(-0.5, 2.85, -0.3);

const ESC0003 = new THREE.Group();
ESC0003.add(tronco,hoja,hoja1,hoja2,hoja3,centro,punta,punta1,punta2,punta3,punta4,esfera1,esfera2,esfera3,esfera4,esfera5,esfera6,esfera7,esfera8,esfera9,esfera10,esfera11,esfera12,esfera13,esfera14,esfera15,esfera16,
    luz1,luz2,luz3,luz4,luz5,luz6,luz7.luz8);
ESC0003.position.set (x,y,z);
return ESC0003;
}