import * as THREE from "../js/three.module.js";

export default function ESC0006({ x, y, z }) {
    // OBJETOS ✏️✏️✏️✏️ 🪶

    // CUERPO
    var geometryCuerpo = new THREE.SphereGeometry(1, 16, 16);
    var materialCuerpo = new THREE.MeshLambertMaterial({ color: 0xC68B59 });
    var cuerpo = new THREE.Mesh(geometryCuerpo, materialCuerpo);
    cuerpo.position.set(0, 0, 0);
    cuerpo.scale.set(1.1, 1.2, 0.95);

    // CABEZA
    var geometryCabeza = new THREE.SphereGeometry(1, 16, 16);
    var materialCabeza = new THREE.MeshLambertMaterial({ color: 0xC68B59 });
    var cabeza = new THREE.Mesh(geometryCabeza, materialCabeza);
    cabeza.position.set(0, 1.5, 0);
    cabeza.scale.set(0.9, 0.85, 0.9);

    // HOCICO (Corregido de hozico a hocico)
    var geometryHocico = new THREE.SphereGeometry(1, 16, 16);
    var materialHocico = new THREE.MeshLambertMaterial({ color: 0xE8D5C4 });
    var hocico = new THREE.Mesh(geometryHocico, materialHocico);
    hocico.position.set(0, 1.4, 0.7);
    hocico.scale.set(0.4, 0.3, 0.3);

    // NARIZ
    var geometryNariz = new THREE.SphereGeometry(1, 12, 12);
    var materialNariz = new THREE.MeshLambertMaterial({ color: 0x3D2314 });
    var nariz = new THREE.Mesh(geometryNariz, materialNariz);
    nariz.position.set(0, 1.48, 0.92);
    nariz.scale.set(0.12, 0.08, 0.08);

    // OREJAS
    var geometryOrejaIzq = new THREE.SphereGeometry(1, 16, 16);
    var materialOrejaIzq = new THREE.MeshLambertMaterial({ color: 0xC68B59 });
    var orejaIzq = new THREE.Mesh(geometryOrejaIzq, materialOrejaIzq);
    orejaIzq.position.set(-0.65, 2.1, 0);
    orejaIzq.scale.set(0.3, 0.3, 0.15);

    var geometryOrejaDer = new THREE.SphereGeometry(1, 16, 16);
    var materialOrejaDer = new THREE.MeshLambertMaterial({ color: 0xC68B59 });
    var orejaDer = new THREE.Mesh(geometryOrejaDer, materialOrejaDer);
    orejaDer.position.set(0.65, 2.1, 0);
    orejaDer.scale.set(0.3, 0.3, 0.15);

    // BRAZOS
    var geometryBrazoIzq = new THREE.SphereGeometry(1, 16, 16);
    var materialBrazoIzq = new THREE.MeshLambertMaterial({ color: 0xC68B59 });
    var brazoIzq = new THREE.Mesh(geometryBrazoIzq, materialBrazoIzq);
    brazoIzq.position.set(-1.1, 0.1, 0.1);
    brazoIzq.scale.set(0.35, 0.7, 0.35);
    brazoIzq.rotation.set(-0.7, 0, -0.7);

    var geometryBrazoDer = new THREE.SphereGeometry(1, 16, 16);
    var materialBrazoDer = new THREE.MeshLambertMaterial({ color: 0xC68B59 });
    var brazoDer = new THREE.Mesh(geometryBrazoDer, materialBrazoDer);
    brazoDer.position.set(1.1, 0.1, 0.1);
    brazoDer.scale.set(0.35, 0.7, 0.35);
    brazoDer.rotation.set(-0.7, 0, 0.7);

    // PIERNAS
    var geometryPiernaIzq = new THREE.SphereGeometry(1, 16, 16);
    var materialPiernaIzq = new THREE.MeshLambertMaterial({ color: 0xC68B59 });
    var piernaIzq = new THREE.Mesh(geometryPiernaIzq, materialPiernaIzq);
    piernaIzq.position.set(-0.6, -0.8, 0.4);
    piernaIzq.scale.set(0.4, 0.4, 0.7);
    piernaIzq.rotation.x = 0.8;

    var geometryPiernaDer = new THREE.SphereGeometry(1, 16, 16);
    var materialPiernaDer = new THREE.MeshLambertMaterial({ color: 0xC68B59 });
    var piernaDer = new THREE.Mesh(geometryPiernaDer, materialPiernaDer);
    piernaDer.position.set(0.6, -0.8, 0.4);
    piernaDer.scale.set(0.4, 0.4, 0.7);
    piernaDer.rotation.x = 0.8;

    // OJOS 
    var geometryOjoDer = new THREE.SphereGeometry(1, 12, 12);
    var materialOjoDer = new THREE.MeshLambertMaterial({ color: 0x3D2314 });
    var ojoDer = new THREE.Mesh(geometryOjoDer, materialOjoDer);
    ojoDer.position.set(0.2, 1.7, 0.78); 
    ojoDer.scale.set(0.12, 0.12, 0.12);

    var geometryOjoIzq = new THREE.SphereGeometry(1, 12, 12);
    var materialOjoIzq = new THREE.MeshLambertMaterial({ color: 0x3D2314 });
    var ojoIzq = new THREE.Mesh(geometryOjoIzq, materialOjoIzq);
    ojoIzq.position.set(-0.2, 1.7, 0.78); 
    ojoIzq.scale.set(0.12, 0.12, 0.12);

    //  Base
    var geometryBase = new THREE.CylinderGeometry(0.52, 0.52, 0.2, 16);
    var materialBlanco = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
    var baseGorro = new THREE.Mesh(geometryBase, materialBlanco);
    baseGorro.position.set(0, 2.3, 0);
    

    //  Cuerpo
    var geometry = new THREE.ConeGeometry(0.5, 1.1, 16);
    var material = new THREE.MeshLambertMaterial({ color: 0xFF1438 });
    var cuerpoGorro = new THREE.Mesh(geometry, material);
    cuerpoGorro.position.set(0, 2.7, 0);
    

    // Pompón  
    var geometryPompon = new THREE.SphereGeometry(0.12, 16, 16);
    var materialBlanco = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
    var pompon = new THREE.Mesh(geometryPompon, materialBlanco);
    pompon.position.set(0, 3.15, 0); 
   

    // GRUPO
    const ESC0006 = new THREE.Group();
    ESC0006.add( cuerpo,cabeza,hocico,nariz, orejaIzq,orejaDer,brazoIzq, brazoDer,piernaIzq,piernaDer,ojoDer,
        ojoIzq,baseGorro,cuerpoGorro,pompon);
    ESC0006.position.set(x, y, z);

    return ESC0006;
}