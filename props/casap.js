import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function ESC00024({x=0,y=0,z=0} = {}) {
//OBJETOS  ✏️✏️✏️✏️  🪶
// 1. BASE
var geoPiso = new THREE.CylinderGeometry(5, 5, 0.1, 32);
var matPiso = new THREE.MeshLambertMaterial({ color: 0xD7CCC8 });
var piso = new THREE.Mesh(geoPiso, matPiso);
piso.position.set(0, -0.05, 0);

// EDIFICIO 

// Cuerpo domo inferior
var geoCuerpoPrincipal = new THREE.SphereGeometry(2.5, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
var matCuerpoPrincipal = new THREE.MeshLambertMaterial({ color: 0x8D6E63 });
var cuerpoPrincipal = new THREE.Mesh(geoCuerpoPrincipal, matCuerpoPrincipal);
cuerpoPrincipal.position.set(0, 0, 0);
cuerpoPrincipal.scale.set(1.4, 0.9, 1.4);

// Domo blanco superior
var geoDomoSuperior = new THREE.SphereGeometry(1.2, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
var matDomoSuperior = new THREE.MeshLambertMaterial({ color: 0xECEFF1 });
var domoSuperior = new THREE.Mesh(geoDomoSuperior, matDomoSuperior);
domoSuperior.position.set(0, 1.7, 0);
domoSuperior.scale.set(1.1, 0.55, 1.1);

// PUERTA
var geoTunelPuerta = new THREE.CylinderGeometry(0.5, 0.5, 0.9, 16, 1);
var matTunelPuerta = new THREE.MeshLambertMaterial({ color: 0x8D6E63 });
var tunelPuerta = new THREE.Mesh(geoTunelPuerta, matTunelPuerta);
tunelPuerta.position.set(0, 0.4, 3.2);
tunelPuerta.rotation.set(0, Math.PI / 2, 0);

// Marco exterior 
var geoMarcoAcceso = new THREE.BoxGeometry(0.6, 0.8, 0.1);
var matMarcoAcceso = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var marcoAcceso = new THREE.Mesh(geoMarcoAcceso, matMarcoAcceso);
marcoAcceso.position.set(0, 0.4, 3.7);

// Hueco
var geoPuertaFrontal = new THREE.BoxGeometry(0.45, 0.7, 0.05);
var matPuertaFrontal = new THREE.MeshLambertMaterial({ color: 0x3E2723 });
var puertaFrontal = new THREE.Mesh(geoPuertaFrontal, matPuertaFrontal);
puertaFrontal.position.set(0, 0.35, 3.75);

// VENTANAS
var geoVentanaSup1 = new THREE.BoxGeometry(0.4, 0.25, 0.1);
var matVentanaSup1 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var ventanaSup1 = new THREE.Mesh(geoVentanaSup1, matVentanaSup1);
ventanaSup1.position.set(0, 1.6, 2.7);
ventanaSup1.rotation.set(-0.2, 0, 0);

var geoVentanaSup2 = new THREE.BoxGeometry(0.4, 0.25, 0.1);
var matVentanaSup2 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var ventanaSup2 = new THREE.Mesh(geoVentanaSup2, matVentanaSup2);
ventanaSup2.position.set(-0.9, 1.55, 2.5);
ventanaSup2.rotation.set(-0.2, -0.4, 0);

var geoVentanaSup3 = new THREE.BoxGeometry(0.4, 0.25, 0.1);
var matVentanaSup3 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var ventanaSup3 = new THREE.Mesh(geoVentanaSup3, matVentanaSup3);
ventanaSup3.position.set(0.9, 1.55, 2.5);
ventanaSup3.rotation.set(-0.2, 0.4, 0);

// PANELES 
var geoPanelInf1 = new THREE.BoxGeometry(0.5, 0.4, 0.1);
var matPanelInf1 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var panelInf1 = new THREE.Mesh(geoPanelInf1, matPanelInf1);
panelInf1.position.set(-2.2, 0.6, 2.2);
panelInf1.rotation.set(0, -0.8, 0);

var geoPanelInf2 = new THREE.BoxGeometry(0.5, 0.4, 0.1);
var matPanelInf2 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var panelInf2 = new THREE.Mesh(geoPanelInf2, matPanelInf2);
panelInf2.position.set(1.6, 0.6, 2.9);
panelInf2.rotation.set(0, 0.5, 0);

var geoPanelInf3 = new THREE.BoxGeometry(0.5, 0.4, 0.1);
var matPanelInf3 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var panelInf3 = new THREE.Mesh(geoPanelInf3, matPanelInf3);
panelInf3.position.set(2.5, 0.6, 2.1);
panelInf3.rotation.set(0, 0.8, 0);

// TORRES 
var geoCuerpoTorreIzq = new THREE.CylinderGeometry(0.35, 0.35, 1.4, 16);
var matCuerpoTorreIzq = new THREE.MeshLambertMaterial({ color: 0x795548 });
var cuerpoTorreIzq = new THREE.Mesh(geoCuerpoTorreIzq, matCuerpoTorreIzq);
cuerpoTorreIzq.position.set(-2.2, 1.4, -0.2);

var geoCupulaTorreIzq = new THREE.SphereGeometry(0.36, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
var matCupulaTorreIzq = new THREE.MeshLambertMaterial({ color: 0xECEFF1 });
var cupulaTorreIzq = new THREE.Mesh(geoCupulaTorreIzq, matCupulaTorreIzq);
cupulaTorreIzq.position.set(-2.2, 2.1, -0.2);
cupulaTorreIzq.scale.set(1, 1.2, 1);

var geoCuerpoTorreDer = new THREE.CylinderGeometry(0.38, 0.38, 1.8, 16);
var matCuerpoTorreDer = new THREE.MeshLambertMaterial({ color: 0x6D4C41 });
var cuerpoTorreDer = new THREE.Mesh(geoCuerpoTorreDer, matCuerpoTorreDer);
cuerpoTorreDer.position.set(1.2, 1.9, -0.8);

var geoCupulaTorreDer = new THREE.SphereGeometry(0.39, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
var matCupulaTorreDer = new THREE.MeshLambertMaterial({ color: 0xECEFF1 });
var cupulaTorreDer = new THREE.Mesh(geoCupulaTorreDer, matCupulaTorreDer);
cupulaTorreDer.position.set(1.2, 2.8, -0.8);
cupulaTorreDer.scale.set(1, 1.2, 1);

var geoVentanaTorre1 = new THREE.BoxGeometry(0.18, 0.25, 0.05);
var matVentanaTorre1 = new THREE.MeshLambertMaterial({ color: 0x29B6F6 });
var ventanaTorre1 = new THREE.Mesh(geoVentanaTorre1, matVentanaTorre1);
ventanaTorre1.position.set(1.2, 2.4, -0.4);

var geoVentanaTorre2 = new THREE.BoxGeometry(0.18, 0.25, 0.05);
var matVentanaTorre2 = new THREE.MeshLambertMaterial({ color: 0x29B6F6 });
var ventanaTorre2 = new THREE.Mesh(geoVentanaTorre2, matVentanaTorre2);
ventanaTorre2.position.set(1.2, 2.0, -0.4);

// ARBUSTOS 
var geoArbusto1 = new THREE.SphereGeometry(0.2, 10, 10);
var matArbusto1 = new THREE.MeshLambertMaterial({ color: 0x4CAF50 });
var arbusto1 = new THREE.Mesh(geoArbusto1, matArbusto1);
arbusto1.position.set(-1.0, 0.12, 3.4);

var geoArbusto2 = new THREE.SphereGeometry(0.25, 10, 10);
var matArbusto2 = new THREE.MeshLambertMaterial({ color: 0x2E7D32 });
var arbusto2 = new THREE.Mesh(geoArbusto2, matArbusto2);
arbusto2.position.set(1.0, 0.15, 3.4);

// Palmera Izquierda 
var geoTroncoPalmera1 = new THREE.CylinderGeometry(0.06, 0.08, 1.2, 8);
var matTroncoPalmera1 = new THREE.MeshLambertMaterial({ color: 0x5D4037 });
var troncoPalmera1 = new THREE.Mesh(geoTroncoPalmera1, matTroncoPalmera1);
troncoPalmera1.position.set(-2.5, 0.6, 3.2);
troncoPalmera1.rotation.set(0.1, 0, -0.15);

// Hojas 
var geoHoja1 = new THREE.ConeGeometry(0.25, 0.7, 5);
var matHoja1 = new THREE.MeshLambertMaterial({ color: 0x2E7D32 });
var hoja1 = new THREE.Mesh(geoHoja1, matHoja1);
hoja1.position.set(-2.6, 1.15, 3.2);
hoja1.rotation.set(1.2, 0, 0);

var geoHoja2 = new THREE.ConeGeometry(0.25, 0.7, 5);
var matHoja2 = new THREE.MeshLambertMaterial({ color: 0x2E7D32 });
var hoja2 = new THREE.Mesh(geoHoja2, matHoja2);
hoja2.position.set(-2.4, 1.15, 3.2);
hoja2.rotation.set(-1.2, 0, 0);

// Palmera Derecha 
var geoTroncoPalmera2 = new THREE.CylinderGeometry(0.06, 0.08, 1.3, 8);
var matTroncoPalmera2 = new THREE.MeshLambertMaterial({ color: 0x5D4037 });
var troncoPalmera2 = new THREE.Mesh(geoTroncoPalmera2, matTroncoPalmera2);
troncoPalmera2.position.set(2.3, 0.65, 3.1);
troncoPalmera2.rotation.set(0.05, 0, 0.1);

var geoCopaPalmera2 = new THREE.SphereGeometry(0.35, 8, 8);
var matCopaPalmera2 = new THREE.MeshLambertMaterial({ color: 0x388E3C });
var copaPalmera2 = new THREE.Mesh(geoCopaPalmera2, matCopaPalmera2);
copaPalmera2.position.set(2.32, 1.25, 3.1);
copaPalmera2.scale.set(1.3, 0.5, 1.3);

// Casa anexa
var geoAnexo1 = new THREE.SphereGeometry(0.7, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
var matAnexo1 = new THREE.MeshLambertMaterial({ color: 0x8D6E63 });
var anexo1 = new THREE.Mesh(geoAnexo1, matAnexo1);
anexo1.position.set(3.4, 0, 0.5);
anexo1.scale.set(1.2, 0.85, 1.2);

var geoTechoAnexo1 = new THREE.SphereGeometry(0.4, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
var matTechoAnexo1 = new THREE.MeshLambertMaterial({ color: 0xE0E0E0 });
var techoAnexo1 = new THREE.Mesh(geoTechoAnexo1, matTechoAnexo1);
techoAnexo1.position.set(3.4, 0.55, 0.5);

var geoAnexo2 = new THREE.SphereGeometry(0.5, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
var matAnexo2 = new THREE.MeshLambertMaterial({ color: 0x795548 });
var anexo2 = new THREE.Mesh(geoAnexo2, matAnexo2);
anexo2.position.set(3.0, 0, -1.0);
anexo2.scale.set(1.1, 0.8, 1.1);


var casaCapsula = new THREE.Group();
casaCapsula.add(
    piso, cuerpoPrincipal, domoSuperior, tunelPuerta, marcoAcceso, puertaFrontal,
    ventanaSup1, ventanaSup2, ventanaSup3, panelInf1, panelInf2, panelInf3,
    cuerpoTorreIzq, cupulaTorreIzq, cuerpoTorreDer, cupulaTorreDer, ventanaTorre1, ventanaTorre2,
    arbusto1, arbusto2, troncoPalmera1, hoja1, hoja2, troncoPalmera2, copaPalmera2,
    anexo1, techoAnexo1, anexo2
);
casaCapsula.position.set(0, 0, 0);
//scene.add(casaCapsula);

const ESC00024 = new THREE.Group();
    ESC00024.add(casaCapsula );
    ESC00024.position.set(x, y, z);

    return ESC00024;
}