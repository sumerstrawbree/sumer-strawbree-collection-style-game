//Move the catcher with the left and right arrow keys to catch the falling objects. 

/* VARIABLES */
let catcher, fallingObject;
let score = 0;
let missedScore = 0;
let backgroundImg;
let catcherImg;
let fallingObjectImg;

/* PRELOAD LOADS FILES */
function preload(){
  backgroundImg = loadImage("assets/background.png")
  catcherImg = loadImage("assets/character.png");
fallingObjectImg = loadImage("assets/Strawberry.png");
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(400,400);

  // Resize images
  backgroundImg.resize(810,0);
  catcherImg.resize(130,0);
  fallingObjectImg.resize(50,0);
  
  //Create catcher 
  catcher = new Sprite(200, 400 - catcherImg.height / 2, catcherImg.width, catcherImg.height, "k");
  catcher.image = catcherImg;
  catcher.color = color(95,158,160);
  
  //Create falling object
  fallingObject = new Sprite(100,0,fallingObjectImg.width,fallingObjectImg.height);
  fallingObject.image = fallingObjectImg;
  fallingObject.color = color(0,128,128);
  fallingObject.vel.y = 2;
  fallingObject.rotationLock = true;
}

/* DRAW LOOP REPEATS */
function draw() {
  background(224,224,224);

  // Draw background
  image(backgroundImg, 0, 0);
  
  // Draw directions to screen
  fill("white");
  textSize(12);
  text("Help Sumer \nStrawbree by\nmoving her \nwith the \nleft and right \narrow keys to \ncatch the falling \nstrawberries!", width-100, 20);

  // Move catcher
  if (kb.pressing("left")) {
    catcher.vel.x = -3;
  } else if (kb.pressing("right")) {
    catcher.vel.x = 3;
  } else {
    catcher.vel.x = 0;
  }

  //Stop catcher at edges of screen
  if (catcher.x < 50) {
    catcher.x = 50;
  } else if (catcher.x > 350) {
    catcher.x = 350;
  }

  //Stop catcher at edges of screen
if (catcher.y < 50) {
  catcher.y = 50;
} else if (catcher.y > 400 - catcherImg.height / 2) {
  catcher.y = 400 - catcherImg.height / 2;
}

  //If fallingObject collides with catcher, move back to random position at top
  if (fallingObject.collides(catcher)) {
  fallingObject.y = 0;
  fallingObject.x = random(width);
  fallingObject.vel.y = random(1,5);
  fallingObject.direction = "down";
  score = score + 1;
  }

  //If fallingObject hits the ground, move back to random position at top  
 if (fallingObject.y >= height) {
    fallingObject.y = 0;
    fallingObject.x = random(width);
    fallingObject.vel.y = random(1,5);
    missedScore = missedScore + 1;
}
  
  // Draw the score to screen
  fill("white");
  textSize(20);
  text("Score = " + score, 10, 30);
  
  // Draw the missed scores to screen
  fill("white");
  textSize(20);
  text("Misses = " + missedScore, 10, 50);

  let affirmations = [
  "You're a winner!",
  "You're amazing!",
  "Keep shining!",
  "You've got this!",
  "You're unstoppable!",
  "Believe in yourself!"
];
  
  // Character encouragement
fill("white");
textSize(16);
textAlign(CENTER);

if (score >= 5 && score % 5 === 0) {
  let affirmationIndex = (score / 5 - 1) % affirmations.length;
  text(affirmations[affirmationIndex], catcher.x, catcher.y - catcherImg.height / 2 - 10);
}

textAlign(LEFT);

  //allSprites.debug = mouse.pressing()
}
