import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function ESC002({x=0,y=0,z=0} = {}) {
    
// OBJETOS ✏️✏️✏️✏️ 🪶

    //Color base de la caja
    var caseColor = 0x107C10;

    //Grupo principal
    var mainCaseGroup = new THREE.Group();
    mainCaseGroup.position.set(x, y, z);

    //Carga de texturas
    var textureLoader = new THREE.TextureLoader();

    var textureBackCover = textureLoader.load('./assets/dragon.jpg');
    textureBackCover.repeat.set(0.45, 1);
    textureBackCover.offset.set(0, 0);

    var textureSpine = textureLoader.load('./assets/dragon.jpg');
    textureSpine.repeat.set(0.06, 1);
    textureSpine.offset.set(0.45, 0);

    var textureCover = textureLoader.load('./assets/dragon.jpg');
    textureCover.repeat.set(0.45, 1);
    textureCover.offset.set(0.55, 0);

    //Base trasera de la caja
    var geometryBackBody = new THREE.BoxGeometry(4.5, 6.5, 0.4);
    var materialBackBody = new THREE.MeshBasicMaterial({ color: caseColor, side: THREE.DoubleSide });
    var meshBackBody = new THREE.Mesh(geometryBackBody, materialBackBody);
    meshBackBody.position.set(0, 0, -0.2);
    mainCaseGroup.add(meshBackBody);

    //Contraportada trasera (afuera)
    var geometryBackCover = new THREE.PlaneGeometry(4.3, 6.3);
    var materialBackCover = new THREE.MeshBasicMaterial({ map: textureBackCover, side: THREE.DoubleSide });
    var meshBackCover = new THREE.Mesh(geometryBackCover, materialBackCover);
    meshBackCover.position.set(0, 0, -0.41);
    meshBackCover.rotation.y = Math.PI;
    mainCaseGroup.add(meshBackCover);

    //Lomo izquierdo
    var geometrySpine = new THREE.PlaneGeometry(0.4, 6.3);
    var materialSpine = new THREE.MeshBasicMaterial({ map: textureSpine, side: THREE.DoubleSide });
    var meshSpine = new THREE.Mesh(geometrySpine, materialSpine);
    meshSpine.position.set(-2.26, 0, -0.2);
    meshSpine.rotation.y = -Math.PI / 2;
    mainCaseGroup.add(meshSpine);

    //Soporte del disco (dentro)
    var geometryHolder = new THREE.RingGeometry(0.3, 0.8, 32);
    var materialHolder = new THREE.MeshBasicMaterial({ color: 0x0a420a, side: THREE.DoubleSide });
    var meshHolder = new THREE.Mesh(geometryHolder, materialHolder);
    meshHolder.position.set(0, 0, 0.01);
    mainCaseGroup.add(meshHolder);

    //Disco
    var geometryDisc = new THREE.RingGeometry(0.4, 2.0, 64);
    var textureDisc = textureLoader.load('./assets/dragondisc.jpg');
    var materialDisc = new THREE.MeshBasicMaterial({ map: textureDisc, side: THREE.DoubleSide });
    var meshDisc = new THREE.Mesh(geometryDisc, materialDisc);
    meshDisc.position.set(0, 0, 0.02);
    mainCaseGroup.add(meshDisc);

    //Anillo del disco
    var geometryInnerRing = new THREE.RingGeometry(0.3, 0.6, 32);
    var materialInnerRing = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, opacity: 0.6, transparent: true });
    var meshInnerRing = new THREE.Mesh(geometryInnerRing, materialInnerRing);
    meshInnerRing.position.set(0, 0, 0.03);
    mainCaseGroup.add(meshInnerRing);

    //Grupo de la Tapa Frontal
    var coverGroup = new THREE.Group();
    coverGroup.position.set(-2.25, 0, 0);
    coverGroup.rotation.y = -Math.PI * 0.2;
    mainCaseGroup.add(coverGroup);

    //Plástico de la tapa frontal
    var geometryFrontDoor = new THREE.BoxGeometry(4.5, 6.5, 0.1);
    var materialFrontDoor = new THREE.MeshBasicMaterial({ color: caseColor, side: THREE.DoubleSide });
    var meshFrontDoor = new THREE.Mesh(geometryFrontDoor, materialFrontDoor);
    meshFrontDoor.position.set(2.25, 0, 0.05);
    coverGroup.add(meshFrontDoor);

    //Portada frontal
    var geometryCover = new THREE.PlaneGeometry(4.3, 6.3);
    var materialCover = new THREE.MeshBasicMaterial({ map: textureCover, side: THREE.DoubleSide });
    var meshCover = new THREE.Mesh(geometryCover, materialCover);
    meshCover.position.set(2.25, 0, 0.11);
    coverGroup.add(meshCover);
    
    return mainCaseGroup;
}