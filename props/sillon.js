import * as THREE from "../js/three.module.js";

export default function ESC0004({ x, y, z }) {
    // OBJETOS ✏️✏️✏️✏️ 🪶

    var geometry1 = new THREE.BoxGeometry(1.5, 0.1, 1);
    var material1 = new THREE.MeshLambertMaterial({color: 0xf5f5dc});
    var centro = new THREE.Mesh(geometry1, material1);
    centro.position.set(0, 0.5, 0);

    var geometry1 = new THREE.CylinderGeometry(0.15, 0.1, 0.6, 30);
    var material1 = new THREE.MeshLambertMaterial({color: 0xb8860b, side: THREE.DoubleSide});
    var pata = new THREE.Mesh(geometry1, material1);
    pata.position.set(0.6, 0.2, 0.3);
    pata.rotation.x = -0.2; 
    pata.rotation.z = 0.2;  

    var geometry1 = new THREE.CylinderGeometry(0.15, 0.1, 0.6, 30);
    var material1 = new THREE.MeshLambertMaterial({color: 0xb8860b, side: THREE.DoubleSide});
    var pata1 = new THREE.Mesh(geometry1, material1);
    pata1.position.set(-0.6, 0.2, 0.3);
    pata1.rotation.x = -0.2; 
    pata1.rotation.z = -0.2;  

    var geometry1 = new THREE.CylinderGeometry(0.15, 0.1, 0.6, 30);
    var material1 = new THREE.MeshLambertMaterial({color: 0xb8860b, side: THREE.DoubleSide});
    var pata2 = new THREE.Mesh(geometry1, material1);
    pata2.position.set(0.6, 0.2, -0.3);
    pata2.rotation.x = 0.2; 
    pata2.rotation.z = 0.2;  

    var geometry1 = new THREE.CylinderGeometry(0.15, 0.1, 0.6, 30);
    var material1 = new THREE.MeshLambertMaterial({color: 0xb8860b, side: THREE.DoubleSide});
    var pata3 = new THREE.Mesh(geometry1, material1);
    pata3.position.set(-0.6, 0.2, -0.3);
    pata3.rotation.x = 0.2; 
    pata3.rotation.z = -0.2;

    // Reposabrazos
    var geometry1 = new THREE.BoxGeometry(0.2, 0.3, 0.8);
    var material1 = new THREE.MeshLambertMaterial({color: 0x800020, side: THREE.DoubleSide});
    var fig = new THREE.Mesh(geometry1, material1);
    fig.position.set(0.85, 0.6, 0.1);

    var geometry1 = new THREE.BoxGeometry(0.35, 0.2, 0.8);
    var material1 = new THREE.MeshLambertMaterial({color: 0x800020, side: THREE.DoubleSide});
    var fig1 = new THREE.Mesh(geometry1, material1);
    fig1.position.set(0.95, 0.8, 0.1);
    fig1.rotation.z = 0.2;

    var geometry1 = new THREE.BoxGeometry(0.2, 0.3, 0.8);
    var material1 = new THREE.MeshLambertMaterial({color: 0x800020, side: THREE.DoubleSide});
    var fig2 = new THREE.Mesh(geometry1, material1);
    fig2.position.set(-0.85, 0.6, 0.1);

    var geometry1 = new THREE.BoxGeometry(0.35, 0.2, 0.8);
    var material1 = new THREE.MeshLambertMaterial({color: 0x800020, side: THREE.DoubleSide});
    var fig3 = new THREE.Mesh(geometry1, material1);
    fig3.position.set(-0.95, 0.75, 0.1);
    fig3.rotation.z = -0.2;

    var geometryBrazoIzq = new THREE.CylinderGeometry(0.2, 0.2, 1, 20);
    var materialSillon = new THREE.MeshLambertMaterial({color: 0x800020, side: THREE.DoubleSide});
    var brazo = new THREE.Mesh(geometryBrazoIzq, materialSillon);
    brazo.position.set(-0.95, 0.9, 0);
    brazo.rotation.x = Math.PI / 2;

    var geometryBrazoIzq = new THREE.CylinderGeometry(0.2, 0.2, 1, 20);
    var materialSillon = new THREE.MeshLambertMaterial({color: 0x800020, side: THREE.DoubleSide});
    var brazo1 = new THREE.Mesh(geometryBrazoIzq, materialSillon);
    brazo1.position.set(0.95, 0.9, 0);
    brazo1.rotation.x = Math.PI / 2;

    // Espalda
    var geometry1 = new THREE.BoxGeometry(2, 0.4, 0.35);
    var material1 = new THREE.MeshLambertMaterial({color: 0x800020, side: THREE.DoubleSide});
    var fig4 = new THREE.Mesh(geometry1, material1);
    fig4.position.set(0, 0.7, -0.45);

    var geometry1 = new THREE.CylinderGeometry(0.15, 0.15, 1.4, 8);
    var material1 = new THREE.MeshLambertMaterial({color: 0xb8860b, side: THREE.DoubleSide});
    var ma = new THREE.Mesh(geometry1, material1);
    ma.position.set(0.9, 1.5, -0.45);
    ma.rotation.z = -0.25;

    var geometry1 = new THREE.CylinderGeometry(0.15, 0.15, 1.4, 8);
    var material1 = new THREE.MeshLambertMaterial({color: 0xb8860b, side: THREE.DoubleSide});
    var ma1 = new THREE.Mesh(geometry1, material1);
    ma1.position.set(-0.9, 1.5, -0.45);
    ma1.rotation.z = 0.25;

    var geometry = new THREE.CylinderGeometry(1, 0.6, 1.4, 16);
    var material = new THREE.MeshLambertMaterial({color: 0x800020, side: THREE.DoubleSide});
    var respaldo = new THREE.Mesh(geometry, material);
    respaldo.position.set(0, 1.6, -0.45);
    respaldo.scale.set(1, 1, 0.3);

    // Cojines
    var geometryBrazoIzq = new THREE.CylinderGeometry(0.2, 0.2, 1.5, 20);
    var materialSillon = new THREE.MeshLambertMaterial({color: 0xC41E3A, side: THREE.DoubleSide});
    var cojin = new THREE.Mesh(geometryBrazoIzq, materialSillon);
    cojin.position.set(0, 0.6, 0.1);
    cojin.rotation.z = Math.PI / 2;
    cojin.scale.set(0.8, 1, 3.3);

    var geometryBrazoIzq = new THREE.CylinderGeometry(0.6, 1, 0.5, 20);
    var materialSillon = new THREE.MeshLambertMaterial({color: 0x800020, side: THREE.DoubleSide});
    var cojin1 = new THREE.Mesh(geometryBrazoIzq, materialSillon);
    cojin1.position.set(0, 2.42, -0.45);
    cojin1.scale.set(1, 0.5, 0.3);

    var geometryBrazoIzq = new THREE.CylinderGeometry(0.5, 0.5, 0.5, 20);
    var materialSillon = new THREE.MeshLambertMaterial({color: 0xC41E3A, side: THREE.DoubleSide});
    var cojin2 = new THREE.Mesh(geometryBrazoIzq, materialSillon);
    cojin2.position.set(0, 1, -0.1);
    cojin2.scale.set(1.35, 1.5, 0.31);

    const ESC0004 = new THREE.Group();
    ESC0004.add(centro, pata, pata1, pata2, pata3, fig, fig1, fig2, fig3, fig4, brazo, brazo1, ma, ma1, respaldo, cojin, cojin1, cojin2);
    ESC0004.position.set(x, y, z);
    
    return ESC0004;
}