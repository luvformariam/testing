// VARIABLES
let gameState = 'start';
let plantState = 'seed';
let wateringClicks = 0;
let timeLimit = 5;
let startTime;
let wateringMeter = 0;

// IMAGE VARIABLES
let farmBackground;
let seedImg;
let sproutImg;
let plantImg;

// PRELOAD LOADS FILES
function preload() {
    // Load background image
    farmBackground = loadImage('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80');
    
    // Load plant images (using simple placeholder URLs - you can replace with your own)
    seedImg = loadImage('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80');
    sproutImg = loadImage('https://images.unsplash.com/photo-1440581572325-0bea30075d9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80');
    plantImg = loadImage('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80');
}

// SETUP RUNS ONCE
function setup() {
    createCanvas(800, 600);
    textAlign(CENTER);
    textSize(24);
}

// DRAW LOOP REPEATS
function draw() {
    if (gameState === 'start') {
        drawStartScreen();
    } else if (gameState === 'gameplay') {
        drawGameplayScreen();
    } else if (gameState === 'win') {
        drawWinScreen();
    } else if (gameState === 'lose') {
        drawLoseScreen();
    }
}
function drawStartScreen() {
    background(10, 10, 30);
    fill(255);
    textSize(48);
    text('The Journey of Hope', width / 2, height / 3);
    textSize(20);
    text('Click to grow your plant!', width / 2, height / 2.2);
    fill(0, 100, 200);
    rect(width / 2 - 75, height / 2 + 50, 150, 40, 10);
    fill(255);
    textSize(18);
    text("Start", width / 2, height / 2 + 75);
}

function drawGameplayScreen() {
    // Draw farm background image
    if (farmBackground) {
        image(farmBackground, 0, 0, width, height);
    } else {
        background(173, 216, 230); // Fallback color
    }
    drawGround();
    drawPlant(width / 2, height / 2 + 100);
    drawWateringMeter();
    if (millis() - startTime > timeLimit * 1000) {
        if (plantState !== 'plant') {
            gameState = 'lose';
        }
    }
    if (plantState === 'plant') {
        gameState = 'win';
    }
}

function drawWinScreen() {
    if (farmBackground) {
        image(farmBackground, 0, 0, width, height);
        // Add semi-transparent overlay for better text readability
        fill(0, 150, 0, 100);
        rect(0, 0, width, height);
    } else {
        background(150, 200, 150);
    }
    fill(255);
    textSize(48);
    text('Congrats! You grew a beautiful plant!', width / 2, height / 3);
    drawPlant(width / 2, height / 2 + 100);
    fill(0, 150, 0);
    rect(width / 2 - 75, width / 2 + 150, 150, 40, 10);
    fill(255);
    textSize(18);
    text("Play Again", width / 2, height / 2 + 175);
}

function drawLoseScreen() {
    background(200, 80, 80);
    fill(255);
    textSize(48);
    text('The plant withered away...', width / 2, height / 3);
    fill(150, 0, 0);
    rect(width / 2 - 75, height / 2 + 50, 150, 40, 10);
    fill(255);
    textSize(18);
    text("Try Again", width / 2, height / 2 + 75);
}

function drawGround() {
    fill(139, 69, 19);
    rect(0, height / 2 + 50, width, height / 2 - 50);
}

function drawPlant(x, y) {
    switch (plantState) {
        case 'seed':
            if (seedImg) {
                imageMode(CENTER);
                image(seedImg, x, y, 40, 30);
            } else {
                // Fallback drawing
                fill(88, 41, 0);
                ellipse(x, y, 20, 15);
            }
            break;
        case 'sprout':
            if (sproutImg) {
                imageMode(CENTER);
                image(sproutImg, x, y - 25, 60, 80);
            } else {
                // Fallback drawing
                fill(139, 69, 19);
                rect(x - 3, y - 50, 6, 50);
                fill(34, 139, 34);
                triangle(x - 20, y - 40, x, y - 60, x + 20, y - 40);
            }
            break;
        case 'plant':
            if (plantImg) {
                imageMode(CENTER);
                image(plantImg, x, y - 50, 100, 120);
            } else {
                // Fallback drawing
                fill(139, 69, 19);
                rect(x - 5, y - 100, 10, 100);
                fill(34, 139, 34);
                ellipse(x - 20, y - 70, 30, 20);
                ellipse(x + 20, y - 70, 30, 20);
                fill(255, 255, 0);
                ellipse(x, y - 100, 30, 30);
            }
            break;
        case 'dead':
            fill(50);
            rect(x - 3, y - 50, 6, 50);
            break;
    }
}

function drawWateringMeter() {
    fill(200);
    rect(50, 50, 20, 100);
    fill(0, 100, 200);
    rect(50, 50 + (100 - wateringMeter), 20, wateringMeter);
    fill(255);
    text("Water", 60, 40);
}

function mousePressed() {
    if (gameState === 'start' && mouseX > width / 2 - 75 && mouseX < width / 2 + 75 && mouseY > height / 2 + 50 && mouseY < height / 2 + 90) {
        gameState = 'gameplay';
        startTime = millis();
    } else if (gameState === 'gameplay') {
        wateringClicks++;
        wateringMeter = min(100, wateringMeter + 30);
        if (wateringClicks === 1) {
            plantState = 'sprout';
        } else if (wateringClicks === 2) {
            plantState = 'plant';
        }
    } else if (gameState === 'win' && mouseX > width / 2 - 75 && mouseX < width / 2 + 75 && mouseY > height / 2 + 150 && mouseY < height / 2 + 190) {
        resetGame();
    } else if (gameState === 'lose' && mouseX > width / 2 - 75 && mouseX < width / 2 + 75 && mouseY > height / 2 + 50 && mouseY < height / 2 + 90) {
        resetGame();
    }
}

function resetGame() {
    gameState = 'start';
    plantState = 'seed';
    wateringClicks = 0;
    wateringMeter = 0;
    startTime = 0;
}