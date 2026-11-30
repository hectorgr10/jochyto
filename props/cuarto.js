import * as THREE from "../js/three.module.js";

export default function ESC0001({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

// PISO 
var geometryPiso = new THREE.CylinderGeometry(100, 100, 0.2, 6);
var materialPiso = new THREE.MeshLambertMaterial({ color: 0x787746});
var piso = new THREE.Mesh(geometryPiso, materialPiso);
piso.position.set(0, 0, 0);
//scene.add(piso);


// PARED 
var geometryPared1 = new THREE.BoxGeometry(0.5, 75, 100);
var materialPared1 = new THREE.MeshLambertMaterial({ color: 0x5C2C16, side: THREE.DoubleSide });
var pared1 = new THREE.Mesh(geometryPared1, materialPared1);
pared1.position.set(-86.6, 37, 0);
//scene.add(pared1);

var geometryPared1 = new THREE.BoxGeometry(0.5, 75, 100);
var materialPared1 = new THREE.MeshLambertMaterial({ color: 0x5C2C16, side: THREE.DoubleSide });
var pared2 = new THREE.Mesh(geometryPared1, materialPared1);
pared2.position.set(-44.3,37, -73.2);
pared2.rotation.y = -Math.PI / 3;
//scene.add(pared2);

var geometryPared3 = new THREE.BoxGeometry(0.5, 75, 100);
var pared3 = new THREE.Mesh(geometryPared3, materialPared1);
pared3.position.set(43.3, 37, -75);
pared3.rotation.y = -2 * Math.PI / 3;
//scene.add(pared3);

var geometryPared1 = new THREE.BoxGeometry(0.5, 75, 100);
var materialPared1 = new THREE.MeshLambertMaterial({ color: 0x5C2C16, side: THREE.DoubleSide });
var pared4 = new THREE.Mesh(geometryPared1, materialPared1);
pared4.position.set(44.3, 37, 73.2);
pared4.rotation.y = -Math.PI / 3;
//scene.add(pared4);

var geometryPared5 = new THREE.BoxGeometry(0.5, 75, 100);
var materialPared1 = new THREE.MeshLambertMaterial({ color: 0x5C2C16, side: THREE.DoubleSide });
var pared5 = new THREE.Mesh(geometryPared5, materialPared1);
pared5.position.set(-43.3, 37, 75);
pared5.rotation.y = -2 * Math.PI / 3;
//scene.add(pared5);

// VENTANA 

var geometryVentana2 = new THREE.BoxGeometry(0.6, 32.4, 75);
var tex = new THREE.TextureLoader().load('assets/nav.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var ventana2 = new THREE.Mesh(geometryVentana2, material1);
ventana2.position.set(-44.3, 30, -73.2);
ventana2.rotation.y = -Math.PI / 3;
//scene.add(ventana2);

var geometryVentana3 = new THREE.BoxGeometry(0.6, 30, 57.3);
var tex = new THREE.TextureLoader().load('assets/nav.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var ventana3 = new THREE.Mesh(geometryVentana3, material1);
ventana3.position.set(38, 31, -75);
ventana3.rotation.y = -2 * Math.PI / 3;
//scene.add(ventana3);

var geometryVentana4 = new THREE.BoxGeometry(0.6, 50, 33.3);
var tex = new THREE.TextureLoader().load('assets/nav.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var ventana4 = new THREE.Mesh(geometryVentana4, material1);
ventana4.position.set(44.3, 40, 73.2);
ventana4.rotation.y = -Math.PI / 3;
//scene.add(ventana4);

// Pilar 
var geometryPilar1 = new THREE.CylinderGeometry(1.5, 1.5, 75, 16);
var materialPilar1 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var pilar1 = new THREE.Mesh(geometryPilar1, materialPilar1);
pilar1.position.set(86.6, 37, 50);
//scene.add(pilar1);

var geometryPilar2 = new THREE.CylinderGeometry(1.5, 1.5, 75, 16);
var materialPilar2 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var pilar2 = new THREE.Mesh(geometryPilar2, materialPilar2);
pilar2.position.set(86.6,37, -50);
//scene.add(pilar2);

var geometryPilar3 = new THREE.CylinderGeometry(1.5, 1.5, 75, 16);
var materialPilar3 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var pilar3 = new THREE.Mesh(geometryPilar3, materialPilar3);
pilar3.position.set(-1, 37, -100);
//scene.add(pilar3);

var geometryPilar4 = new THREE.CylinderGeometry(1.5, 1.5,75, 16);
var materialPilar4 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var pilar4 = new THREE.Mesh(geometryPilar4, materialPilar4);
pilar4.position.set(-86.6, 37, -50);
//scene.add(pilar4);

var geometryPilar5 = new THREE.CylinderGeometry(1.5, 1.5, 75, 16);
var materialPilar5 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var pilar5 = new THREE.Mesh(geometryPilar5, materialPilar5);
pilar5.position.set(-85.6, 37, 50);
//scene.add(pilar5);

var geometryPilar6 = new THREE.CylinderGeometry(1.5, 1.5, 75, 16);
var materialPilar6 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var pilar6 = new THREE.Mesh(geometryPilar6, materialPilar6);
pilar6.position.set(0, 37, 100);
//scene.add(pilar6);

// Marco 
var geometryMarco2 = new THREE.BoxGeometry(0.55, 35, 77.5);
var materialMarco2 = new THREE.MeshLambertMaterial({ color: 0x381B0C }); 
var marco2 = new THREE.Mesh(geometryMarco2, materialMarco2);
marco2.position.set(-44.3, 30, -73.2);
marco2.rotation.y = -Math.PI / 3;
//scene.add(marco2);

var geometryMarco3 = new THREE.BoxGeometry(0.55, 33.1, 60);
var materialMarco = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var marco3 = new THREE.Mesh(geometryMarco3, materialMarco);
marco3.position.set(38, 30, -75);
marco3.rotation.y = -2 * Math.PI / 3;
//scene.add(marco3);

var geometryMarco4 = new THREE.BoxGeometry(0.55, 53, 36.6);
var materialMarco4 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var marco4 = new THREE.Mesh(geometryMarco4, materialMarco4);
marco4.position.set(44.3, 40, 73.2);
marco4.rotation.y = -Math.PI / 3;
//scene.add(marco4);


// Reja 
var geometryReja2 = new THREE.BoxGeometry(0.7, 34, 4.1);
var materialReja2 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var reja2 = new THREE.Mesh(geometryReja2, materialReja2);
reja2.position.set(-44.3, 30, -73.2);
reja2.rotation.y = -Math.PI / 3;
//scene.add(reja2);

var geometryRejaHoriz2 = new THREE.BoxGeometry(0.7, 2, 77);
var materialReja2 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var rejaHoriz2 = new THREE.Mesh(geometryRejaHoriz2, materialReja2);
rejaHoriz2.position.set(-44.3, 31, -73.2);
rejaHoriz2.rotation.y = -Math.PI / 3;
//scene.add(rejaHoriz2);

var geometryRejaVert3 = new THREE.BoxGeometry(0.7, 32.2, 2.5);
var materialMarco = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var rejaVert3 = new THREE.Mesh(geometryRejaVert3, materialMarco);
rejaVert3.position.set(38, 30, -75);
rejaVert3.rotation.y = -2 * Math.PI / 3;
//scene.add(rejaVert3);

var geometryRejaHoriz3 = new THREE.BoxGeometry(0.7, 1.5, 60.1);
var materialMarco = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var rejaHoriz3 = new THREE.Mesh(geometryRejaHoriz3, materialMarco);
rejaHoriz3.position.set(38, 31, -75);
rejaHoriz3.rotation.y = -2 * Math.PI / 3;
//scene.add(rejaHoriz3);

var geometryRejaVert4 = new THREE.BoxGeometry(0.7, 53, 2.5);
var materialReja4 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var rejaVert4 = new THREE.Mesh(geometryRejaVert4, materialReja4);
rejaVert4.position.set(44.3, 40, 73.2);
rejaVert4.rotation.y = -Math.PI / 3;
//scene.add(rejaVert4);

var geometryRejaHoriz4 = new THREE.BoxGeometry(0.7, 1.5, 33.3);
var materialReja4 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var rejaHoriz4 = new THREE.Mesh(geometryRejaHoriz4, materialReja4);
rejaHoriz4.position.set(44.3, 41, 73.2);
rejaHoriz4.rotation.y = -Math.PI / 3;
//scene.add(rejaHoriz4);

var geometryPiso = new THREE.CylinderGeometry(70, 100, 30, 6,1, true);
var materialPiso = new THREE.MeshLambertMaterial({ color: 0x787746,side: THREE.DoubleSide});
var techo = new THREE.Mesh(geometryPiso, materialPiso);
techo.position.set(0, 88.5, 0);

var geometryPiso = new THREE.CylinderGeometry(0, 70, 30, 6,1, true);
var materialPiso = new THREE.MeshLambertMaterial({ color: 0x704E49,side: THREE.DoubleSide});
var techo1 = new THREE.Mesh(geometryPiso, materialPiso);
techo1.position.set(0, 118.5, 0);

//cuarto
var geometrycuadro1 = new THREE.BoxGeometry(80,0.5,97);
var materialcuadro1 = new THREE.MeshLambertMaterial({color:0x787746, side: THREE.DoubleSide});
var pa  = new THREE.Mesh(geometrycuadro1 ,materialcuadro1 );
//scene.add(pa );
pa.position.set(126, 0,0 );

var geometrycuadro1 = new THREE.BoxGeometry(80,75,0.5);
var materialcuadro1 = new THREE.MeshLambertMaterial({color:0x5C2C16, side: THREE.DoubleSide});
var t  = new THREE.Mesh(geometrycuadro1 ,materialcuadro1 );
//scene.add(t );
t.position.set(126, 37,50 );

var geometrycuadro1 = new THREE.BoxGeometry(80,75,0.5);
var materialcuadro1 = new THREE.MeshLambertMaterial({color:0x5C2C16, side: THREE.DoubleSide});
var t1  = new THREE.Mesh(geometrycuadro1 ,materialcuadro1 );
//scene.add(t1 );
t1.position.set(126, 37,-50 );

var geometrycuadro1 = new THREE.BoxGeometry(0.5,75,35);
var materialcuadro1 = new THREE.MeshLambertMaterial({color:0x5C2C16, side: THREE.DoubleSide});
var t2  = new THREE.Mesh(geometrycuadro1 ,materialcuadro1 );
//scene.add(t2 );
t2.position.set(166, 37,32 );

var geometrycuadro1 = new THREE.BoxGeometry(0.5,75,35);
var materialcuadro1 = new THREE.MeshLambertMaterial({color:0x5C2C16, side: THREE.DoubleSide});
var t3  = new THREE.Mesh(geometrycuadro1 ,materialcuadro1 );
//scene.add(t3 );
t3.position.set(166, 37,-32 );

var geometrycuadro1 = new THREE.BoxGeometry(0.5,41,35);
var materialcuadro1 = new THREE.MeshLambertMaterial({color:0x5C2C16, side: THREE.DoubleSide});
var t4  = new THREE.Mesh(geometrycuadro1 ,materialcuadro1 );
//scene.add(t4);
t4.position.set(166, 54,0 );

var geometryPilar1 = new THREE.CylinderGeometry(1.5, 1.5, 75, 16);
var materialPilar1 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var p = new THREE.Mesh(geometryPilar1, materialPilar1);
p.position.set(166, 37, 50);
//scene.add(p);

var geometryPilar1 = new THREE.CylinderGeometry(1.5, 1.5, 75, 16);
var materialPilar1 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var p1 = new THREE.Mesh(geometryPilar1, materialPilar1);
p1.position.set(166, 37, -50);
//scene.add(p1);

//puerta
var geometryPilar1 = new THREE.CylinderGeometry(1.5, 1.5, 35, 16);
var materialPilar1 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var p2 = new THREE.Mesh(geometryPilar1, materialPilar1);
p2.position.set(166, 17, 14);
//scene.add(p2);

var geometryPilar1 = new THREE.CylinderGeometry(1.5, 1.5, 35, 16);
var materialPilar1 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var p3 = new THREE.Mesh(geometryPilar1, materialPilar1);
p3.position.set(166, 17, -14);
//scene.add(p3);

var geometryPilar1 = new THREE.CylinderGeometry(1.5, 1.5, 30, 16);
var materialPilar1 = new THREE.MeshLambertMaterial({ color: 0x381B0C });
var p4 = new THREE.Mesh(geometryPilar1, materialPilar1);
p4.position.set(166, 36, 0);
p4.rotation.x = -Math.PI / 2;
//scene.add(p4);

var geometrycuadro1 = new THREE.BoxGeometry(0.5,33,25);
var tex = new THREE.TextureLoader().load('assets/puerta.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var pue  = new THREE.Mesh(geometrycuadro1 ,material1 );
//scene.add(pue);
pue.rotation.y = Math.PI / 4;
pue.position.set(175, 17 ,22 );

//techo
var geometrycuadro1 = new THREE.BoxGeometry(80,0.5,10);
var materialcuadro1 = new THREE.MeshLambertMaterial({color:0x704E49, side: THREE.DoubleSide});
var pa1  = new THREE.Mesh(geometrycuadro1 ,materialcuadro1 );
//scene.add(pa1 );
pa1.position.set(126,74 ,45 );

var geometrycuadro1 = new THREE.BoxGeometry(80,0.5,10);
var materialcuadro1 = new THREE.MeshLambertMaterial({color:0x704E49, side: THREE.DoubleSide});
var pa2  = new THREE.Mesh(geometrycuadro1 ,materialcuadro1 );
//scene.add(pa2 );
pa2.position.set(126,74 ,-45 );

var geometryPiso = new THREE.CylinderGeometry(0, 58, 30, 4,1, true);
var materialPiso = new THREE.MeshLambertMaterial({ color: 0x704E49,side: THREE.DoubleSide});
var techo3 = new THREE.Mesh(geometryPiso, materialPiso);
techo3.position.set(125, 89, 0);
techo3.rotation.y = Math.PI / 4;
//scene.add(techo3);

const ESC0001 = new THREE.Group();
ESC0001.add(techo,techo1,techo3,piso,pared1,pared2,pared3,pared4,pared5,ventana2,ventana3,ventana4,pilar1,pilar2,
    pilar3,pilar4,pilar5,pilar6,marco2,marco3,marco4,reja2,rejaHoriz2,rejaVert3,rejaHoriz3,rejaVert4,
    rejaHoriz4,pa,pa1,pa2,pue,p,p1,p2,p3,p4,t,t1,t2,t3,t4);
ESC0001.position.set (x,y,z);
return ESC0001;
}