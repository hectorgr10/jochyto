import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function ESC00023({x=0,y=0,z=0} = {}) {

//OBJETOS  ✏️✏️✏️✏️  🪶
// CUERPO 
var geoAlfombra = new THREE.CircleGeometry(5.16, 32);
var tex = new THREE.TextureLoader().load('assets/cero.png');
var material1 = new THREE.MeshLambertMaterial({ 
    map: tex, 
    side: THREE.DoubleSide 
});
var alfombraBase = new THREE.Mesh(geoAlfombra, material1);
alfombraBase.rotation.x = -Math.PI / 2;
alfombraBase.position.set(0, 0.02, 0);
alfombraBase.scale.set(1.0, 0.936, 1.0); 

// BORDE
var geoBordeAlfombra = new THREE.TorusGeometry(5.16, 0.06, 16, 32);
var matBordeAlfombra = new THREE.MeshLambertMaterial({ color: 0xFFD54F });
var bordeAlfombra = new THREE.Mesh(geoBordeAlfombra, matBordeAlfombra);
bordeAlfombra.rotation.x = Math.PI / 2;
bordeAlfombra.position.set(0, 0.03, 0);
bordeAlfombra.scale.set(1.0, 0.936, 1.0);

var alfombra = new THREE.Group();
alfombra.add(alfombraBase, bordeAlfombra);
alfombra.position.set(0, 0, 0);
//scene.add(alfombra);

const ESC00023 = new THREE.Group();
    ESC00023.add(alfombra );
    ESC00023.position.set(x, y, z);

    return ESC00023;
}