import * as THREE from "../js/three.module.js";

export default function ESC0002({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

//cuadro

var geometry1 = new THREE.BoxGeometry(1.5, 0.2, 2);
var tex = new THREE.TextureLoader().load('assets/im3.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var cu = new THREE.Mesh(geometry1, material1);
//scene.add(cu);
cu.position.set(0,0,0);

var geometry1 = new THREE.BoxGeometry(1.2, 1.2, 0.2);
var tex = new THREE.TextureLoader().load('assets/im3.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var cu1 = new THREE.Mesh(geometry1, material1);
//scene.add(cu1);
cu1.position.set(-0.15,0.7,0.9);

var geometry1 = new THREE.BoxGeometry(1.2, 1.2, 0.2);
var tex = new THREE.TextureLoader().load('assets/im3.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var cu2 = new THREE.Mesh(geometry1, material1);
//scene.add(cu2);
cu2.position.set(-0.15,0.7,-0.9);

var geometry1 = new THREE.BoxGeometry(0.2, 1.2, 1.9);
var tex = new THREE.TextureLoader().load('assets/im3.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var cu3 = new THREE.Mesh(geometry1, material1);
//scene.add(cu3);
cu3.position.set(-0.65,0.7,0);

var geometry1 = new THREE.BoxGeometry(1.2, 0.2, 2);
var tex = new THREE.TextureLoader().load('assets/im3.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var cu4 = new THREE.Mesh(geometry1, material1);
//scene.add(cu4);
cu4.position.set(-0.15,1.4,0);

//partee inferior

var geometry1 = new THREE.BoxGeometry(1.2, 0.2, 1);
var tex = new THREE.TextureLoader().load('assets/im3.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var pi = new THREE.Mesh(geometry1, material1);
//scene.add(pi);
pi.position.set(-0.15,0,1.5);

var geometry1 = new THREE.BoxGeometry(1.2, 1.4, 0.85);
var tex = new THREE.TextureLoader().load('assets/im.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var to = new THREE.Mesh(geometry1, material1);
//scene.add(to);
to.position.set(-0.15,0.8,1.425);

var geometry1 = new THREE.BoxGeometry(1.2, 0.2, 1);
var tex = new THREE.TextureLoader().load('assets/im3.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var pi1 = new THREE.Mesh(geometry1, material1);
//scene.add(pi1);
pi1.position.set(-0.15,0,-1.5);

var geometry1 = new THREE.BoxGeometry(1.2, 1.4, 0.85);
var tex = new THREE.TextureLoader().load('assets/im.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var to1 = new THREE.Mesh(geometry1, material1);
//scene.add(to1);
to1.position.set(-0.15,0.8,-1.425);

//parte superior
var geometry1 = new THREE.BoxGeometry(1.2, 2, 3.5);
var tex = new THREE.TextureLoader().load('assets/im.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var pa = new THREE.Mesh(geometry1, material1);
//scene.add(pa);
pa.position.set(-0.15,2.5,-0);

var geometry1 = new THREE.BoxGeometry(1.2, 0.5, 3);
var tex = new THREE.TextureLoader().load('assets/im.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var pa1 = new THREE.Mesh(geometry1, material1);
//scene.add(pa1);
pa1.position.set(-0.15,3.75,-0);

var geometry1 = new THREE.BoxGeometry(1.2, 1, 2.5);
var tex = new THREE.TextureLoader().load('assets/im.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var pa2 = new THREE.Mesh(geometry1, material1);
//scene.add(pa2);
pa2.position.set(-0.15,4.5,-0);

var geometry1 = new THREE.BoxGeometry(1.2, 1, 2);
var tex = new THREE.TextureLoader().load('assets/im.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var pa3 = new THREE.Mesh(geometry1, material1);
//scene.add(pa3);
pa3.position.set(-0.15,5.5,-0);

var geometry1 = new THREE.BoxGeometry(1.2, 4, 1.5);
var tex = new THREE.TextureLoader().load('assets/im.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var pa4 = new THREE.Mesh(geometry1, material1);
//scene.add(pa4);
pa4.position.set(-0.15,8,-0);

var geometry1 = new THREE.BoxGeometry(1.4, 0.3, 2);
var tex = new THREE.TextureLoader().load('assets/im3.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var pa5 = new THREE.Mesh(geometry1, material1);
//scene.add(pa5);
pa5.position.set(-0.11,10,-0);

//tabla

var geometry1 = new THREE.BoxGeometry(0.5, 0.35, 3);
var tex = new THREE.TextureLoader().load('assets/tyto1.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var es = new THREE.Mesh(geometry1, material1);
//scene.add(es);
es.position.set(0.7,1.6,0);

//pilares

var geometry1 = new THREE.BoxGeometry(0.35, 0.6, 0.3);
var tex = new THREE.TextureLoader().load('assets/tyto1.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var est = new THREE.Mesh(geometry1, material1);
//scene.add(est);
est.position.set(0.6,1.4,1.15);
est.rotation.z = Math.PI / -4;

var geometry1 = new THREE.BoxGeometry(0.41, 0.95, 0.33);
var tex = new THREE.TextureLoader().load('assets/im.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var esta = new THREE.Mesh(geometry1, material1);
//scene.add(esta);
esta.position.set(0.6,0.68,1.16);

var geometry1 = new THREE.BoxGeometry(0.47, 0.3, 0.45);
var tex = new THREE.TextureLoader().load('assets/im3.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var ba = new THREE.Mesh(geometry1, material1);
//scene.add(ba);
ba.position.set(0.6,0.05,1.16);

var geometry1 = new THREE.BoxGeometry(0.35, 0.6, 0.3);
var tex = new THREE.TextureLoader().load('assets/tyto1.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var est1 = new THREE.Mesh(geometry1, material1);
//scene.add(est1);
est1.position.set(0.6,1.4,-1.15);
est1.rotation.z = Math.PI / -4;

var geometry1 = new THREE.BoxGeometry(0.41, 0.95, 0.33);
var tex = new THREE.TextureLoader().load('assets/im.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var esta1 = new THREE.Mesh(geometry1, material1);
//scene.add(esta1);
esta1.position.set(0.6,0.68,-1.16);

var geometry1 = new THREE.BoxGeometry(0.47, 0.3, 0.45);
var tex = new THREE.TextureLoader().load('assets/im3.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var ba1 = new THREE.Mesh(geometry1, material1);
//scene.add(ba1);
ba1.position.set(0.6,0.05,-1.16);

//leña
// TRONCO 1
var geometry1 = new THREE.CylinderGeometry(0.08, 0.08, 0.8, 8);
var material1 = new THREE.MeshLambertMaterial({color:0x59300D});
var tronco1 = new THREE.Mesh(geometry1, material1);
//scene.add(tronco1);
tronco1.position.set(0,0.2,0);
tronco1.rotation.z = 1.57;
tronco1.scale.set(1.5,1.5,1.5);

// TRONCO 2
var geometry2 = new THREE.CylinderGeometry(0.08, 0.08, 0.8, 8);
var material2 = new THREE.MeshLambertMaterial({color:0x754018});
var tronco2 = new THREE.Mesh(geometry2, material2);
//scene.add(tronco2);
tronco2.position.set(0,0.2,0);
tronco2.rotation.set(3.14, -2, 1.57);
tronco2.scale.set(1.5,1.5,1.5);


// TRONCO 3
var geometry3 = new THREE.CylinderGeometry(0.08, 0.08, 0.8, 8);
var material3 = new THREE.MeshLambertMaterial({color:0x59300D});
var tronco3 = new THREE.Mesh(geometry3, material3);
//scene.add(tronco3);
tronco3.rotation.set(3.14, 2, 1.57);
tronco3.position.set(0,0.2,0);
tronco3.scale.set(1.5,1.5,1.5);
// LLAMA PRINCIPAL
var geometry4 = new THREE.ConeGeometry(0.22, 0.9, 8);
var material4 = new THREE.MeshLambertMaterial({color:0xFF4500});
var llama1 = new THREE.Mesh(geometry4, material4);
//scene.add(llama1);
llama1.position.set(0,0.65,0);

// LLAMA AMARILLA
var geometry5 = new THREE.ConeGeometry(0.16, 0.7, 8);
var material5 = new THREE.MeshLambertMaterial({color:0xFFD700});
var llama2 = new THREE.Mesh(geometry5, material5);
//scene.add(llama2);
llama2.position.set(0,0.55,0.08);

// LLAMA NARANJA
var geometry6 = new THREE.ConeGeometry(0.17, 0.3, 8);
var material6 = new THREE.MeshLambertMaterial({color:0xFF8C00});
var llama3 = new THREE.Mesh(geometry6, material6);
//scene.add(llama3);
llama3.position.set(0.15,0.397,0);
llama3.rotation.z = -0.2;

// LLAMA 4
var geometry10 = new THREE.ConeGeometry(0.15, 0.65, 8);
var material10 = new THREE.MeshLambertMaterial({color:0xFF3300});
var llama4 = new THREE.Mesh(geometry10, material10);
//scene.add(llama4);
llama4.position.set(-0.15,0.55,0);
llama4.rotation.z = 0.2;

// LLAMA 5
var geometry11 = new THREE.ConeGeometry(0.13, 0.4, 8);
var material11 = new THREE.MeshLambertMaterial({color:0xFFD700});
var llama5 = new THREE.Mesh(geometry11, material11);
//scene.add(llama5);
llama5.position.set(0,0.42,-0.15);
llama5.rotation.x = 0.2;

// LLAMA 6
var geometry12 = new THREE.ConeGeometry(0.14, 0.5, 8);
var material12 = new THREE.MeshLambertMaterial({color:0xFF8C00});
var llama6 = new THREE.Mesh(geometry12, material12);
//scene.add(llama6);
llama6.position.set(0.12,0.5,0.15);
llama6.rotation.z = -0.3;

// LLAMA 7
var geometry13 = new THREE.ConeGeometry(0.12, 0.3, 8);
var material13 = new THREE.MeshLambertMaterial({color:0xFF4500});
var llama7 = new THREE.Mesh(geometry13, material13);
//scene.add(llama7);
llama7.position.set(-0.12,0.5,-0.15);
llama7.rotation.z = 0.3;

const ESC0002 = new THREE.Group();
ESC0002.add(cu,cu2,cu3,cu4,pi,pi1,to,to1,pa,pa1,pa2,pa3,pa4,pa5,es,est,est1,esta,esta1,ba,ba1,tronco1,tronco2,tronco3,llama1,llama2,llama3,llama4,llama5,llama6,llama7);
ESC0002.position.set (x,y,z);
return ESC0002;
}