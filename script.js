// VARIABLES
let gameState = 'start';
let plantStates = ['seed', 'seed', 'seed']; // Three plants
let plantTypes = ['sunflower', 'sunflower', 'sunflower']; // Will be randomly selected
let wateringClicks = [0, 0, 0]; // Clicks for each plant
let timeLimit = 25; // Changed to 25 seconds
let startTime;
let wateringMeters = [0, 0, 0]; // Water level for each plant
let lastWaterDecrease = 0;
let plantsGrown = 0; // Track how many plants have been fully grown
let hopeBlossomUnlocked = false;
let hopeBlossomState = 'locked'; // 'locked', 'seed', 'sprout', 'plant'
let hopeBlossomWaterClicks = 0;
let hopeBlossomWaterMeter = 0;
let plantPositions = [
    {x: 200, y: 450},
    {x: 400, y: 450},
    {x: 600, y: 450}
];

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
    // Create a plant-themed gradient background
    for (let i = 0; i <= height; i++) {
        let inter = map(i, 0, height, 0, 1);
        let c = lerpColor(color(135, 206, 235), color(34, 139, 34), inter); // Sky blue to forest green
        stroke(c);
        line(0, i, width, i);
    }
    
    // Add some decorative plant silhouettes in the background
    fill(20, 80, 20, 100); // Semi-transparent dark green
    // Tree silhouettes
    ellipse(100, height - 100, 80, 120);
    ellipse(150, height - 80, 60, 100);
    ellipse(650, height - 120, 100, 140);
    ellipse(700, height - 90, 70, 110);
    
    // Grass silhouettes at bottom
    for (let x = 0; x < width; x += 20) {
        let grassHeight = random(20, 40);
        rect(x, height - grassHeight, 15, grassHeight);
    }
    
    fill(255);
    textSize(48);
    text('The Journey of Hope', width / 2, height / 3);

    textSize(20);
    text('How to Play:', width / 2, height / 2.5);

    textSize(16);
    text('1. Click on any plant pot to water it', width / 2, height / 2.2);
    text('2. Keep all water meters full (blue bars)', width / 2, height / 2.05);
    text('3. Grow 3 different plants - they reset after growing!', width / 2, height / 1.9);
    text('4. After 3 plants, grow the Hope Blossom to win!', width / 2, height / 1.76);

    textSize(14);
    fill(255, 200, 200);
    text('Warning: If any plant\'s water runs out, you lose!', width / 2, height / 1.6);

    fill(0, 100, 200);
    rect(width / 2 - 75, height / 2 + 100, 150, 40, 10);
    fill(255);
    textSize(18);
    text("Start", width / 2, height / 2 + 125);
}

function drawGameplayScreen() {
    background(173, 216, 230);
    drawGround();

    // Draw all three plants
    for (let i = 0; i < 3; i++) {
        drawPlant(plantPositions[i].x, plantPositions[i].y, i);
        drawIndividualWateringMeter(i);
    }

    // Draw Hope Blossom if unlocked (positioned at middle plant location)
    if (hopeBlossomUnlocked) {
        drawHopeBlossom(plantPositions[1].x, plantPositions[1].y);
        drawHopeBlossomWaterMeter();
    }

    drawTimer();
    drawProgressInfo();

    // Decrease watering meter over time for all plants
    if (millis() - lastWaterDecrease > 500) { // Every 0.5 seconds
        for (let i = 0; i < 3; i++) {
            if (plantStates[i] !== 'seed') {
                wateringMeters[i] = max(0, wateringMeters[i] - 3);
            }
        }

        // Decrease Hope Blossom water if active
        if (hopeBlossomUnlocked && hopeBlossomState !== 'locked' && hopeBlossomState !== 'seed') {
            hopeBlossomWaterMeter = max(0, hopeBlossomWaterMeter - 5); // Faster decrease for Hope Blossom
        }

        lastWaterDecrease = millis();
    }

    // Check if any active plant dies from lack of water
    for (let i = 0; i < 3; i++) {
        if (wateringMeters[i] <= 0 && plantStates[i] !== 'seed') {
            gameState = 'lose';
        }
    }

    // Check if Hope Blossom dies
    if (hopeBlossomUnlocked && hopeBlossomWaterMeter <= 0 && hopeBlossomState !== 'locked' && hopeBlossomState !== 'seed') {
        gameState = 'lose';
    }

    // Check for Hope Blossom win condition
    if (hopeBlossomState === 'plant') {
        gameState = 'win';
    }
}

function drawWinScreen() {
    background(255, 215, 0); // Golden background
    fill(255);
    textSize(48);
    text('You grew the Hope Blossom!', width / 2, height / 4);

    textSize(24);
    text('Congratulations! You brought hope to the world!', width / 2, height / 3);

    // Draw the Hope Blossom in win screen
    drawHopeBlossom(400, 420);

    fill(0, 150, 0);
    rect(width / 2 - 75, height - 100, 150, 40, 10);
    fill(255);
    textSize(18);
    text("Play Again", width / 2, height - 75);
}

function drawLoseScreen() {
    background(200, 80, 80);
    fill(255);
    textSize(48);
    text('The plants withered...', width / 2, height / 4);

    textSize(20);
    text('Keep the water meters full to prevent wilting!', width / 2, height / 3);

    fill(150, 0, 0);
    rect(width / 2 - 75, height - 100, 150, 40, 10);
    fill(255);
    textSize(18);
    text("Try Again", width / 2, height - 75);
}

function drawGround() {
    fill(139, 69, 19);
    rect(0, height / 2 + 50, width, height / 2 - 50);

    // Draw plant pots
    fill(101, 67, 33);
    for (let i = 0; i < 3; i++) {
        ellipse(plantPositions[i].x, plantPositions[i].y + 30, 80, 40);
    }

    // Draw Hope Blossom pot if unlocked (replace middle plant pot)
    if (hopeBlossomUnlocked) {
        fill(218, 165, 32); // Golden pot for Hope Blossom
        ellipse(plantPositions[1].x, plantPositions[1].y + 30, 100, 50);
    }
}

function drawPlant(x, y, plantIndex) {
    // If Hope Blossom is unlocked and this is the middle plant, don't draw it
    if (plantIndex === 1 && hopeBlossomUnlocked) {
        return;
    }

    let state = plantStates[plantIndex];
    let type = plantTypes[plantIndex];

    switch (state) {
        case 'seed':
            fill(88, 41, 0);
            ellipse(x, y, 20, 15);
            break;
        case 'sprout':
            drawSprout(x, y, type);
            break;
        case 'plant':
            drawMaturePlant(x, y, type);
            break;
    }
}

function drawHopeBlossom(x = 400, y = 270) {
    switch (hopeBlossomState) {
        case 'locked':
            // Don't draw anything
            break;
        case 'seed':
            fill(218, 165, 32); // Golden seed
            ellipse(x, y, 25, 20);
            break;
        case 'sprout':
            // Golden stem
            fill(184, 134, 11);
            rect(x - 4, y - 60, 8, 60);
            // Shimmering leaves
            fill(255, 215, 0);
            triangle(x - 25, y - 45, x, y - 70, x + 25, y - 45);
            break;
        case 'plant':
            // Golden stem
            fill(184, 134, 11);
            rect(x - 6, y - 120, 12, 120);
            // Golden leaves
            fill(255, 215, 0);
            ellipse(x - 25, y - 80, 35, 25);
            ellipse(x + 25, y - 80, 35, 25);
            // Hope Blossom flower - rainbow colors
            fill(255, 0, 255); // Magenta center
            ellipse(x, y - 120, 50, 50);
            fill(255, 215, 0); // Gold petals
            for (let i = 0; i < 8; i++) {
                let angle = (i / 8) * TWO_PI;
                let petalX = x + cos(angle) * 25;
                let petalY = y - 120 + sin(angle) * 25;
                ellipse(petalX, petalY, 20, 20);
            }
            // Add sparkle effect
            fill(255, 255, 255, 150);
            for (let i = 0; i < 5; i++) {
                let sparkleX = x + random(-30, 30);
                let sparkleY = y - 120 + random(-30, 30);
                ellipse(sparkleX, sparkleY, 3, 3);
            }
            break;
    }
}

function drawSprout(x, y, plantType) {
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

function drawMaturePlant(x, y, plantType) {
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

function drawIndividualWateringMeter(plantIndex) {
    // Skip middle plant's water meter if Hope Blossom is unlocked
    if (plantIndex === 1 && hopeBlossomUnlocked) {
        return;
    }

    let x = plantPositions[plantIndex].x - 40;
    let y = 50;

    fill(200);
    rect(x, y, 15, 80);
    fill(0, 100, 200);
    rect(x, y + (80 - wateringMeters[plantIndex] * 0.8), 15, wateringMeters[plantIndex] * 0.8);

    fill(255);
    textSize(12);
    text("H2O", x + 7.5, y - 5);
}

function drawHopeBlossomWaterMeter() {
    if (!hopeBlossomUnlocked || hopeBlossomState === 'locked') return;

    // Position in middle where plant 1's water meter was
    let x = plantPositions[1].x - 40;
    let y = 50;

    fill(200);
    rect(x, y, 20, 100);
    fill(255, 215, 0); // Golden water for Hope Blossom
    rect(x, y + (100 - hopeBlossomWaterMeter * 0.8), 20, hopeBlossomWaterMeter * 0.8);

    fill(255);
    textSize(12);
    text("Hope", x + 10, y - 5);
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

    // Check if time is up
    if (timeRemaining <= 0) {
        gameState = 'lose';
    }
}

function drawProgressInfo() {
    fill(255);
    textSize(16);
    text("Plants Grown: " + plantsGrown + "/3", 100, 30);

    if (hopeBlossomUnlocked) {
        fill(255, 215, 0);
        text("Hope Blossom Unlocked!", 100, 200);
    }
}

function mousePressed() {
    if (gameState === 'start' && mouseX > width / 2 - 75 && mouseX < width / 2 + 75 && mouseY > height / 2 + 100 && mouseY < height / 2 + 140) {
        gameState = 'gameplay';
        startTime = millis();
        lastWaterDecrease = millis();

        // Randomly select plant types for each plant
        let availablePlantTypes = ['sunflower', 'rose', 'tulip', 'cactus', 'vine'];
        for (let i = 0; i < 3; i++) {
            plantTypes[i] = availablePlantTypes[Math.floor(Math.random() * availablePlantTypes.length)];
        }
    } else if (gameState === 'gameplay') {
        // Check Hope Blossom click first (if unlocked)
        if (hopeBlossomUnlocked && hopeBlossomState !== 'locked') {
            let distance = dist(mouseX, mouseY, plantPositions[1].x, plantPositions[1].y);
            if (distance < 60) {
                hopeBlossomWaterClicks++;
                hopeBlossomWaterMeter = min(125, hopeBlossomWaterMeter + 20); // Needs more water

                // Hope Blossom growth stages (requires 2x more clicks)
                if (hopeBlossomWaterClicks >= 4 && hopeBlossomWaterMeter > 60) {
                    hopeBlossomState = 'sprout';
                }
                if (hopeBlossomWaterClicks >= 8 && hopeBlossomWaterMeter > 100) {
                    hopeBlossomState = 'plant';
                }
                return; // Don't check regular plants if Hope Blossom was clicked
            }
        }

        // Check which regular plant was clicked
        for (let i = 0; i < 3; i++) {
            let distance = dist(mouseX, mouseY, plantPositions[i].x, plantPositions[i].y);
            if (distance < 50) {
                wateringClicks[i]++;
                wateringMeters[i] = min(100, wateringMeters[i] + 25);

                // Plant growth stages
                if (wateringClicks[i] >= 2 && wateringMeters[i] > 30) {
                    plantStates[i] = 'sprout';
                }
                if (wateringClicks[i] >= 4 && wateringMeters[i] > 60) {
                    if (plantStates[i] !== 'plant') {
                        plantStates[i] = 'plant';
                        plantsGrown++;

                        // Reset this plant after a delay
                        setTimeout(() => {
                            if (gameState === 'gameplay') {
                                resetPlant(i);
                            }
                        }, 2000);

                        // Unlock Hope Blossom after 3 plants
                        if (plantsGrown >= 3 && !hopeBlossomUnlocked) {
                            hopeBlossomUnlocked = true;
                            hopeBlossomState = 'seed';
                        }
                    }
                }
                break;
            }
        }
    } else if (gameState === 'win' && mouseX > width / 2 - 75 && mouseX < width / 2 + 75 && mouseY > height - 100 && mouseY < height - 60) {
        resetGame();
    } else if (gameState === 'lose' && mouseX > width / 2 - 75 && mouseX < width / 2 + 75 && mouseY > height - 100 && mouseY < height - 60) {
        resetGame();
    }
}

function resetPlant(plantIndex) {
    plantStates[plantIndex] = 'seed';
    wateringClicks[plantIndex] = 0;
    wateringMeters[plantIndex] = 0;

    // Assign new random plant type
    let availablePlantTypes = ['sunflower', 'rose', 'tulip', 'cactus', 'vine'];
    plantTypes[plantIndex] = availablePlantTypes[Math.floor(Math.random() * availablePlantTypes.length)];
}

function resetGame() {
    gameState = 'start';
    plantStates = ['seed', 'seed', 'seed'];
    plantTypes = ['sunflower', 'sunflower', 'sunflower'];
    wateringClicks = [0, 0, 0];
    wateringMeters = [0, 0, 0];
    plantsGrown = 0;
    hopeBlossomUnlocked = false;
    hopeBlossomState = 'locked';
    hopeBlossomWaterClicks = 0;
    hopeBlossomWaterMeter = 0;
    startTime = 0;
    lastWaterDecrease = 0;
}