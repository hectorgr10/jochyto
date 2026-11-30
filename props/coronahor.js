import * as THREE from "../js/three.module.js";

export default function ESC00021({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶
//  BASE 
var geometryCoronaVerde = new THREE.TorusGeometry(0.3, 0.12, 16, 32);
var materialCoronaVerde = new THREE.MeshLambertMaterial({ color: 0x0A5C18 });
var coronaVerde = new THREE.Mesh(geometryCoronaVerde, materialCoronaVerde);
coronaVerde.rotation.x = Math.PI / 2;
coronaVerde.position.set(0, 0.9, 0.24);



var geometryCoronaSecundaria = new THREE.TorusGeometry(0.28, 0.1, 12, 24);
var materialCoronaSecundaria = new THREE.MeshLambertMaterial({ color: 0x1E7B27 });
var coronaSecundaria = new THREE.Mesh(geometryCoronaSecundaria, materialCoronaSecundaria);
coronaSecundaria.rotation.x = Math.PI / 2;
coronaSecundaria.rotation.y = 0.2;
coronaSecundaria.position.set(0, 0.93, 0.24);



// BAYAS 
var materialEsferaRoja = new THREE.MeshLambertMaterial({ color: 0xC41E3A });
var geometryAdorno = new THREE.SphereGeometry(0.05, 12, 12);
var bayaRoja1 = new THREE.Mesh(geometryAdorno, materialEsferaRoja);
bayaRoja1.position.set(0.26, 1.0, 0.36);
bayaRoja1.scale.set(0.9, 0.9, 0.9);


var materialEsferaRoja = new THREE.MeshLambertMaterial({ color: 0xC41E3A });
var geometryAdorno = new THREE.SphereGeometry(0.05, 12, 12);
var bayaRoja2 = new THREE.Mesh(geometryAdorno, materialEsferaRoja);
bayaRoja2.position.set(0.2, 0.99, 0.46);
bayaRoja2.scale.set(0.7, 1.5, 0.7);


var materialEsferaRoja = new THREE.MeshLambertMaterial({ color: 0xC41E3A });
var geometryAdorno = new THREE.SphereGeometry(0.05, 12, 12);
var bayaRoja3 = new THREE.Mesh(geometryAdorno, materialEsferaRoja);
bayaRoja3.position.set(0.3, 0.98, 0.26);
bayaRoja3.scale.set(0.8, 0.8, 0.8);


var materialEsferaRoja = new THREE.MeshLambertMaterial({ color: 0xC41E3A });
var geometryAdorno = new THREE.SphereGeometry(0.05, 12, 12);
var bayaRoja4 = new THREE.Mesh(geometryAdorno, materialEsferaRoja);
bayaRoja4.position.set(-0.24, 1.0, 0.09);
bayaRoja4.scale.set(0.85, 0.85, 0.85);


var materialEsferaRoja = new THREE.MeshLambertMaterial({ color: 0xC41E3A });
var geometryAdorno = new THREE.SphereGeometry(0.05, 12, 12);
var bayaRoja5 = new THREE.Mesh(geometryAdorno, materialEsferaRoja);
bayaRoja5.position.set(-0.18, 0.99, 0.02);
bayaRoja5.scale.set(0.75, 0.95, 0.75);



// ADORNOS DORADOS 
var materialEsferaDorada = new THREE.MeshLambertMaterial({ color: 0xFFD700 });
var geometryAdorno = new THREE.SphereGeometry(0.05, 12, 12);
var adornoDorado1 = new THREE.Mesh(geometryAdorno, materialEsferaDorada);
adornoDorado1.position.set(0.12, 1.01, 0.5);
adornoDorado1.scale.set(1.1, 1.1, 1.1);


var materialEsferaDorada = new THREE.MeshLambertMaterial({ color: 0xFFD700 });
var geometryAdorno = new THREE.SphereGeometry(0.05, 12, 12);
var adornoDorado2 = new THREE.Mesh(geometryAdorno, materialEsferaDorada);
adornoDorado2.position.set(-0.28, 1.0, 0.34);
adornoDorado2.scale.set(1.0, 1.0, 1.0);


var materialEsferaDorada = new THREE.MeshLambertMaterial({ color: 0xFFD700 });
var geometryAdorno = new THREE.SphereGeometry(0.05, 12, 12);
var adornoDorado3 = new THREE.Mesh(geometryAdorno, materialEsferaDorada);
adornoDorado3.position.set(0.0, 1.0, -0.06);
adornoDorado3.scale.set(1.05, 1.05, 1.05);


const ESC00021 = new THREE.Group();
ESC00021.add(coronaVerde,coronaSecundaria,bayaRoja1,bayaRoja2,bayaRoja3,bayaRoja4,bayaRoja5,adornoDorado1,adornoDorado2,adornoDorado3);
ESC00021.position.set (x,y,z);
return ESC00021;

}