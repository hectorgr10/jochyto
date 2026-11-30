import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function ESC0011({x=0,y=0,z=0} = {}) {

// OBJETOS ✏️✏️✏️✏️ 🪶

    //Colores
    var boxColor = 0xe74c3c;    
    var lidColor = 0xc0392b; 
    var ribbonColor = 0xf1c40f;  

    //Grupo principal
    var giftGroup = new THREE.Group();
    giftGroup.position.set(x, y, z);

    //Cuerpo del regalo
    var geometryBox = new THREE.BoxGeometry(4,4,4);
    var materialBox = new THREE.MeshBasicMaterial({ color: boxColor });
    var meshBox = new THREE.Mesh(geometryBox, materialBox);
    giftGroup.add(meshBox);

    //Tapa del regalo
    var geometryLid = new THREE.BoxGeometry(4.2,0.8,4.2);
    var materialLid = new THREE.MeshBasicMaterial({ color: lidColor });
    var meshLid = new THREE.Mesh(geometryLid, materialLid);
    meshLid.position.set(0,2.4,0);
    giftGroup.add(meshLid);

    //Cinta Vertical
    var geometryRibbonV = new THREE.BoxGeometry(4.22,4.02,0.6);
    var materialRibbon = new THREE.MeshBasicMaterial({ color: ribbonColor });
    var meshRibbonV = new THREE.Mesh(geometryRibbonV, materialRibbon);
    giftGroup.add(meshRibbonV);

    //Cinta Horizontal
    var geometryRibbonH = new THREE.BoxGeometry(0.6,4.02,4.22);
    var meshRibbonH = new THREE.Mesh(geometryRibbonH, materialRibbon);
    giftGroup.add(meshRibbonH);

    //Cintas sobre tapa
    var geometryLidRibbonV = new THREE.BoxGeometry(4.24,0.82,0.6);
    var meshLidRibbonV = new THREE.Mesh(geometryLidRibbonV, materialRibbon);
    meshLidRibbonV.position.set(0,2.4,0);
    giftGroup.add(meshLidRibbonV);

    var geometryLidRibbonH = new THREE.BoxGeometry(0.6, 0.82, 4.24);
    var meshLidRibbonH = new THREE.Mesh(geometryLidRibbonH, materialRibbon);
    meshLidRibbonH.position.set(0,2.4,0);
    giftGroup.add(meshLidRibbonH);
    
    return giftGroup;
}