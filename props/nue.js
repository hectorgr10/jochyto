import * as THREE from "../js/three.module.js";

export default function ESC00022({ x, y, z }) {
    // OBJETOS  ✏️✏️✏️✏️  🪶
    // 1. CABEZA Y GORRO

    var geoGorro = new THREE.CylinderGeometry(0.55, 0.5, 0.9, 16);
    var matGorro = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
    var gorro = new THREE.Mesh(geoGorro, matGorro);
    gorro.position.set(0, 2.2, 0);

    var geoCabeza = new THREE.CylinderGeometry(0.5, 0.5, 0.8, 16);
    var matCabeza = new THREE.MeshLambertMaterial({ color: 0xFFECB3 });
    var cabeza = new THREE.Mesh(geoCabeza, matCabeza);
    cabeza.position.set(0, 1.4, 0);

    var geoPeloIzq = new THREE.SphereGeometry(0.3, 16, 16);
    var matPeloIzq = new THREE.MeshLambertMaterial({ color: 0x212121 });
    var peloIzq = new THREE.Mesh(geoPeloIzq, matPeloIzq);
    peloIzq.position.set(-0.48, 1.4, 0);
    peloIzq.scale.set(0.6, 1.1, 0.8);

    var geoPeloDer = new THREE.SphereGeometry(0.3, 16, 16);
    var matPeloDer = new THREE.MeshLambertMaterial({ color: 0x212121 });
    var peloDer = new THREE.Mesh(geoPeloDer, matPeloDer);
    peloDer.position.set(0.48, 1.4, 0);
    peloDer.scale.set(0.6, 1.1, 0.8);

    var geoOjoIzq = new THREE.SphereGeometry(0.06, 12, 12);
    var matOjoIzq = new THREE.MeshLambertMaterial({ color: 0x212121 });
    var ojoIzq = new THREE.Mesh(geoOjoIzq, matOjoIzq);
    ojoIzq.position.set(-0.2, 1.55, 0.46);

    var geoOjoDer = new THREE.SphereGeometry(0.06, 12, 12);
    var matOjoDer = new THREE.MeshLambertMaterial({ color: 0x212121 });
    var ojoDer = new THREE.Mesh(geoOjoDer, matOjoDer);
    ojoDer.position.set(0.2, 1.55, 0.46);

    var geoNariz = new THREE.SphereGeometry(0.08, 12, 12);
    var matNariz = new THREE.MeshLambertMaterial({ color: 0xFFCC80 });
    var nariz = new THREE.Mesh(geoNariz, matNariz);
    nariz.position.set(0, 1.48, 0.48);

    var geoBigote = new THREE.BoxGeometry(0.55, 0.12, 0.08);
    var matBigote = new THREE.MeshLambertMaterial({ color: 0x212121 });
    var bigote = new THREE.Mesh(geoBigote, matBigote);
    bigote.position.set(0, 1.38, 0.48);

    var geoDientes = new THREE.BoxGeometry(0.35, 0.16, 0.06);
    var matDientes = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
    var dientes = new THREE.Mesh(geoDientes, matDientes);
    dientes.position.set(0, 1.22, 0.47);

    var Cabeza = new THREE.Group();
    Cabeza.add(gorro, cabeza, peloIzq, peloDer, ojoIzq, ojoDer, nariz, bigote, dientes);


    // 2. TORSO Y BRAZOS 

    var geoTorso = new THREE.BoxGeometry(0.95, 1.0, 0.6);
    var matTorso = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
    var torso = new THREE.Mesh(geoTorso, matTorso);
    torso.position.set(0, 0.5, 0);

    var geoBoton = new THREE.SphereGeometry(0.05, 12, 12);
    var matBoton = new THREE.MeshLambertMaterial({ color: 0xFFB300 });
    var boton1 = new THREE.Mesh(geoBoton, matBoton); 
    boton1.position.set(-0.2, 0.75, 0.31);

    var boton2 = new THREE.Mesh(geoBoton, matBoton);
    boton2.position.set(0.2, 0.75, 0.31);

    var boton3 = new THREE.Mesh(geoBoton, matBoton); 
    boton3.position.set(-0.2, 0.58, 0.31);

    var boton4 = new THREE.Mesh(geoBoton, matBoton); 
    boton4.position.set(0.2, 0.58, 0.31);

    var geoCinturon = new THREE.BoxGeometry(0.97, 0.15, 0.62);
    var matCinturon = new THREE.MeshLambertMaterial({ color: 0x212121 });
    var cinturon = new THREE.Mesh(geoCinturon, matCinturon);
    cinturon.position.set(0, 0.38, 0);

    var geoHebilla = new THREE.BoxGeometry(0.25, 0.2, 0.05);
    var matHebilla = new THREE.MeshLambertMaterial({ color: 0xFFB300 });
    var hebilla = new THREE.Mesh(geoHebilla, matHebilla);
    hebilla.position.set(0, 0.38, 0.31);

    var geoBrazoIzq = new THREE.CylinderGeometry(0.12, 0.12, 0.75, 16);
    var matBrazoIzq = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
    var brazoIzq = new THREE.Mesh(geoBrazoIzq, matBrazoIzq);
    brazoIzq.position.set(-0.58, 0.52, 0);

    var geoPunoIzq = new THREE.CylinderGeometry(0.13, 0.13, 0.1, 16);
    var matPunoIzq = new THREE.MeshLambertMaterial({ color: 0xFFB300 });
    var punoIzq = new THREE.Mesh(geoPunoIzq, matPunoIzq);
    punoIzq.position.set(-0.58, 0.15, 0);

    var geoManoIzq = new THREE.SphereGeometry(0.11, 12, 12);
    var matManoIzq = new THREE.MeshLambertMaterial({ color: 0xFFECB3 });
    var manoIzq = new THREE.Mesh(geoManoIzq, matManoIzq);
    manoIzq.position.set(-0.58, 0.05, 0);

    var geoBrazoDer = new THREE.CylinderGeometry(0.12, 0.12, 0.75, 16);
    var matBrazoDer = new THREE.MeshLambertMaterial({ color: 0xD32F2F });
    var brazoDer = new THREE.Mesh(geoBrazoDer, matBrazoDer);
    brazoDer.position.set(0.58, 0.52, 0);

    var geoPunoDer = new THREE.CylinderGeometry(0.13, 0.13, 0.1, 16);
    var matPunoDer = new THREE.MeshLambertMaterial({ color: 0xFFB300 });
    var punoDer = new THREE.Mesh(geoPunoDer, matPunoDer);
    punoDer.position.set(0.58, 0.15, 0);

    var geoManoDer = new THREE.SphereGeometry(0.11, 12, 12);
    var matManoDer = new THREE.MeshLambertMaterial({ color: 0xFFECB3 });
    var manoDer = new THREE.Mesh(geoManoDer, matManoDer);
    manoDer.position.set(0.58, 0.05, 0);

    var Torsot = new THREE.Group();
    Torsot.add(
        torso, boton1, boton2, boton3, boton4, cinturon, hebilla,
        brazoIzq, punoIzq, manoIzq, brazoDer, punoDer, manoDer
    );

    // PIERNAS Y BOTAS 

    var geoPiernaIzq = new THREE.BoxGeometry(0.22, 0.5, 0.25);
    var matPiernaIzq = new THREE.MeshLambertMaterial({ color: 0x4E342E });
    var piernaIzq = new THREE.Mesh(geoPiernaIzq, matPiernaIzq);
    piernaIzq.position.set(-0.22, -0.2, 0);

    var geoBotaIzq = new THREE.BoxGeometry(0.24, 0.4, 0.35);
    var matBotaIzq = new THREE.MeshLambertMaterial({ color: 0x212121 });
    var botaIzq = new THREE.Mesh(geoBotaIzq, matBotaIzq);
    botaIzq.position.set(-0.22, -0.65, 0.05);

    var geoPiernaDer = new THREE.BoxGeometry(0.22, 0.5, 0.25);
    var matPiernaDer = new THREE.MeshLambertMaterial({ color: 0x4E342E });
    var piernaDer = new THREE.Mesh(geoPiernaDer, matPiernaDer);
    piernaDer.position.set(0.22, -0.2, 0);

    var geoBotaDer = new THREE.BoxGeometry(0.24, 0.4, 0.35);
    var matBotaDer = new THREE.MeshLambertMaterial({ color: 0x212121 });
    var botaDer = new THREE.Mesh(geoBotaDer, matBotaDer);
    botaDer.position.set(0.22, -0.65, 0.05);

    var Piernas = new THREE.Group();
    Piernas.add(piernaIzq, botaIzq, piernaDer, botaDer);

    var cascanueces = new THREE.Group();
    cascanueces.add(Cabeza, Torsot, Piernas);
    cascanueces.position.set(0, 0, 0);

    const ESC00022 = new THREE.Group();
    ESC00022.add(cascanueces);
    ESC00022.position.set(x, y, z);
    
    return ESC00022;
}