//Constantes para escribir menos de la biblioteca de Matter
const Engine = Matter.Engine;
const Render = Matter.Render;
const World = Matter.World;
const Bodies = Matter.Bodies;
const Constraint = Matter.Constraint;
const Body = Matter.Body;
const Composites = Matter.Composites;
const Composite = Matter.Composite;

//variables de matter que no pueden cambiar su valor
let engine;
let world;

// variables normales
var ground;
var rope1, rope2, rope3, fruta, fruta_const1, fruta_const2 ;
var bgimg,sandia,conejoimg, conejo, boton1, boton2 ;
var parpadeo,comiendo,triste;
var cancion, sonidotriste, sonidocortar, sonidocomer;
var botonmute, burbuja, burbujaimg, sueloalto;

function preload(){
  burbujaimg = loadImage("bubble.png");
  sandia = loadImage ("melon.png");
  bgimg = loadImage ("background.png");
  conejoimg = loadImage ("Rabbit-01.png");
  parpadeo = loadAnimation("blink_1.png","blink_2.png","blink_3.png"  );
  comiendo = loadAnimation("eat_0.png","eat_1.png","eat_2.png","eat_3.png","eat_4.png");
  triste = loadAnimation("sad_1.png","sad_2.png","sad_3.png");
  
  cancion = loadSound("sound1.mp3");
 sonidotriste = loadSound("sad.wav");
 sonidocortar = loadSound("rope_cut.mp3");
 sonidocomer = loadSound("eating_sound.mp3");

  parpadeo.playing = true;
  triste.playing = true;
  comiendo.playing = true;

  triste.looping = false;
  comiendo.looping = false;
  
}

function setup() {
  createCanvas(500,700);
  frameRate(80);
  engine = Engine.create();
  world = engine.world;

  cancion.play();
  cancion.setVolume(0.1);

  parpadeo.frameDelay = 20;
  comiendo.frameDelay = 20;
  triste.frameDelay = 20;

  boton1 = createImg("cut_btn.png");
  boton1.position(200,320);
  boton1.size(50,50);
  boton1.mouseClicked(drop1);

  boton2 = createImg("cut_btn.png");
  boton2.position(30,420);
  boton2.size(50,50);
  boton2.mouseClicked(drop2);


  rope1 = new Rope(4,{x:230,y:330});
  rope2 = new Rope(4,{x:50,y:450});

  botonmute = createImg("mute.png");
  botonmute.position(450,20);
  botonmute.size(50,50);
  botonmute.mouseClicked(mute);

  burbuja = createSprite(290,460,20,20);
  burbuja.addImage(burbujaimg);
  burbuja.scale = 0.1;

  conejo = createSprite(270,100,100,100);
  conejo.scale = 0.2;

  conejo.addAnimation("parpadeo", parpadeo);
  conejo.addAnimation("comiendo", comiendo);
  conejo.addAnimation("triste", triste);
  conejo.changeAnimation("parpadeo") ;

  sueloalto =new Ground(300,170,100,10);
  ground = new Ground(200,690,600,20);

  fruta = Bodies.circle(300,300,20);
  Composite.add(rope1.body,fruta);

  fruta_const1 = new Link(rope1,fruta)
  fruta_const2 = new Link(rope2,fruta)


  rectMode(CENTER);
  ellipseMode(RADIUS);
  textSize(50)
  imageMode(CENTER);
  
}

function draw() 
{
  background(51);
  image(bgimg,0,0,1000,1500);

  if(fruta!=null){
    image(sandia,fruta.position.x,fruta.position.y,70,70);
  }

  ground.show();
  rope1.show();
  rope2.show(); 
  sueloalto.show();
  

  Engine.update(engine);

  if (collide(fruta,conejo,100)==true){
    drop1();
    burbuja.visible=false;
    World.remove(engine.world,fruta);
    fruta = null;
    conejo.changeAnimation("comiendo");
    sonidocomer.play();
  }

  //not super needed the problem was down where the collide was destructive
  //added here a check for fruta not being null else we cant do this collision
  if(fruta != null && collide(fruta,burbuja,40)==true){
    engine.world.gravity.y = -1;
    burbuja.position.x = fruta.position.x;
    burbuja.position.y = fruta.position.y;
  }
  
  if(fruta!=null && fruta.position.y>=650){
    conejo.changeAnimation("triste");
    cancion.stop();
    sonidotriste.play();
    fruta = null;
  }
  

 drawSprites();
   
}

function drop1(){
  sonidocortar.play();
  rope1.break();
  fruta_const1.detach();
  fruta_const1 = null;
}
function drop2(){
  sonidocortar.play();
  rope2.break();
  fruta_const2.detach();
  fruta_const2 = null;
}




function collide(body, sprite, d){
  if (body!=null){
     var distancia = dist(body.position.x,body.position.y,sprite.position.x,sprite.position.y)
     if(distancia<=d){
      return true;
     }
  }else{
    return false;
  }

}

function mute(){
  if(cancion.isPlaying()){
    cancion.stop();
  }
  else{
    cancion.play();
  }
}