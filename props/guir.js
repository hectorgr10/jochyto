import * as THREE from "../js/three.module.js";

export default function ESC00031({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

// FOLLAJE 
var geometryOvaloGui1 = new THREE.SphereGeometry(2.0, 24, 24);
var materialOvaloGui1 = new THREE.MeshLambertMaterial({ color: 0x1E5627 });
var ovaloGui1 = new THREE.Mesh(geometryOvaloGui1, materialOvaloGui1);
ovaloGui1.position.set(-9.2, 0.1, 0);
ovaloGui1.scale.set(1.6, 0.9, 1.0);

var geometryOvaloGui2 = new THREE.SphereGeometry(2.1, 24, 24);
var materialOvaloGui2 = new THREE.MeshLambertMaterial({ color: 0x246A31 });
var ovaloGui2 = new THREE.Mesh(geometryOvaloGui2, materialOvaloGui2);
ovaloGui2.position.set(-7.2, 0.45, 0.25);
ovaloGui2.rotation.z = 0.12;
ovaloGui2.scale.set(1.75, 1.05, 1.15);

var geometryOvaloGui3 = new THREE.SphereGeometry(2.0, 24, 24);
var materialOvaloGui3 = new THREE.MeshLambertMaterial({ color: 0x2E7D32 });
var ovaloGui3 = new THREE.Mesh(geometryOvaloGui3, materialOvaloGui3);
ovaloGui3.position.set(-5.0, -0.25, -0.2);
ovaloGui3.rotation.z = -0.10;
ovaloGui3.scale.set(1.7, 1.0, 1.1);

var geometryOvaloGui4 = new THREE.SphereGeometry(2.2, 24, 24);
var materialOvaloGui4 = new THREE.MeshLambertMaterial({ color: 0x1E5627 });
var ovaloGui4 = new THREE.Mesh(geometryOvaloGui4, materialOvaloGui4);
ovaloGui4.position.set(-2.6, 0.4, 0.2);
ovaloGui4.rotation.z = 0.08;
ovaloGui4.scale.set(1.8, 1.05, 1.2);

var geometryOvaloGui5 = new THREE.SphereGeometry(2.1, 24, 24);
var materialOvaloGui5 = new THREE.MeshLambertMaterial({ color: 0x388E3C });
var ovaloGui5 = new THREE.Mesh(geometryOvaloGui5, materialOvaloGui5);
ovaloGui5.position.set(-0.2, -0.15, 0.3);
ovaloGui5.rotation.z = -0.06;
ovaloGui5.scale.set(1.85, 1.0, 1.15);

var geometryOvaloGui6 = new THREE.SphereGeometry(2.2, 24, 24);
var materialOvaloGui6 = new THREE.MeshLambertMaterial({ color: 0x246A31 });
var ovaloGui6 = new THREE.Mesh(geometryOvaloGui6, materialOvaloGui6);
ovaloGui6.position.set(2.3, 0.45, -0.15);
ovaloGui6.rotation.z = 0.10;
ovaloGui6.scale.set(1.8, 1.05, 1.2);

var geometryOvaloGui7 = new THREE.SphereGeometry(2.0, 24, 24);
var materialOvaloGui7 = new THREE.MeshLambertMaterial({ color: 0x2E7D32 });
var ovaloGui7 = new THREE.Mesh(geometryOvaloGui7, materialOvaloGui7);
ovaloGui7.position.set(4.8, -0.2, 0.25);
ovaloGui7.rotation.z = -0.12;
ovaloGui7.scale.set(1.75, 1.0, 1.15);

var geometryOvaloGui8 = new THREE.SphereGeometry(2.1, 24, 24);
var materialOvaloGui8 = new THREE.MeshLambertMaterial({ color: 0x1E5627 });
var ovaloGui8 = new THREE.Mesh(geometryOvaloGui8, materialOvaloGui8);
ovaloGui8.position.set(7.2, 0.35, -0.1);
ovaloGui8.rotation.z = 0.09;
ovaloGui8.scale.set(1.7, 1.05, 1.1);

var geometryOvaloGui9 = new THREE.SphereGeometry(2.0, 24, 24);
var materialOvaloGui9 = new THREE.MeshLambertMaterial({ color: 0x246A31 });
var ovaloGui9 = new THREE.Mesh(geometryOvaloGui9, materialOvaloGui9);
ovaloGui9.position.set(9.3, -0.05, 0.1);
ovaloGui9.scale.set(1.6, 0.9, 1.0);

// FOQUITOS 
var geometryFocoGui1 = new THREE.SphereGeometry(0.28, 16, 16);
var materialFocoGui1 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui1 = new THREE.Mesh(geometryFocoGui1, materialFocoGui1);
focoGui1.position.set(-9.0, 0.5, 1.85);

var geometryFocoGui2 = new THREE.SphereGeometry(0.28, 16, 16);
var materialFocoGui2 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui2 = new THREE.Mesh(geometryFocoGui2, materialFocoGui2);
focoGui2.position.set(-6.4, -0.6, 2.15);

var geometryFocoGui3 = new THREE.SphereGeometry(0.28, 16, 16);
var materialFocoGui3 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui3 = new THREE.Mesh(geometryFocoGui3, materialFocoGui3);
focoGui3.position.set(-3.8, 0.8, 2.25);

var geometryFocoGui4 = new THREE.SphereGeometry(0.28, 16, 16);
var materialFocoGui4 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui4 = new THREE.Mesh(geometryFocoGui4, materialFocoGui4);
focoGui4.position.set(-1.1, -0.5, 2.35);

var geometryFocoGui5 = new THREE.SphereGeometry(0.28, 16, 16);
var materialFocoGui5 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui5 = new THREE.Mesh(geometryFocoGui5, materialFocoGui5);
focoGui5.position.set(1.6, 0.7, 2.35);

var geometryFocoGui6 = new THREE.SphereGeometry(0.28, 16, 16);
var materialFocoGui6 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui6 = new THREE.Mesh(geometryFocoGui6, materialFocoGui6);
focoGui6.position.set(4.3, -0.6, 2.25);

var geometryFocoGui7 = new THREE.SphereGeometry(0.28, 16, 16);
var materialFocoGui7 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui7 = new THREE.Mesh(geometryFocoGui7, materialFocoGui7);
focoGui7.position.set(6.9, 0.7, 2.15);

var geometryFocoGui8 = new THREE.SphereGeometry(0.28, 16, 16);
var materialFocoGui8 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui8 = new THREE.Mesh(geometryFocoGui8, materialFocoGui8);
focoGui8.position.set(9.2, -0.4, 1.9);

// ESFERAS 

var geometriaEsferaGui1 = new THREE.SphereGeometry(0.9, 32, 32);
var materialEsferaGui1 = new THREE.MeshBasicMaterial({ color: 0xD32F2F });
var mallaEsferaGui1 = new THREE.Mesh(geometriaEsferaGui1, materialEsferaGui1);
mallaEsferaGui1.position.set(-7.6, -2.3, 1.5);

var geometriaCasquilloGui1 = new THREE.CylinderGeometry(0.23, 0.32, 0.28, 16);
var materialCasquilloGui1 = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
var mallaCasquilloGui1 = new THREE.Mesh(geometriaCasquilloGui1, materialCasquilloGui1);
mallaCasquilloGui1.position.set(-7.6, -1.32, 1.5);

var geometriaArgollaGui1 = new THREE.TorusGeometry(0.14, 0.038, 16, 32);
var materialArgollaGui1 = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
var mallaArgollaGui1 = new THREE.Mesh(geometriaArgollaGui1, materialArgollaGui1);
mallaArgollaGui1.position.set(-7.6, -1.10, 1.5);
mallaArgollaGui1.rotation.x = Math.PI / 2;

var geometriaEsferaGui2 = new THREE.SphereGeometry(0.9, 32, 32);
var materialEsferaGui2 = new THREE.MeshBasicMaterial({ color: 0xD32F2F });
var mallaEsferaGui2 = new THREE.Mesh(geometriaEsferaGui2, materialEsferaGui2);
mallaEsferaGui2.position.set(-2.5, -2.3, 1.5);

var geometriaCasquilloGui2 = new THREE.CylinderGeometry(0.23, 0.32, 0.28, 16);
var materialCasquilloGui2 = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
var mallaCasquilloGui2 = new THREE.Mesh(geometriaCasquilloGui2, materialCasquilloGui2);
mallaCasquilloGui2.position.set(-2.5, -1.32, 1.5);

var geometriaArgollaGui2 = new THREE.TorusGeometry(0.14, 0.038, 16, 32);
var materialArgollaGui2 = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
var mallaArgollaGui2 = new THREE.Mesh(geometriaArgollaGui2, materialArgollaGui2);
mallaArgollaGui2.position.set(-2.5, -1.10, 1.5);
mallaArgollaGui2.rotation.x = Math.PI / 2;

var geometriaEsferaGui3 = new THREE.SphereGeometry(0.9, 32, 32);
var materialEsferaGui3 = new THREE.MeshBasicMaterial({ color: 0xD32F2F });
var mallaEsferaGui3 = new THREE.Mesh(geometriaEsferaGui3, materialEsferaGui3);
mallaEsferaGui3.position.set(2.6, -2.3, 1.5);

var geometriaCasquilloGui3 = new THREE.CylinderGeometry(0.23, 0.32, 0.28, 16);
var materialCasquilloGui3 = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
var mallaCasquilloGui3 = new THREE.Mesh(geometriaCasquilloGui3, materialCasquilloGui3);
mallaCasquilloGui3.position.set(2.6, -1.32, 1.5);

var geometriaArgollaGui3 = new THREE.TorusGeometry(0.14, 0.038, 16, 32);
var materialArgollaGui3 = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
var mallaArgollaGui3 = new THREE.Mesh(geometriaArgollaGui3, materialArgollaGui3);
mallaArgollaGui3.position.set(2.6, -1.10, 1.5);
mallaArgollaGui3.rotation.x = Math.PI / 2;

var geometriaEsferaGui4 = new THREE.SphereGeometry(0.9, 32, 32);
var materialEsferaGui4 = new THREE.MeshBasicMaterial({ color: 0xD32F2F });
var mallaEsferaGui4 = new THREE.Mesh(geometriaEsferaGui4, materialEsferaGui4);
mallaEsferaGui4.position.set(7.8, -2.3, 1.5);

var geometriaCasquilloGui4 = new THREE.CylinderGeometry(0.23, 0.32, 0.28, 16);
var materialCasquilloGui4 = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
var mallaCasquilloGui4 = new THREE.Mesh(geometriaCasquilloGui4, materialCasquilloGui4);
mallaCasquilloGui4.position.set(7.8, -1.32, 1.5);

var geometriaArgollaGui4 = new THREE.TorusGeometry(0.14, 0.038, 16, 32);
var materialArgollaGui4 = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
var mallaArgollaGui4 = new THREE.Mesh(geometriaArgollaGui4, materialArgollaGui4);
mallaArgollaGui4.position.set(7.8, -1.10, 1.5);
mallaArgollaGui4.rotation.x = Math.PI / 2;

var guirnalda = new THREE.Group();
guirnalda.add(
    ovaloGui1,
    ovaloGui2,
    ovaloGui3,
    ovaloGui4,
    ovaloGui5,
    ovaloGui6,
    ovaloGui7,
    ovaloGui8,
    ovaloGui9,
    focoGui1,
    focoGui2,
    focoGui3,
    focoGui4,
    focoGui5,
    focoGui6,
    focoGui7,
    focoGui8,
    mallaEsferaGui1,
    mallaCasquilloGui1,
    mallaArgollaGui1,
    mallaEsferaGui2,
    mallaCasquilloGui2,
    mallaArgollaGui2,
    mallaEsferaGui3,
    mallaCasquilloGui3,
    mallaArgollaGui3,
    mallaEsferaGui4,
    mallaCasquilloGui4,
    mallaArgollaGui4
);

guirnalda.position.set(0, 0, 0);
//scene.add(guirnalda);


const ESC00031 = new THREE.Group();
ESC00031.add(guirnalda);
ESC00031.position.set (x,y,z);
return ESC00031;
}