import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function ESC0012({x=0,y=0,z=0} = {}) {

// OBJETOS ✏️✏️✏️✏️ 🪶

    //Colores personalizado
    var boxColor = 0x1A365D;    
    var lidColor = 0x2A4365;  
    var ribbonColor = 0xF6AD55; 

    //Grupo principal
    var giftBoxGroup = new THREE.Group();
    giftBoxGroup.position.set(x, y, z);

    var boxMaterial = new THREE.MeshBasicMaterial({ color: boxColor });
    var lidMaterial = new THREE.MeshBasicMaterial({ color: lidColor });
    var ribbonMaterial = new THREE.MeshBasicMaterial({ color: ribbonColor });

    //Cuerpo y base principal
    var geometryBox = new THREE.BoxGeometry(4,4,4);
    var meshBox = new THREE.Mesh(geometryBox, boxMaterial);
    giftBoxGroup.add(meshBox);

    //Tapa de la caja
    var geometryLid = new THREE.BoxGeometry(4.2,0.8,4.2);
    var meshLid = new THREE.Mesh(geometryLid, lidMaterial);
    meshLid.position.set(0,2.4,0);
    giftBoxGroup.add(meshLid);

    //Cintas Verticales
    var geometryRibbonV = new THREE.BoxGeometry(4.08,4.02,0.6);
    var meshRibbonV = new THREE.Mesh(geometryRibbonV, ribbonMaterial);
    giftBoxGroup.add(meshRibbonV);

    //Cintas Horizontales
    var geometryRibbonH = new THREE.BoxGeometry(0.6,4.02,4.08);
    var meshRibbonH = new THREE.Mesh(geometryRibbonH, ribbonMaterial);
    giftBoxGroup.add(meshRibbonH);

    //Cinta Vertical en Tapa
    var geometryLidRibbonV = new THREE.BoxGeometry(4.28,0.82,0.6);
    var meshLidRibbonV = new THREE.Mesh(geometryLidRibbonV, ribbonMaterial);
    meshLidRibbonV.position.set(0,2.4,0);
    giftBoxGroup.add(meshLidRibbonV);

    //Cinta Horizontal en Tapa
    var geometryLidRibbonH = new THREE.BoxGeometry(0.6,0.82,4.28);
    var meshLidRibbonH = new THREE.Mesh(geometryLidRibbonH, ribbonMaterial);
    meshLidRibbonH.position.set(0,2.4,0);
    giftBoxGroup.add(meshLidRibbonH);

    //Moño en parte superior
    var bowGroup = new THREE.Group();
    bowGroup.position.set(0, 2.8, 0);
    giftBoxGroup.add(bowGroup);

    //Centro / Nudo del moño
    var geometryKnot = new THREE.SphereGeometry(0.4,16,16);
    var meshKnot = new THREE.Mesh(geometryKnot, ribbonMaterial);
    bowGroup.add(meshKnot);

    //Oreja del moño iz
    var geometryLoop1 = new THREE.TorusGeometry(0.6,0.18,16,32);
    var meshLoop1 = new THREE.Mesh(geometryLoop1, ribbonMaterial);
    meshLoop1.position.set(-0.6,0.3,0);
    meshLoop1.rotation.y = Math.PI / 2;
    meshLoop1.rotation.x = Math.PI / 6;
    bowGroup.add(meshLoop1);

    //Oreja del moño der
    var meshLoop2 = new THREE.Mesh(geometryLoop1, ribbonMaterial);
    meshLoop2.position.set(0.6,0.3,0);
    meshLoop2.rotation.y = Math.PI / 2;
    meshLoop2.rotation.x = -Math.PI / 6;
    bowGroup.add(meshLoop2);

    //Oreja del moño de frente
    var meshLoop3 = new THREE.Mesh(geometryLoop1, ribbonMaterial);
    meshLoop3.position.set(0,0.3,0.6);
    meshLoop3.rotation.z = Math.PI / 6;
    bowGroup.add(meshLoop3);

    //Oreja del moño atras
    var meshLoop4 = new THREE.Mesh(geometryLoop1, ribbonMaterial);
    meshLoop4.position.set(0,0.3,-0.6);
    meshLoop4.rotation.z = -Math.PI / 6;
    bowGroup.add(meshLoop4);
    
    return giftBoxGroup;
}