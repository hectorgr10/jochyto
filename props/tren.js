import * as THREE from "../js/three.module.js";

export default function ESC00025({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

// 1. VÍAS 

var geoRiel1 = new THREE.TorusGeometry(3.5, 0.05, 16, 64);
var matRiel1 = new THREE.MeshLambertMaterial({ color: 0x9E9E9E });
var rielExterior = new THREE.Mesh(geoRiel1, matRiel1);
rielExterior.rotation.x = Math.PI / 2;
rielExterior.position.set(0, 0.08, 0);

var geoRiel2 = new THREE.TorusGeometry(3.0, 0.05, 16, 64);
var matRiel2 = new THREE.MeshLambertMaterial({ color: 0x9E9E9E });
var rielInterior = new THREE.Mesh(geoRiel2, matRiel2);
rielInterior.rotation.x = Math.PI / 2;
rielInterior.position.set(0, 0.08, 0);

var geoDurmiente = new THREE.BoxGeometry(1, 1, 1);
var matDurmiente = new THREE.MeshLambertMaterial({ color: 0xBDBDBD });

var durmiente1 = new THREE.Mesh(geoDurmiente, matDurmiente);
durmiente1.position.set(3.25, 0.02, 0);
durmiente1.scale.set(0.9, 0.04, 0.2);

var durmiente2 = new THREE.Mesh(geoDurmiente, matDurmiente);
durmiente2.position.set(-3.25, 0.02, 0);
durmiente2.scale.set(0.9, 0.04, 0.2);

var durmiente3 = new THREE.Mesh(geoDurmiente, matDurmiente);
durmiente3.position.set(0, 0.02, 3.25);
durmiente3.scale.set(0.9, 0.04, 0.2);
durmiente3.rotation.y = Math.PI / 2;

var durmiente4 = new THREE.Mesh(geoDurmiente, matDurmiente);
durmiente4.position.set(0, 0.02, -3.25);
durmiente4.scale.set(0.9, 0.04, 0.2);
durmiente4.rotation.y = Math.PI / 2;

var grupoVias = new THREE.Group();
grupoVias.add(rielExterior, rielInterior, durmiente1, durmiente2, durmiente3, durmiente4);

// LOCOMOTORA 

var geoBaseLoco = new THREE.BoxGeometry(2.2, 0.3, 1.0);
var matBaseLoco = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var baseLocomotora = new THREE.Mesh(geoBaseLoco, matBaseLoco);
baseLocomotora.position.set(0, 0.35, 0);

var geoCabina = new THREE.BoxGeometry(0.9, 1.0, 0.9);
var matCabina = new THREE.MeshLambertMaterial({ color: 0x1976D2 });
var cabina = new THREE.Mesh(geoCabina, matCabina);
cabina.position.set(-0.55, 0.9, 0);

var geoTecho = new THREE.BoxGeometry(1.0, 0.1, 1.0);
var matTecho = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var techo = new THREE.Mesh(geoTecho, matTecho);
techo.position.set(-0.55, 1.45, 0);

var geoCaldera = new THREE.CylinderGeometry(0.4, 0.4, 1.1, 16);
var matCaldera = new THREE.MeshLambertMaterial({ color: 0xFBC02D });
var caldera = new THREE.Mesh(geoCaldera, matCaldera);
caldera.position.set(0.45, 0.8, 0);
caldera.rotation.z = Math.PI / 2;

var geoChimenea = new THREE.CylinderGeometry(0.15, 0.15, 0.45, 16);
var matChimenea = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var chimenea = new THREE.Mesh(geoChimenea, matChimenea);
chimenea.position.set(0.7, 1.3, 0);

var geoQuitanieves = new THREE.ConeGeometry(0.3, 0.4, 4);
var matQuitanieves = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var quitanieves = new THREE.Mesh(geoQuitanieves, matQuitanieves);
quitanieves.position.set(1.1, 0.5, 0);
quitanieves.rotation.z = Math.PI / 2;

var geoRuedaLoco1 = new THREE.CylinderGeometry(0.25, 0.25, 0.1, 16);
var matRuedaLoco1 = new THREE.MeshLambertMaterial({ color: 0x212121 });
var ruedaLoco1 = new THREE.Mesh(geoRuedaLoco1, matRuedaLoco1);
ruedaLoco1.position.set(0.6, 0.13, 0.52);
ruedaLoco1.rotation.x = Math.PI / 2;

var geoRuedaLoco2 = new THREE.CylinderGeometry(0.25, 0.25, 0.1, 16);
var matRuedaLoco2 = new THREE.MeshLambertMaterial({ color: 0x212121 });
var ruedaLoco2 = new THREE.Mesh(geoRuedaLoco2, matRuedaLoco2);
ruedaLoco2.position.set(-0.4, 0.13, 0.52);
ruedaLoco2.rotation.x = Math.PI / 2;

var geoRuedaLoco3 = new THREE.CylinderGeometry(0.25, 0.25, 0.1, 16);
var matRuedaLoco3 = new THREE.MeshLambertMaterial({ color: 0x212121 });
var ruedaLoco3 = new THREE.Mesh(geoRuedaLoco3, matRuedaLoco3);
ruedaLoco3.position.set(0.6, 0.13, -0.52);
ruedaLoco3.rotation.x = Math.PI / 2;

var geoRuedaLoco4 = new THREE.CylinderGeometry(0.25, 0.25, 0.1, 16);
var matRuedaLoco4 = new THREE.MeshLambertMaterial({ color: 0x212121 });
var ruedaLoco4 = new THREE.Mesh(geoRuedaLoco4, matRuedaLoco4);
ruedaLoco4.position.set(-0.4, 0.13, -0.52);
ruedaLoco4.rotation.x = Math.PI / 2;

var grupoLocomotora = new THREE.Group();
grupoLocomotora.add(baseLocomotora, cabina, techo, caldera, chimenea, quitanieves, ruedaLoco1, ruedaLoco2, ruedaLoco3, ruedaLoco4);

grupoLocomotora.position.set(3.25, 0, 0);
grupoLocomotora.rotation.y = Math.PI / 2;

grupoLocomotora.position.set(3.25, 0, 0);
grupoLocomotora.rotation.y = Math.PI / 2;

// VERDE
var geoBaseV1 = new THREE.BoxGeometry(1.5, 0.15, 0.9);
var matBaseV1 = new THREE.MeshLambertMaterial({ color: 0x212121 });
var baseV1 = new THREE.Mesh(geoBaseV1, matBaseV1);
baseV1.position.set(0, 0.25, 0);

var geoCajaV1 = new THREE.BoxGeometry(1.4, 0.6, 0.85);
var matCajaV1 = new THREE.MeshLambertMaterial({ color: 0x388E3C });
var cajaV1 = new THREE.Mesh(geoCajaV1, matCajaV1);
cajaV1.position.set(0, 0.6, 0);

var geoRuedaV1A = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV1A = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r1A = new THREE.Mesh(geoRuedaV1A, matRuedaV1A);
r1A.position.set(0.45, 0.13, 0.48);
r1A.rotation.x = Math.PI / 2;

var geoRuedaV1B = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV1B = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r1B = new THREE.Mesh(geoRuedaV1B, matRuedaV1B);
r1B.position.set(-0.45, 0.13, 0.48);
r1B.rotation.x = Math.PI / 2;

var geoRuedaV1C = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV1C = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r1C = new THREE.Mesh(geoRuedaV1C, matRuedaV1C);
r1C.position.set(0.45, 0.13, -0.48);
r1C.rotation.x = Math.PI / 2;

var geoRuedaV1D = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV1D = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r1D = new THREE.Mesh(geoRuedaV1D, matRuedaV1D);
r1D.position.set(-0.45, 0.13, -0.48);
r1D.rotation.x = Math.PI / 2;

var grupoVagonVerde = new THREE.Group();
grupoVagonVerde.add(baseV1, cajaV1, r1A, r1B, r1C, r1D);
grupoVagonVerde.position.set(2.8, 0, 1.6);
grupoVagonVerde.rotation.y = -2.1;

//  AZUL
var geoBaseV2 = new THREE.BoxGeometry(1.5, 0.15, 0.9);
var matBaseV2 = new THREE.MeshLambertMaterial({ color: 0x212121 });
var baseV2 = new THREE.Mesh(geoBaseV2, matBaseV2);
baseV2.position.set(0, 0.25, 0);

var geoCajaV2 = new THREE.BoxGeometry(1.4, 0.6, 0.85);
var matCajaV2 = new THREE.MeshLambertMaterial({ color: 0x1976D2 });
var cajaV2 = new THREE.Mesh(geoCajaV2, matCajaV2);
cajaV2.position.set(0, 0.6, 0);

var geoRuedaV2A = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV2A = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r2A = new THREE.Mesh(geoRuedaV2A, matRuedaV2A);
r2A.position.set(0.45, 0.13, 0.48);
r2A.rotation.x = Math.PI / 2;

var geoRuedaV2B = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV2B = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r2B = new THREE.Mesh(geoRuedaV2B, matRuedaV2B);
r2B.position.set(-0.45, 0.13, 0.48);
r2B.rotation.x = Math.PI / 2;

var geoRuedaV2C = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV2C = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r2C = new THREE.Mesh(geoRuedaV2C, matRuedaV2C);
r2C.position.set(0.45, 0.13, -0.48);
r2C.rotation.x = Math.PI / 2;

var geoRuedaV2D = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV2D = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r2D = new THREE.Mesh(geoRuedaV2D, matRuedaV2D);
r2D.position.set(-0.45, 0.13, -0.48);
r2D.rotation.x = Math.PI / 2;

var grupoVagonAzul = new THREE.Group();
grupoVagonAzul.add(baseV2, cajaV2, r2A, r2B, r2C, r2D);
grupoVagonAzul.position.set(1.6, 0, 2.8);
grupoVagonAzul.rotation.y = -2.6;

//  ROJO
var geoBaseV3 = new THREE.BoxGeometry(1.5, 0.15, 0.9);
var matBaseV3 = new THREE.MeshLambertMaterial({ color: 0x212121 });
var baseV3 = new THREE.Mesh(geoBaseV3, matBaseV3);
baseV3.position.set(0, 0.25, 0);

var geoCajaV3 = new THREE.BoxGeometry(1.4, 0.6, 0.85);
var matCajaV3 = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
var cajaV3 = new THREE.Mesh(geoCajaV3, matCajaV3);
cajaV3.position.set(0, 0.6, 0);

var geoRuedaV3A = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV3A = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r3A = new THREE.Mesh(geoRuedaV3A, matRuedaV3A);
r3A.position.set(0.45, 0.13, 0.48);
r3A.rotation.x = Math.PI / 2;

var geoRuedaV3B = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV3B = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r3B = new THREE.Mesh(geoRuedaV3B, matRuedaV3B);
r3B.position.set(-0.45, 0.13, 0.48);
r3B.rotation.x = Math.PI / 2;

var geoRuedaV3C = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV3C = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r3C = new THREE.Mesh(geoRuedaV3C, matRuedaV3C);
r3C.position.set(0.45, 0.13, -0.48);
r3C.rotation.x = Math.PI / 2;

var geoRuedaV3D = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV3D = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r3D = new THREE.Mesh(geoRuedaV3D, matRuedaV3D);
r3D.position.set(-0.45, 0.13, -0.48);
r3D.rotation.x = Math.PI / 2;

var grupoVagonRojo = new THREE.Group();
grupoVagonRojo.add(baseV3, cajaV3, r3A, r3B, r3C, r3D);
grupoVagonRojo.position.set(0.0, 0, 3.25);
grupoVagonRojo.rotation.y = -Math.PI;

// AMARILLO
var geoBaseV4 = new THREE.BoxGeometry(1.5, 0.15, 0.9);
var matBaseV4 = new THREE.MeshLambertMaterial({ color: 0x212121 });
var baseV4 = new THREE.Mesh(geoBaseV4, matBaseV4);
baseV4.position.set(0, 0.25, 0);

var geoCajaV4 = new THREE.BoxGeometry(1.4, 0.6, 0.85);
var matCajaV4 = new THREE.MeshLambertMaterial({ color: 0xFBC02D });
var cajaV4 = new THREE.Mesh(geoCajaV4, matCajaV4);
cajaV4.position.set(0, 0.6, 0);

var geoRuedaV4A = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV4A = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r4A = new THREE.Mesh(geoRuedaV4A, matRuedaV4A);
r4A.position.set(0.45, 0.13, 0.48);
r4A.rotation.x = Math.PI / 2;

var geoRuedaV4B = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV4B = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r4B = new THREE.Mesh(geoRuedaV4B, matRuedaV4B);
r4B.position.set(-0.45, 0.13, 0.48);
r4B.rotation.x = Math.PI / 2;

var geoRuedaV4C = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV4C = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r4C = new THREE.Mesh(geoRuedaV4C, matRuedaV4C);
r4C.position.set(0.45, 0.13, -0.48);
r4C.rotation.x = Math.PI / 2;

var geoRuedaV4D = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
var matRuedaV4D = new THREE.MeshLambertMaterial({ color: 0x212121 });
var r4D = new THREE.Mesh(geoRuedaV4D, matRuedaV4D);
r4D.position.set(-0.45, 0.13, -0.48);
r4D.rotation.x = Math.PI / 2;

var grupoVagonAmarillo = new THREE.Group();
grupoVagonAmarillo.add(baseV4, cajaV4, r4A, r4B, r4C, r4D);
grupoVagonAmarillo.position.set(-1.6, 0, 2.8);
grupoVagonAmarillo.rotation.y = -3.7;

var escenarioTren = new THREE.Group();
escenarioTren.add(
    grupoVias, 
    grupoLocomotora, 
    grupoVagonVerde, 
    grupoVagonAzul, 
    grupoVagonRojo, 
    grupoVagonAmarillo
);

//scene.add(escenarioTren);

    const ESC00025 = new THREE.Group();
    ESC00025.add(escenarioTren);
    ESC00025.position.set(x, y, z);

    return ESC00025;
}