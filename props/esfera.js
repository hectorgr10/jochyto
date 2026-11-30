import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function ESC0013({x=0,y=0,z=0} = {}) {

// OBJETOS ✏️✏️✏️✏️ 🪶

    //Colores
    var colorEsfera = 0xD32F2F;
    var colorCasquillo = 0xFFD700;  

    //Grupo principal
    var grupoEsfera = new THREE.Group();
    grupoEsfera.position.set(x, y, z);

    var materialEsfera = new THREE.MeshBasicMaterial({ color: colorEsfera });
    var materialCasquillo = new THREE.MeshBasicMaterial({ color: colorCasquillo });

    //Esfera principal
    var geometriaEsfera = new THREE.SphereGeometry(2,32,32);
    var mallaEsfera = new THREE.Mesh(geometriaEsfera, materialEsfera);
    grupoEsfera.add(mallaEsfera);

    //Tapa superior
    var geometriaCasquillo = new THREE.CylinderGeometry(0.5,0.7,0.6,16);
    var mallaCasquillo = new THREE.Mesh(geometriaCasquillo, materialCasquillo);
    mallaCasquillo.position.set(0,2.15,0);
    grupoEsfera.add(mallaCasquillo);

    //Argolla
    var geometriaArgolla = new THREE.TorusGeometry(0.3,0.08,16,32);
    var mallaArgolla = new THREE.Mesh(geometriaArgolla, materialCasquillo);
    mallaArgolla.position.set(0,2.6,0);
    mallaArgolla.rotation.x = Math.PI / 2;
    grupoEsfera.add(mallaArgolla);
    
    return grupoEsfera;
}