
// VARIABLES
let gameState = 'start';
let plantStates = ['seed', 'seed', 'seed']; // Three plants
let plantTypes = ['sunflower', 'sunflower', 'sunflower']; // Will be randomly selected
let wateringClicks = [0, 0, 0]; // Clicks for each plant
let timeLimit = 12; // Changed to 12 seconds
let startTime;
let wateringMeters = [0, 0, 0]; // Water level for each plant
let lastWaterDecrease = 0;
let plantPositions = [
    {x: 200, y: 450},
    {x: 400, y: 450}, 
    {x: 600, y: 450}
];

// Background music variables
let backgroundMusic;
let musicStarted = false;

// PRELOAD LOADS FILES
function preload() {
    
}

// SETUP RUNS ONCE
function setup() {
    createCanvas(800, 600);
    textAlign(CENTER);
    textSize(24);
    
    // Create background music using oscillators
    createBackgroundMusic();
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
    text('1. Click on any plant pot to water it', width / 2, height / 2.2);
    text('2. Keep all water meters full (blue bars)', width / 2, height / 2.05);
    text('3. Grow 3 different random plants!', width / 2, height / 1.9);
    text('4. Survive for 12 seconds to win!', width / 2, height / 1.76);
    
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
    
    drawTimer();
    
    // Decrease watering meter over time for all plants
    if (millis() - lastWaterDecrease > 500) { // Every 0.5 seconds
        for (let i = 0; i < 3; i++) {
            wateringMeters[i] = max(0, wateringMeters[i] - 3);
        }
        lastWaterDecrease = millis();
    }
    
    // Check if any plant dies from lack of water
    for (let i = 0; i < 3; i++) {
        if (wateringMeters[i] <= 0 && plantStates[i] !== 'seed') {
            plantStates[i] = 'dead';
            gameState = 'lose';
        }
    }
    
    // Check if time has expired
    let timeElapsed = (millis() - startTime) / 1000;
    if (timeElapsed > timeLimit) {
        // Check if all plants are mature and alive
        let allMature = true;
        for (let i = 0; i < 3; i++) {
            if (plantStates[i] !== 'plant' || wateringMeters[i] <= 0) {
                allMature = false;
                break;
            }
        }
        
        if (allMature) {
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
    text('Amazing! You grew 3 beautiful plants!', width / 2, height / 4);
    
    // Draw all plants in win screen
    for (let i = 0; i < 3; i++) {
        drawPlant(plantPositions[i].x, plantPositions[i].y + 50, i);
    }
    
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
    
    // Check what caused the loss
    let hasDeadPlant = false;
    for (let i = 0; i < 3; i++) {
        if (plantStates[i] === 'dead') {
            hasDeadPlant = true;
            break;
        }
    }
    
    if (hasDeadPlant) {
        text('A plant withered away...', width / 2, height / 4);
    } else {
        text('Time ran out!', width / 2, height / 4);
    }
    
    // Draw all plants in lose screen
    for (let i = 0; i < 3; i++) {
        drawPlant(plantPositions[i].x, plantPositions[i].y + 50, i);
    }
    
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
}

function drawPlant(x, y, plantIndex) {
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
        case 'dead':
            fill(100, 50, 0);
            rect(x - 3, y - 30, 6, 30);
            fill(139, 69, 19);
            ellipse(x - 10, y - 20, 15, 10);
            ellipse(x + 10, y - 15, 12, 8);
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
        
        // Start background music
        if (!musicStarted) {
            startBackgroundMusic();
            musicStarted = true;
        }
        
        // Randomly select plant types for each plant
        let availablePlantTypes = ['sunflower', 'rose', 'tulip', 'cactus', 'vine'];
        for (let i = 0; i < 3; i++) {
            plantTypes[i] = availablePlantTypes[Math.floor(Math.random() * availablePlantTypes.length)];
        }
    } else if (gameState === 'gameplay') {
        // Check which plant was clicked
        for (let i = 0; i < 3; i++) {
            let distance = dist(mouseX, mouseY, plantPositions[i].x, plantPositions[i].y);
            if (distance < 50 && plantStates[i] !== 'dead') { // Click within plant area
                wateringClicks[i]++;
                wateringMeters[i] = min(100, wateringMeters[i] + 25);
                
                // Plant growth stages require sufficient watering
                if (wateringClicks[i] >= 2 && wateringMeters[i] > 30) {
                    plantStates[i] = 'sprout';
                }
                if (wateringClicks[i] >= 4 && wateringMeters[i] > 60) {
                    plantStates[i] = 'plant';
                }
                break; // Only water one plant per click
            }
        }
    } else if (gameState === 'win' && mouseX > width / 2 - 75 && mouseX < width / 2 + 75 && mouseY > height - 100 && mouseY < height - 60) {
        resetGame();
    } else if (gameState === 'lose' && mouseX > width / 2 - 75 && mouseX < width / 2 + 75 && mouseY > height - 100 && mouseY < height - 60) {
        resetGame();
    }
}

function resetGame() {
    gameState = 'start';
    plantStates = ['seed', 'seed', 'seed'];
    plantTypes = ['sunflower', 'sunflower', 'sunflower'];
    wateringClicks = [0, 0, 0];
    wateringMeters = [0, 0, 0];
    startTime = 0;
    lastWaterDecrease = 0;
}

function createBackgroundMusic() {
    // Create a simple ambient background music using oscillators
    backgroundMusic = {
        osc1: new p5.Oscillator('sine'),
        osc2: new p5.Oscillator('sine'),
        osc3: new p5.Oscillator('triangle'),
        env: new p5.Envelope(),
        reverb: new p5.Reverb()
    };
    
    // Set up the oscillators with peaceful frequencies
    backgroundMusic.osc1.freq(220); // A3
    backgroundMusic.osc2.freq(330); // E4
    backgroundMusic.osc3.freq(165); // E3
    
    // Set low volumes for ambient background music
    backgroundMusic.osc1.amp(0.05);
    backgroundMusic.osc2.amp(0.03);
    backgroundMusic.osc3.amp(0.04);
    
    // Add reverb for a more ambient sound
    backgroundMusic.reverb.process(backgroundMusic.osc1, 3, 2);
    backgroundMusic.reverb.process(backgroundMusic.osc2, 3, 2);
    backgroundMusic.reverb.process(backgroundMusic.osc3, 3, 2);
}

function startBackgroundMusic() {
    if (backgroundMusic) {
        backgroundMusic.osc1.start();
        backgroundMusic.osc2.start();
        backgroundMusic.osc3.start();
        
        // Slowly fade in the music
        backgroundMusic.osc1.amp(0.05, 2);
        backgroundMusic.osc2.amp(0.03, 2.5);
        backgroundMusic.osc3.amp(0.04, 3);
    }
}

function stopBackgroundMusic() {
    if (backgroundMusic) {
        backgroundMusic.osc1.stop();
        backgroundMusic.osc2.stop();
        backgroundMusic.osc3.stop();
    }
}
