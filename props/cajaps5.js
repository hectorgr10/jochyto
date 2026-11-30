import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function ESC0014({x=0,y=0,z=0}={}) {

//OBJETOS✏️✏️✏️✏️🪶

//Grupo principal
var grupoCajaPrincipal=new THREE.Group();
grupoCajaPrincipal.position.set(x,y,z);

//Carga de texturas individuales desde la carpeta assets
var cargadorTexturas=new THREE.TextureLoader();

var texturaDerecha=cargadorTexturas.load('assets/ps5derecha.png');
var texturaIzquierda=cargadorTexturas.load('assets/ps5izquierda.png');
var texturaArriba=cargadorTexturas.load('assets/ps5arriba.png');
var texturaAbajo=cargadorTexturas.load('assets/ps5abajo.png');
var texturaFrente=cargadorTexturas.load('assets/ps5frente.png');
var texturaAtras=cargadorTexturas.load('assets/ps5frente.png');

//Rotación
texturaArriba.center.set(0.5,0.5);
texturaArriba.rotation=Math.PI;

texturaAbajo.center.set(0.5,0.5);
texturaAbajo.rotation=Math.PI;

//Geometría de la caja de la consola
var geometriaCajaConsola=new THREE.BoxGeometry(7,8.5,3.2);

//Materiales para cada cara
var materiales=[
    new THREE.MeshBasicMaterial({map:texturaDerecha,side:THREE.DoubleSide}),//0 Derecha
    new THREE.MeshBasicMaterial({map:texturaIzquierda,side:THREE.DoubleSide}),//1 Izquierda
    new THREE.MeshBasicMaterial({map:texturaArriba,side:THREE.DoubleSide}),//2 Arriba
    new THREE.MeshBasicMaterial({map:texturaAbajo,side:THREE.DoubleSide}),//3 Abajo
    new THREE.MeshBasicMaterial({map:texturaFrente,side:THREE.DoubleSide}),//4 Frente
    new THREE.MeshBasicMaterial({map:texturaAtras,side:THREE.DoubleSide})//5 Atrás
];

//Malla principal de la caja de la PS5
var mallaCajaConsola=new THREE.Mesh(geometriaCajaConsola,materiales);
grupoCajaPrincipal.add(mallaCajaConsola);

return grupoCajaPrincipal;
}