import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function ESC0015({x=0,y=0,z=0}={}) {

//OBJETOS✏️✏️✏️✏️🪶

//Grupo principal
var grupoCajaPrincipal=new THREE.Group();
grupoCajaPrincipal.position.set(x,y,z);

//Carga de texturas individuales
var cargadorTexturas=new THREE.TextureLoader();

var texturaDerecha=cargadorTexturas.load('assets/xboxderecha.png');
var texturaIzquierda=cargadorTexturas.load('assets/xboxizquierda.png');
var texturaArriba=cargadorTexturas.load('assets/xboxarriba.png');
var texturaAbajo=cargadorTexturas.load('assets/xboxabajo.png');
var texturaFrente=cargadorTexturas.load('assets/xboxfrente.png');
var texturaAtras=cargadorTexturas.load('assets/xboxfrente.png');

//Rotación de tapas si es necesario
texturaArriba.center.set(0.5,0.5);
texturaArriba.rotation=Math.PI;

texturaAbajo.center.set(0.5,0.5);
texturaAbajo.rotation=Math.PI;

//Geometría de la caja de la consola
var geometriaCajaConsola=new THREE.BoxGeometry(6,8,3);

//Materiales para cada cara
var materiales=[
    new THREE.MeshBasicMaterial({map:texturaDerecha,side:THREE.DoubleSide}),//0 Derecha
    new THREE.MeshBasicMaterial({map:texturaIzquierda,side:THREE.DoubleSide}),//1 Izquierda
    new THREE.MeshBasicMaterial({map:texturaArriba,side:THREE.DoubleSide}),//2 Arriba
    new THREE.MeshBasicMaterial({map:texturaAbajo,side:THREE.DoubleSide}),//3 Abajo
    new THREE.MeshBasicMaterial({map:texturaFrente,side:THREE.DoubleSide}),//4 Frente
    new THREE.MeshBasicMaterial({map:texturaAtras,side:THREE.DoubleSide})//5 Atrás
];

//Malla principal de la caja de la Xbox Series X
var mallaCajaConsola=new THREE.Mesh(geometriaCajaConsola,materiales);
grupoCajaPrincipal.add(mallaCajaConsola);

return grupoCajaPrincipal;
}