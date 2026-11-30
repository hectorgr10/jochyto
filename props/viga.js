import * as THREE from "../js/three.module.js";

export default function ESC00032({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

// TRONCOS 
var geometryVigaHorGui1 = new THREE.BoxGeometry(28, 2.0, 2.2);
var materialVigaHorGui1 = new THREE.MeshLambertMaterial({ color: 0x3E2315 });
var vigaHorGui1 = new THREE.Mesh(geometryVigaHorGui1, materialVigaHorGui1);
vigaHorGui1.position.set(0, 0, 5.5);

var geometryVigaHorGui2 = new THREE.BoxGeometry(28, 2.0, 2.2);
var materialVigaHorGui2 = new THREE.MeshLambertMaterial({ color: 0x3E2315 });
var vigaHorGui2 = new THREE.Mesh(geometryVigaHorGui2, materialVigaHorGui2);
vigaHorGui2.position.set(0, 0, -5.5);

var geometryVigaTriGui1 = new THREE.BoxGeometry(2.0, 2.0, 8.2);
var materialVigaTriGui1 = new THREE.MeshLambertMaterial({ color: 0x3E2315 });
var vigaTriGui1 = new THREE.Mesh(geometryVigaTriGui1, materialVigaTriGui1);
vigaTriGui1.position.set(0, 3.3, 2.75);
vigaTriGui1.rotation.x = 0.85;

var geometryVigaTriGui2 = new THREE.BoxGeometry(2.0, 2.0, 8.2);
var materialVigaTriGui2 = new THREE.MeshLambertMaterial({ color: 0x3E2315 });
var vigaTriGui2 = new THREE.Mesh(geometryVigaTriGui2, materialVigaTriGui2);
vigaTriGui2.position.set(0, 3.3, -2.75);
vigaTriGui2.rotation.x = -0.85;

// GUIRNALDA 
var geometryOndaGui1A = new THREE.SphereGeometry(1.1, 20, 20);
var materialOndaGui1A = new THREE.MeshLambertMaterial({ color: 0x245233 });
var ondaGui1A = new THREE.Mesh(geometryOndaGui1A, materialOndaGui1A);
ondaGui1A.position.set(-12.2, 0.3, 6.85);
ondaGui1A.rotation.z = -1.1;
ondaGui1A.scale.set(1.6, 0.75, 0.85);

var geometryOndaGui1B = new THREE.SphereGeometry(1.0, 20, 20);
var materialOndaGui1B = new THREE.MeshLambertMaterial({ color: 0xDCE3DE });
var ondaGui1B = new THREE.Mesh(geometryOndaGui1B, materialOndaGui1B);
ondaGui1B.position.set(-11.4, -0.9, 6.95);
ondaGui1B.rotation.z = -0.75;
ondaGui1B.scale.set(1.5, 0.7, 0.8);

var geometryOndaGui1C = new THREE.SphereGeometry(1.15, 20, 20);
var materialOndaGui1C = new THREE.MeshLambertMaterial({ color: 0x2D613E });
var ondaGui1C = new THREE.Mesh(geometryOndaGui1C, materialOndaGui1C);
ondaGui1C.position.set(-9.8, -1.6, 7.0);
ondaGui1C.scale.set(1.75, 0.75, 0.85);

var geometryOndaGui1D = new THREE.SphereGeometry(1.0, 20, 20);
var materialOndaGui1D = new THREE.MeshLambertMaterial({ color: 0xE6ECE8 });
var ondaGui1D = new THREE.Mesh(geometryOndaGui1D, materialOndaGui1D);
ondaGui1D.position.set(-8.2, -0.9, 6.95);
ondaGui1D.rotation.z = 0.75;
ondaGui1D.scale.set(1.5, 0.7, 0.8);

var geometryOndaGui1E = new THREE.SphereGeometry(1.1, 20, 20);
var materialOndaGui1E = new THREE.MeshLambertMaterial({ color: 0x245233 });
var ondaGui1E = new THREE.Mesh(geometryOndaGui1E, materialOndaGui1E);
ondaGui1E.position.set(-7.3, 0.4, 6.8);
ondaGui1E.rotation.z = 1.1;
ondaGui1E.scale.set(1.6, 0.75, 0.85);

// --- ONDA 2 (Centro-Izquierda) ---
var geometryOndaGui2A = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui2A = new THREE.MeshLambertMaterial({ color: 0x2D613E });
var ondaGui2A = new THREE.Mesh(geometryOndaGui2A, materialOndaGui2A);
ondaGui2A.position.set(-5.8, -0.8, 6.9);
ondaGui2A.rotation.z = -0.65;
ondaGui2A.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui2B = new THREE.SphereGeometry(1.15, 20, 20);
var materialOndaGui2B = new THREE.MeshLambertMaterial({ color: 0xDCE3DE });
var ondaGui2B = new THREE.Mesh(geometryOndaGui2B, materialOndaGui2B);
ondaGui2B.position.set(-4.3, -1.45, 6.98);
ondaGui2B.scale.set(1.75, 0.75, 0.85);

var geometryOndaGui2C = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui2C = new THREE.MeshLambertMaterial({ color: 0x245233 });
var ondaGui2C = new THREE.Mesh(geometryOndaGui2C, materialOndaGui2C);
ondaGui2C.position.set(-2.8, -0.7, 6.92);
ondaGui2C.rotation.z = 0.75;
ondaGui2C.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui2D = new THREE.SphereGeometry(1.1, 20, 20);
var materialOndaGui2D = new THREE.MeshLambertMaterial({ color: 0xE6ECE8 });
var ondaGui2D = new THREE.Mesh(geometryOndaGui2D, materialOndaGui2D);
ondaGui2D.position.set(-1.8, 0.5, 6.75);
ondaGui2D.rotation.z = 1.05;
ondaGui2D.scale.set(1.6, 0.75, 0.85);

var geometryOndaGui3A = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui3A = new THREE.MeshLambertMaterial({ color: 0x245233 });
var ondaGui3A = new THREE.Mesh(geometryOndaGui3A, materialOndaGui3A);
ondaGui3A.position.set(0.3, -0.85, 6.9);
ondaGui3A.rotation.z = -0.65;
ondaGui3A.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui3B = new THREE.SphereGeometry(1.15, 20, 20);
var materialOndaGui3B = new THREE.MeshLambertMaterial({ color: 0xE6ECE8 });
var ondaGui3B = new THREE.Mesh(geometryOndaGui3B, materialOndaGui3B);
ondaGui3B.position.set(1.9, -1.5, 6.98);
ondaGui3B.scale.set(1.75, 0.75, 0.85);

var geometryOndaGui3C = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui3C = new THREE.MeshLambertMaterial({ color: 0x2D613E });
var ondaGui3C = new THREE.Mesh(geometryOndaGui3C, materialOndaGui3C);
ondaGui3C.position.set(3.5, -0.75, 6.92);
ondaGui3C.rotation.z = 0.75;
ondaGui3C.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui3D = new THREE.SphereGeometry(1.1, 20, 20);
var materialOndaGui3D = new THREE.MeshLambertMaterial({ color: 0xDCE3DE });
var ondaGui3D = new THREE.Mesh(geometryOndaGui3D, materialOndaGui3D);
ondaGui3D.position.set(4.5, 0.45, 6.75);
ondaGui3D.rotation.z = 1.05;
ondaGui3D.scale.set(1.6, 0.75, 0.85);

var geometryOndaGui4A = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui4A = new THREE.MeshLambertMaterial({ color: 0x2D613E });
var ondaGui4A = new THREE.Mesh(geometryOndaGui4A, materialOndaGui4A);
ondaGui4A.position.set(6.8, -0.95, 6.9);
ondaGui4A.rotation.z = -0.65;
ondaGui4A.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui4B = new THREE.SphereGeometry(1.15, 20, 20);
var materialOndaGui4B = new THREE.MeshLambertMaterial({ color: 0xDCE3DE });
var ondaGui4B = new THREE.Mesh(geometryOndaGui4B, materialOndaGui4B);
ondaGui4B.position.set(8.5, -1.55, 6.98);
ondaGui4B.scale.set(1.75, 0.75, 0.85);

var geometryOndaGui4C = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui4C = new THREE.MeshLambertMaterial({ color: 0x245233 });
var ondaGui4C = new THREE.Mesh(geometryOndaGui4C, materialOndaGui4C);
ondaGui4C.position.set(10.2, -0.85, 6.92);
ondaGui4C.rotation.z = 0.75;
ondaGui4C.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui4D = new THREE.SphereGeometry(1.1, 20, 20);
var materialOndaGui4D = new THREE.MeshLambertMaterial({ color: 0xE6ECE8 });
var ondaGui4D = new THREE.Mesh(geometryOndaGui4D, materialOndaGui4D);
ondaGui4D.position.set(11.3, 0.3, 6.8);
ondaGui4D.rotation.z = 1.05;
ondaGui4D.scale.set(1.6, 0.75, 0.85);

var geometryOndaGui5A = new THREE.SphereGeometry(1.1, 20, 20);
var materialOndaGui5A = new THREE.MeshLambertMaterial({ color: 0x245233 });
var ondaGui5A = new THREE.Mesh(geometryOndaGui5A, materialOndaGui5A);
ondaGui5A.position.set(-12.2, 0.3, -6.85);
ondaGui5A.rotation.z = -1.1;
ondaGui5A.scale.set(1.6, 0.75, 0.85);

var geometryOndaGui5B = new THREE.SphereGeometry(1.0, 20, 20);
var materialOndaGui5B = new THREE.MeshLambertMaterial({ color: 0xDCE3DE });
var ondaGui5B = new THREE.Mesh(geometryOndaGui5B, materialOndaGui5B);
ondaGui5B.position.set(-11.4, -0.9, -6.95);
ondaGui5B.rotation.z = -0.75;
ondaGui5B.scale.set(1.5, 0.7, 0.8);

var geometryOndaGui5C = new THREE.SphereGeometry(1.15, 20, 20);
var materialOndaGui5C = new THREE.MeshLambertMaterial({ color: 0x2D613E });
var ondaGui5C = new THREE.Mesh(geometryOndaGui5C, materialOndaGui5C);
ondaGui5C.position.set(-9.8, -1.6, -7.0);
ondaGui5C.scale.set(1.75, 0.75, 0.85);

var geometryOndaGui5D = new THREE.SphereGeometry(1.0, 20, 20);
var materialOndaGui5D = new THREE.MeshLambertMaterial({ color: 0xE6ECE8 });
var ondaGui5D = new THREE.Mesh(geometryOndaGui5D, materialOndaGui5D);
ondaGui5D.position.set(-8.2, -0.9, -6.95);
ondaGui5D.rotation.z = 0.75;
ondaGui5D.scale.set(1.5, 0.7, 0.8);

var geometryOndaGui5E = new THREE.SphereGeometry(1.1, 20, 20);
var materialOndaGui5E = new THREE.MeshLambertMaterial({ color: 0x245233 });
var ondaGui5E = new THREE.Mesh(geometryOndaGui5E, materialOndaGui5E);
ondaGui5E.position.set(-7.3, 0.4, -6.8);
ondaGui5E.rotation.z = 1.1;
ondaGui5E.scale.set(1.6, 0.75, 0.85);

var geometryOndaGui6A = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui6A = new THREE.MeshLambertMaterial({ color: 0x2D613E });
var ondaGui6A = new THREE.Mesh(geometryOndaGui6A, materialOndaGui6A);
ondaGui6A.position.set(-5.8, -0.8, -6.9);
ondaGui6A.rotation.z = -0.65;
ondaGui6A.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui6B = new THREE.SphereGeometry(1.15, 20, 20);
var materialOndaGui6B = new THREE.MeshLambertMaterial({ color: 0xDCE3DE });
var ondaGui6B = new THREE.Mesh(geometryOndaGui6B, materialOndaGui6B);
ondaGui6B.position.set(-4.3, -1.45, -6.98);
ondaGui6B.scale.set(1.75, 0.75, 0.85);

var geometryOndaGui6C = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui6C = new THREE.MeshLambertMaterial({ color: 0x245233 });
var ondaGui6C = new THREE.Mesh(geometryOndaGui6C, materialOndaGui6C);
ondaGui6C.position.set(-2.8, -0.7, -6.92);
ondaGui6C.rotation.z = 0.75;
ondaGui6C.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui6D = new THREE.SphereGeometry(1.1, 20, 20);
var materialOndaGui6D = new THREE.MeshLambertMaterial({ color: 0xE6ECE8 });
var ondaGui6D = new THREE.Mesh(geometryOndaGui6D, materialOndaGui6D);
ondaGui6D.position.set(-1.8, 0.5, -6.75);
ondaGui6D.rotation.z = 1.05;
ondaGui6D.scale.set(1.6, 0.75, 0.85);

var geometryOndaGui7A = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui7A = new THREE.MeshLambertMaterial({ color: 0x245233 });
var ondaGui7A = new THREE.Mesh(geometryOndaGui7A, materialOndaGui7A);
ondaGui7A.position.set(0.3, -0.85, -6.9);
ondaGui7A.rotation.z = -0.65;
ondaGui7A.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui7B = new THREE.SphereGeometry(1.15, 20, 20);
var materialOndaGui7B = new THREE.MeshLambertMaterial({ color: 0xE6ECE8 });
var ondaGui7B = new THREE.Mesh(geometryOndaGui7B, materialOndaGui7B);
ondaGui7B.position.set(1.9, -1.5, -6.98);
ondaGui7B.scale.set(1.75, 0.75, 0.85);

var geometryOndaGui7C = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui7C = new THREE.MeshLambertMaterial({ color: 0x2D613E });
var ondaGui7C = new THREE.Mesh(geometryOndaGui7C, materialOndaGui7C);
ondaGui7C.position.set(3.5, -0.75, -6.92);
ondaGui7C.rotation.z = 0.75;
ondaGui7C.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui7D = new THREE.SphereGeometry(1.1, 20, 20);
var materialOndaGui7D = new THREE.MeshLambertMaterial({ color: 0xDCE3DE });
var ondaGui7D = new THREE.Mesh(geometryOndaGui7D, materialOndaGui7D);
ondaGui7D.position.set(4.5, 0.45, -6.75);
ondaGui7D.rotation.z = 1.05;
ondaGui7D.scale.set(1.6, 0.75, 0.85);

var geometryOndaGui8A = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui8A = new THREE.MeshLambertMaterial({ color: 0x2D613E });
var ondaGui8A = new THREE.Mesh(geometryOndaGui8A, materialOndaGui8A);
ondaGui8A.position.set(6.8, -0.95, -6.9);
ondaGui8A.rotation.z = -0.65;
ondaGui8A.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui8B = new THREE.SphereGeometry(1.15, 20, 20);
var materialOndaGui8B = new THREE.MeshLambertMaterial({ color: 0xDCE3DE });
var ondaGui8B = new THREE.Mesh(geometryOndaGui8B, materialOndaGui8B);
ondaGui8B.position.set(8.5, -1.55, -6.98);
ondaGui8B.scale.set(1.75, 0.75, 0.85);

var geometryOndaGui8C = new THREE.SphereGeometry(1.05, 20, 20);
var materialOndaGui8C = new THREE.MeshLambertMaterial({ color: 0x245233 });
var ondaGui8C = new THREE.Mesh(geometryOndaGui8C, materialOndaGui8C);
ondaGui8C.position.set(10.2, -0.85, -6.92);
ondaGui8C.rotation.z = 0.75;
ondaGui8C.scale.set(1.55, 0.72, 0.82);

var geometryOndaGui8D = new THREE.SphereGeometry(1.1, 20, 20);
var materialOndaGui8D = new THREE.MeshLambertMaterial({ color: 0xE6ECE8 });
var ondaGui8D = new THREE.Mesh(geometryOndaGui8D, materialOndaGui8D);
ondaGui8D.position.set(11.3, 0.3, -6.8);
ondaGui8D.rotation.z = 1.05;
ondaGui8D.scale.set(1.6, 0.75, 0.85);

// FOQUITOS 
var geometryFocoGui1 = new THREE.SphereGeometry(0.18, 12, 12);
var materialFocoGui1 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui1 = new THREE.Mesh(geometryFocoGui1, materialFocoGui1);
focoGui1.position.set(-11.4, -0.9, 7.7);

var geometryFocoGui2 = new THREE.SphereGeometry(0.18, 12, 12);
var materialFocoGui2 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui2 = new THREE.Mesh(geometryFocoGui2, materialFocoGui2);
focoGui2.position.set(-9.8, -1.6, 7.8);

var geometryFocoGui3 = new THREE.SphereGeometry(0.18, 12, 12);
var materialFocoGui3 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui3 = new THREE.Mesh(geometryFocoGui3, materialFocoGui3);
focoGui3.position.set(-4.3, -1.45, 7.8);

var geometryFocoGui4 = new THREE.SphereGeometry(0.18, 12, 12);
var materialFocoGui4 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui4 = new THREE.Mesh(geometryFocoGui4, materialFocoGui4);
focoGui4.position.set(1.9, -1.5, 7.8);

var geometryFocoGui5 = new THREE.SphereGeometry(0.18, 12, 12);
var materialFocoGui5 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui5 = new THREE.Mesh(geometryFocoGui5, materialFocoGui5);
focoGui5.position.set(8.5, -1.55, 7.8);

// --- Luces Palo 2 ---
var geometryFocoGui6 = new THREE.SphereGeometry(0.18, 12, 12);
var materialFocoGui6 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui6 = new THREE.Mesh(geometryFocoGui6, materialFocoGui6);
focoGui6.position.set(-11.4, -0.9, -7.7);

var geometryFocoGui7 = new THREE.SphereGeometry(0.18, 12, 12);
var materialFocoGui7 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui7 = new THREE.Mesh(geometryFocoGui7, materialFocoGui7);
focoGui7.position.set(-9.8, -1.6, -7.8);

var geometryFocoGui8 = new THREE.SphereGeometry(0.18, 12, 12);
var materialFocoGui8 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui8 = new THREE.Mesh(geometryFocoGui8, materialFocoGui8);
focoGui8.position.set(-4.3, -1.45, -7.8);

var geometryFocoGui9 = new THREE.SphereGeometry(0.18, 12, 12);
var materialFocoGui9 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui9 = new THREE.Mesh(geometryFocoGui9, materialFocoGui9);
focoGui9.position.set(1.9, -1.5, -7.8);

var geometryFocoGui10 = new THREE.SphereGeometry(0.18, 12, 12);
var materialFocoGui10 = new THREE.MeshBasicMaterial({ color: 0xFFF59D });
var focoGui10 = new THREE.Mesh(geometryFocoGui10, materialFocoGui10);
focoGui10.position.set(8.5, -1.55, -7.8);

var vigaGuirnalda = new THREE.Group();
vigaGuirnalda.add(
    vigaHorGui1,
    vigaHorGui2,
    vigaTriGui1,
    vigaTriGui2,
    ondaGui1A,
    ondaGui1B,
    ondaGui1C,
    ondaGui1D,
    ondaGui1E,
    ondaGui2A,
    ondaGui2B,
    ondaGui2C,
    ondaGui2D,
    ondaGui3A,
    ondaGui3B,
    ondaGui3C,
    ondaGui3D,
    ondaGui4A,
    ondaGui4B,
    ondaGui4C,
    ondaGui4D,
    ondaGui5A,
    ondaGui5B,
    ondaGui5C,
    ondaGui5D,
    ondaGui5E,
    ondaGui6A,
    ondaGui6B,
    ondaGui6C,
    ondaGui6D,
    ondaGui7A,
    ondaGui7B,
    ondaGui7C,
    ondaGui7D,
    ondaGui8A,
    ondaGui8B,
    ondaGui8C,
    ondaGui8D,
    focoGui1,
    focoGui2,
    focoGui3,
    focoGui4,
    focoGui5,
    focoGui6,
    focoGui7,
    focoGui8,
    focoGui9,
    focoGui10
);

vigaGuirnalda.position.set(0, 0, 0);
//scene.add(vigaGuirnalda);

const ESC00032 = new THREE.Group();
ESC00032.add(vigaGuirnalda);
ESC00032.position.set (x,y,z);
return ESC00032;
}