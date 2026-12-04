
// Move the catcher with the left and right arrow keys to catch the falling objects.

/* VARIABLES */
let catcher, fallingObject;
let score = 0;
let missedScore = 0;

let gameOver = false;
let maxMisses = 5;
let tryAgainButton;

let backgroundImg;
let catcherImg;
let fallingObjectImg;

let affirmations = [
  "You're a winner!",
  "You're amazing!",
  "Keep shining!",
  "You've got this!",
  "You're unstoppable!",
  "Believe in yourself!"
];

let currentAffirmation = "";

/* PRELOAD LOADS FILES */
function preload() {
  backgroundImg = loadImage("assets/background.png");
  catcherImg = loadImage("assets/character.png");
  fallingObjectImg = loadImage("assets/Strawberry.png");
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(400, 400);

  // Resize images
  backgroundImg.resize(810, 0);
  catcherImg.resize(130, 0);
  fallingObjectImg.resize(50, 0);

  // Create catcher
  catcher = new Sprite(
    200,
    400 - catcherImg.height / 2,
    catcherImg.width,
    catcherImg.height,
    "k"
  );

  catcher.image = catcherImg;
  catcher.color = color(95, 158, 160);

  // Create regular strawberry
  fallingObject = new Sprite(
    100, 0,
    fallingObjectImg.width,
    fallingObjectImg.height
  );

  fallingObject.image = fallingObjectImg;
  fallingObject.vel.x = 0;
  fallingObject.vel.y = 3;
  fallingObject.rotationLock = true;

  // Create Try Again button
  tryAgainButton = createButton("TRY AGAIN");
  tryAgainButton.position(145, 300);
  tryAgainButton.size(110, 35);
  tryAgainButton.mousePressed(restartGame);
  tryAgainButton.hide();
}

/* DRAW LOOP REPEATS */
function draw() {
  background(224, 224, 224);

  // Draw background
  image(backgroundImg, 0, 0);

  // Show Game Over screen
  if (gameOver) {
    showGameOver();
    return;
  }

  // Draw directions
  fill("white");
  textSize(12);
  text(
    "Help Sumer \nStrawbree by\nmoving her \nwith the \nleft and right \narrow keys to \ncatch the falling \nstrawberries!",
    width - 100, 20
  );

  // Move catcher
  if (kb.pressing("left")) {
    catcher.vel.x = -3;
  } else if (kb.pressing("right")) {
    catcher.vel.x = 3;
  } else {
    catcher.vel.x = 0;
  }

  // Stop catcher at left and right edges
  if (catcher.x < 50) {
    catcher.x = 50;
  } else if (catcher.x > 350) {
    catcher.x = 350;
  }

  // Stop catcher at top and bottom edges
  if (catcher.y < 50) {
    catcher.y = 50;
  } else if (catcher.y > 400 - catcherImg.height / 2) {
    catcher.y = 400 - catcherImg.height / 2;
  }

  // If strawberry collides with catcher
  if (fallingObject.collides(catcher)) {
    fallingObject.y = 0;
    fallingObject.x = random(30, 370);
    fallingObject.vel.x = 0;
    fallingObject.vel.y = 3;

    score = score + 1;

    // Update affirmation every 5 points
    if (score % 5 === 0) {
      let affirmationIndex = (score / 5 - 1) % affirmations.length;
      currentAffirmation = affirmations[affirmationIndex];
    }
  }

  // If strawberry hits the ground
  if (fallingObject.y >= height) {
    fallingObject.y = 0;
    fallingObject.x = random(30, 370);
    fallingObject.vel.x = 0;
    fallingObject.vel.y = 3;

    missedScore = missedScore + 1;
  }

  // Check if player has missed too many strawberries
  if (missedScore >= maxMisses) {
    gameOver = true;

    catcher.vel.x = 0;
    fallingObject.vel.y = 0;

    showGameOver();
    return;
  }

  // Draw score
  fill("white");
  textSize(20);
  textAlign(LEFT);
  text("Score = " + score, 10, 30);

  // Draw missed score
  fill("white");
  textSize(20);
  text("Misses = " + missedScore, 10, 50);

  // Character encouragement
  fill("white");
  textSize(16);
  textAlign(CENTER);

  if (currentAffirmation !== "") {
    text(
      currentAffirmation,
      catcher.x,
      catcher.y - catcherImg.height / 2 - 10
    );
  }

  textAlign(LEFT);
}

/* GAME OVER SCREEN */
function showGameOver() {
  // Dark overlay
  fill(0, 0, 0, 180);
  rect(0, 0, width, height);

  // Game over message
  fill("white");
  textAlign(CENTER);

  textSize(36);
  text("GAME OVER!", width / 2, 150);

  textSize(20);
  text("Final Score: " + score, width / 2, 200);
  text("Total Misses: " + missedScore, width / 2, 230);

  textSize(14);
  text("Better luck next time!", width / 2, 270);

  textAlign(LEFT);

  tryAgainButton.show();
}

/* RESTART GAME */
function restartGame() {
  // Reset scores
  score = 0;
  missedScore = 0;
  gameOver = false;
  currentAffirmation = "";

  // Reset catcher
  catcher.x = 200;
  catcher.y = 400 - catcherImg.height / 2;
  catcher.vel.x = 0;

  // Reset strawberry
  fallingObject.x = random(30, 370);
  fallingObject.y = 0;
  fallingObject.vel.x = 0;
  fallingObject.vel.y = 3;

  // Hide Try Again button
  tryAgainButton.hide();
}
