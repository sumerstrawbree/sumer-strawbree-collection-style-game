
/* VARIABLES */
let catcher, fallingObject, rottenStrawberry;

let score = 0;
let livesLost = 0;

let maxLives = 5;

let gameOver = false;

let gameState = "start";
let loadingStartTime = 0;
let loadingDuration = 3000;

let startButton;
let tryAgainButton;

// +1 animation variables
let plusOneTimer = 0;
let plusOneX = 0;
let plusOneY = 0;

// -1 animation variables
let minusOneTimer = 0;
let minusOneX = 0;
let minusOneY = 0;

let backgroundImg;
let catcherImg;
let fallingObjectImg;
let rottenStrawberryImg;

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
  rottenStrawberryImg = loadImage("assets/Rottenstrawberry.png");
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(400, 400);

  // Resize images
  backgroundImg.resize(810, 0);
  catcherImg.resize(130, 0);
  fallingObjectImg.resize(50, 0);
  rottenStrawberryImg.resize(60, 0);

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
  fallingObject.vel.y = 0;
  fallingObject.rotationLock = true;

  // Create rotten strawberry
  rottenStrawberry = new Sprite(
    300, 50,
    rottenStrawberryImg.width,
    rottenStrawberryImg.height
  );

  rottenStrawberry.image = rottenStrawberryImg;
  rottenStrawberry.vel.x = 0;
  rottenStrawberry.vel.y = 0;
  rottenStrawberry.rotationLock = true;

  // Create Start button
  startButton = createButton("START GAME");
  startButton.position(145, 300);
  startButton.size(110, 40);
  startButton.mousePressed(startLoading);
  startButton.hide();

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
  image(backgroundImg, 0, 0);

  // START SCREEN
  if (gameState === "start") {
    showStartScreen();
    return;
  }

  // LOADING SCREEN
  if (gameState === "loading") {
    showLoadingScreen();
    return;
  }

  // GAME OVER SCREEN
  if (gameOver) {
    showGameOver();
    return;
  }

  // GAMEPLAY
  playGame();
}

/* START SCREEN */
function showStartScreen() {
  fallingObject.vel.y = 0;
  rottenStrawberry.vel.y = 0;

  fill(0, 0, 0, 150);
  rect(0, 0, width, height);

  fill("white");
  textAlign(CENTER);

  textSize(32);
  text("STRAWBERRY", width / 2, 115);
  text("CATCH!", width / 2, 155);

  textSize(16);
  text("Help Sumer catch the strawberries!", width / 2, 205);

  textSize(13);
  text("Avoid the rotten strawberries!", width / 2, 235);

  textAlign(LEFT);

  startButton.show();
}

/* START LOADING */
function startLoading() {
  gameState = "loading";
  loadingStartTime = millis();

  startButton.hide();
}

/* FAUX LOADING SCREEN */
function showLoadingScreen() {
  fill(0, 0, 0, 160);
  rect(0, 0, width, height);

  fill("white");
  textAlign(CENTER);

  textSize(30);
  text("GETTING READY...", width / 2, 155);

  // Loading bar background
  noStroke();
  fill(180);
  rect(70, 200, 260, 18);

  // Calculate loading progress
  let progress = (millis() - loadingStartTime) / loadingDuration;
  progress = constrain(progress, 0, 1);

  // Loading bar progress
  fill(255, 105, 180);
  rect(70, 200, 260 * progress, 18);

  textSize(14);
  text("Loading " + floor(progress * 100) + "%", width / 2, 245);

  textAlign(LEFT);

  // Start game after 3 seconds
  if (millis() - loadingStartTime >= loadingDuration) {
    beginGame();
  }
}

/* BEGIN GAME */
function beginGame() {
  gameState = "playing";

  // Reset scores and game variables
  score = 0;
  livesLost = 0;
  gameOver = false;
  currentAffirmation = "";

  // Reset animations
  plusOneTimer = 0;
  minusOneTimer = 0;

  // Reset catcher
  catcher.x = 200;
  catcher.y = 400 - catcherImg.height / 2;
  catcher.vel.x = 0;

  // Reset regular strawberry
  fallingObject.x = random(30, 370);
  fallingObject.y = 0;
  fallingObject.vel.x = 0;
  fallingObject.vel.y = 3;

  // Reset rotten strawberry
  rottenStrawberry.x = random(30, 370);
  rottenStrawberry.y = 50;
  rottenStrawberry.vel.x = 0;
  rottenStrawberry.vel.y = 3;

  // Hide buttons
  startButton.hide();
  tryAgainButton.hide();
}

/* GAMEPLAY */
function playGame() {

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

  // If regular strawberry collides with catcher
  if (fallingObject.collides(catcher)) {
    fallingObject.y = 0;
    fallingObject.x = random(30, 370);
    fallingObject.vel.x = 0;
    fallingObject.vel.y = 3;

    // Add one point
    score = score + 1;

    // Set +1 animation position and timer
    plusOneX = catcher.x;
    plusOneY = catcher.y - 40;
    plusOneTimer = millis();

    // Update affirmation every 5 points
    if (score % 5 === 0) {
      let affirmationIndex = (score / 5 - 1) % affirmations.length;
      currentAffirmation = affirmations[affirmationIndex];
    }
  }

  // If regular strawberry hits the ground
  if (fallingObject.y >= height) {
    fallingObject.y = 0;
    fallingObject.x = random(30, 370);
    fallingObject.vel.x = 0;
    fallingObject.vel.y = 3;

    // Lose one life
    livesLost = livesLost + 1;

    // Set -1 animation
    minusOneX = fallingObject.x;
    minusOneY = height - 40;
    minusOneTimer = millis();
  }

  // If rotten strawberry hits the ground
  if (rottenStrawberry.y >= height) {
    rottenStrawberry.y = 0;
    rottenStrawberry.x = random(30, 370);
    rottenStrawberry.vel.x = 0;
    rottenStrawberry.vel.y = 3;
  }

  // If catcher touches rotten strawberry
  if (rottenStrawberry.collides(catcher)) {
    rottenStrawberry.y = 0;
    rottenStrawberry.x = random(30, 370);
    rottenStrawberry.vel.x = 0;
    rottenStrawberry.vel.y = 3;

    // Lose one life
    livesLost = livesLost + 1;

    // Set -1 animation position and timer
    minusOneX = catcher.x;
    minusOneY = catcher.y - 40;
    minusOneTimer = millis();
  }

  // Check if player has lost all lives
  if (livesLost >= maxLives) {
    gameOver = true;

    catcher.vel.x = 0;
    fallingObject.vel.y = 0;
    rottenStrawberry.vel.y = 0;

    showGameOver();
    return;
  }

  // Display points
  fill("white");
  textSize(18);
  textAlign(LEFT);
  text("Points: " + score, 10, 30);

  // Display remaining lives
  fill("white");
  textSize(18);
  text("Lives: " + (maxLives - livesLost), 10, 55);

  // Display +1 temporarily
  if (millis() - plusOneTimer < 1000 && plusOneTimer > 0) {
    fill("green");
    textAlign(CENTER);
    textSize(18);

    let floatUp = (millis() - plusOneTimer) / 20;

    text("+1", plusOneX, plusOneY - floatUp);

    textAlign(LEFT);
  }

  // Display -1 temporarily
  if (millis() - minusOneTimer < 1000 && minusOneTimer > 0) {
    fill("red");
    textAlign(CENTER);
    textSize(18);

    let floatUp = (millis() - minusOneTimer) / 20;

    text("-1", minusOneX, minusOneY - floatUp);

    textAlign(LEFT);
  }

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
  fill(0, 0, 0, 180);
  rect(0, 0, width, height);

  fill("white");
  textAlign(CENTER);

  textSize(36);
  text("GAME OVER!", width / 2, 150);

  textSize(20);
  text("Final Score: " + score, width / 2, 200);
  text("Lives Used: " + livesLost, width / 2, 230);

  textSize(14);
  text("Better luck next time!", width / 2, 270);

  textAlign(LEFT);

  tryAgainButton.show();
}

/* RESTART GAME */
function restartGame() {
  beginGame();
}
