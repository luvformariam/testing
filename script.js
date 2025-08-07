
// VARIABLES
let gameState = 'start';
let plantState = 'seed';
let wateringClicks = 0;
let timeLimit = 8; // Changed to 8 seconds for more challenge
let startTime;
let wateringMeter = 0;
let lastWaterDecrease = 0;
let plantType = 'sunflower'; // Will be randomly selected

// PRELOAD LOADS FILES
function preload() {
    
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
    text('How to Play:', width / 2, height / 2.5);
    
    textSize(16);
    text('1. Click anywhere to water your plant', width / 2, height / 2.2);
    text('2. Keep the water meter full (blue bar on left)', width / 2, height / 2.05);
    text('3. Watch your plant grow (you\'ll get a random plant type!)', width / 2, height / 1.9);
    text('4. Survive for 8 seconds to win!', width / 2, height / 1.76);
    
    textSize(14);
    fill(255, 200, 200);
    text('Warning: If the water runs out, your plant will die!', width / 2, height / 1.6);
    
    fill(0, 100, 200);
    rect(width / 2 - 75, height / 2 + 100, 150, 40, 10);
    fill(255);
    textSize(18);
    text("Start", width / 2, height / 2 + 125);
}

function drawGameplayScreen() {
    background(173, 216, 230);
    drawGround();
    drawPlant(width / 2, height / 2 + 100);
    drawWateringMeter();
    drawTimer();
    
    // Decrease watering meter over time
    if (millis() - lastWaterDecrease > 500) { // Every 0.5 seconds
        wateringMeter = max(0, wateringMeter - 3);
        lastWaterDecrease = millis();
    }
    
    // Check if plant dies from lack of water
    if (wateringMeter <= 0 && plantState !== 'seed') {
        plantState = 'dead';
        gameState = 'lose';
    }
    
    // Check if time has expired
    let timeElapsed = (millis() - startTime) / 1000;
    if (timeElapsed > timeLimit) {
        if (plantState === 'plant' && wateringMeter > 0) {
            gameState = 'win';
        } else {
            gameState = 'lose';
        }
    }
}

function drawWinScreen() {
    background(150, 200, 150);
    fill(255);
    textSize(48);
    text('Congrats! You grew a beautiful plant!', width / 2, height / 3);
    drawPlant(width / 2, height / 2 + 100);
    fill(0, 150, 0);
    rect(width / 2 - 75, height / 2 + 150, 150, 40, 10);
    fill(255);
    textSize(18);
    text("Play Again", width / 2, height / 2 + 175);
}

function drawLoseScreen() {
    background(200, 80, 80);
    fill(255);
    textSize(48);
    if (plantState === 'dead') {
        text('The plant withered away...', width / 2, height / 3);
    } else {
        text('Time ran out!', width / 2, height / 3);
    }
    drawPlant(width / 2, height / 2 + 100);
    fill(150, 0, 0);
    rect(width / 2 - 75, height / 2 + 150, 150, 40, 10);
    fill(255);
    textSize(18);
    text("Try Again", width / 2, height / 2 + 175);
}

function drawGround() {
    fill(139, 69, 19);
    rect(0, height / 2 + 50, width, height / 2 - 50);
}

function drawPlant(x, y) {
    switch (plantState) {
        case 'seed':
            fill(88, 41, 0);
            ellipse(x, y, 20, 15);
            break;
        case 'sprout':
            drawSprout(x, y);
            break;
        case 'plant':
            drawMaturePlant(x, y);
            break;
        case 'dead':
            fill(100, 50, 0);
            rect(x - 3, y - 30, 6, 30);
            fill(139, 69, 19);
            ellipse(x - 10, y - 20, 15, 10);
            ellipse(x + 10, y - 15, 12, 8);
            break;
    }
}

function drawSprout(x, y) {
    // Basic stem for all plants
    fill(139, 69, 19);
    rect(x - 3, y - 50, 6, 50);
    fill(34, 139, 34);
    
    if (plantType === 'cactus') {
        // Cactus sprout - more rectangular
        fill(50, 150, 50);
        rect(x - 8, y - 45, 16, 40);
        fill(40, 120, 40);
        rect(x - 6, y - 45, 12, 40);
    } else {
        // Regular leaf sprout for other plants
        triangle(x - 20, y - 40, x, y - 60, x + 20, y - 40);
    }
}

function drawMaturePlant(x, y) {
    // Draw stem
    fill(139, 69, 19);
    
    switch (plantType) {
        case 'sunflower':
            rect(x - 5, y - 100, 10, 100);
            fill(34, 139, 34);
            ellipse(x - 20, y - 70, 30, 20);
            ellipse(x + 20, y - 70, 30, 20);
            // Sunflower head
            fill(255, 165, 0);
            ellipse(x, y - 100, 35, 35);
            fill(139, 69, 19);
            ellipse(x, y - 100, 15, 15);
            break;
            
        case 'rose':
            rect(x - 4, y - 90, 8, 90);
            fill(34, 139, 34);
            ellipse(x - 15, y - 60, 25, 15);
            ellipse(x + 15, y - 65, 25, 15);
            // Rose flower
            fill(220, 20, 60);
            ellipse(x, y - 90, 25, 25);
            fill(139, 0, 0);
            ellipse(x, y - 90, 12, 12);
            break;
            
        case 'tulip':
            rect(x - 3, y - 85, 6, 85);
            fill(34, 139, 34);
            ellipse(x - 12, y - 55, 20, 12);
            ellipse(x + 12, y - 60, 20, 12);
            // Tulip flower
            fill(255, 20, 147);
            ellipse(x - 8, y - 85, 16, 25);
            ellipse(x + 8, y - 85, 16, 25);
            ellipse(x, y - 90, 16, 25);
            break;
            
        case 'cactus':
            // No traditional stem for cactus
            fill(50, 150, 50);
            rect(x - 12, y - 80, 24, 80);
            fill(40, 120, 40);
            rect(x - 10, y - 80, 20, 80);
            // Cactus arms
            rect(x - 25, y - 60, 15, 6);
            rect(x + 10, y - 45, 15, 6);
            // Cactus flower
            fill(255, 105, 180);
            ellipse(x, y - 80, 15, 15);
            break;
            
        case 'vine':
            rect(x - 3, y - 70, 6, 70);
            fill(34, 139, 34);
            // Vine leaves
            ellipse(x - 15, y - 60, 18, 12);
            ellipse(x + 18, y - 50, 18, 12);
            ellipse(x - 12, y - 40, 18, 12);
            ellipse(x + 15, y - 30, 18, 12);
            // Small purple flowers
            fill(138, 43, 226);
            ellipse(x - 15, y - 65, 8, 8);
            ellipse(x + 18, y - 55, 8, 8);
            ellipse(x - 12, y - 45, 8, 8);
            break;
    }
}

function drawWateringMeter() {
    fill(200);
    rect(50, 50, 20, 100);
    fill(0, 100, 200);
    rect(50, 50 + (100 - wateringMeter), 20, wateringMeter);
    fill(255);
    textSize(16);
    text("Water", 60, 40);
}

function drawTimer() {
    let timeElapsed = (millis() - startTime) / 1000;
    let timeRemaining = max(0, timeLimit - timeElapsed);
    
    fill(255);
    textSize(20);
    text("Time: " + timeRemaining.toFixed(1) + "s", width - 100, 40);
    
    // Timer bar
    fill(200);
    rect(width - 150, 50, 100, 15);
    fill(timeRemaining < 3 ? color(255, 0, 0) : color(0, 255, 0));
    rect(width - 150, 50, (timeRemaining / timeLimit) * 100, 15);
}

function mousePressed() {
    if (gameState === 'start' && mouseX > width / 2 - 75 && mouseX < width / 2 + 75 && mouseY > height / 2 + 100 && mouseY < height / 2 + 140) {
        gameState = 'gameplay';
        startTime = millis();
        lastWaterDecrease = millis();
        // Randomly select a plant type
        let plantTypes = ['sunflower', 'rose', 'tulip', 'cactus', 'vine'];
        plantType = plantTypes[Math.floor(Math.random() * plantTypes.length)];
    } else if (gameState === 'gameplay') {
        // Only water if plant is not dead
        if (plantState !== 'dead') {
            wateringClicks++;
            wateringMeter = min(100, wateringMeter + 25);
            
            // Plant growth stages require sufficient watering
            if (wateringClicks >= 2 && wateringMeter > 30) {
                plantState = 'sprout';
            }
            if (wateringClicks >= 4 && wateringMeter > 60) {
                plantState = 'plant';
            }
        }
    } else if (gameState === 'win' && mouseX > width / 2 - 75 && mouseX < width / 2 + 75 && mouseY > height / 2 + 150 && mouseY < height / 2 + 190) {
        resetGame();
    } else if (gameState === 'lose' && mouseX > width / 2 - 75 && mouseX < width / 2 + 75 && mouseY > height / 2 + 150 && mouseY < height / 2 + 190) {
        resetGame();
    }
}

function resetGame() {
    gameState = 'start';
    plantState = 'seed';
    wateringClicks = 0;
    wateringMeter = 0;
    startTime = 0;
    lastWaterDecrease = 0;
    plantType = 'sunflower'; // Reset to default
}
