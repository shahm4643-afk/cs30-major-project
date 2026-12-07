// Major Project
// Muhammad Abidi
// January 19, 2027

// References:

// Extra for Experts:


// CONSTANTS
const OPEN_TILE = 0;
const IMPASSABLE = 1;
const FINISH_LINE = 2;
const CELL_SIZE = 10;
const DARK_FINISH = 3;
const KERB_RED = 4;
const KERB_WHITE = 5;


// CIRCUIT COLORS
const CIRCUIT_COLORS = {
  yasMarina: {
    track: "#585757",
    grass: "#477A45",
    white: "#ffffffe3",
    water: "#25BFE0",
    runoff: "#0b8f84",
    buildings: "#A6A6A6",
    buildingsDark: "#707070",
  },

  monaco: {
    track: "#585757",
    grass: "#011401",
    white: "#ffffffe3",
    water: "#25BFE0",
    runoff: "#C8B58D",
  },
};


// CIRCUIT SETTINGS
const CIRCUIT_SETTINGS = {
  yasMarina: {
    carSize: 1,
    startingAngle: 0,
  },

  monaco: {
    carSize: 1.3,
    startingAngle: 180,
  },

  redbullRing: {
    carSize: 1,
    startingAngle: 0,
  },

};


// DRIVER AND CAR CLASSES
class Driver {
  constructor(name, team, image, acceleration, maxSpeed, friction, turnSpeed) {
    this.name = name;
    this.team = team;
    this.image = image;

    this.acceleration = acceleration;
    this.maxSpeed = maxSpeed;
    this.friction = friction;
    this.turnSpeed = turnSpeed;
  }
}


class Car {
  constructor(driver, startPosition, startingAngle, carSize) {
    this.driver = driver;

    this.x = startPosition.x * CELL_SIZE;
    this.y = startPosition.y * CELL_SIZE;

    this.speed = 0;
    this.angle = radians(startingAngle);
    this.carSize = carSize;

    this.state = "racing";
    this.started = false;
    this.startTime = 0;
    this.finalTime = 0;
  }
}


// GLOBAL VARIABLES
let gridRows, gridColumns, grid, yasMarina, deMonaco, redBullRing;
let monza, spaFran, silverstone, lasVegas;

let gameState = "home";
let finishPaintMode = false;
let currentCircuit;
let currentCircuitStartPosition;
let currentCircuitScale;
let currentCircuitSettings;

let playerCar;
let selectedDriver;
let temporaryCarImage;


// CIRCUIT STARTING POSITIONS
let yasMarinaStartPosition = { x: 124, y: 118 };
let monacoStartPosition = { x: 134, y: 512 };
let redbullRingStartPosition = {x: 0, y: 0};


// BUTTON SIZES AND POSITIONS
let menuButtonWidth = 250;
let menuButtonHeight = 60;
let menuButtonX, menuButtonY;

let homeButtonWidth = 100;
let homeButtonHeight = 40;
let homeButtonX, homeButtonY;

let restartButtonWidth = 120;
let restartButtonHeight = 40;
let restartButtonX, restartButtonY;


// CIRCUIT POSITION AND ZOOM
let circuitScale = 1;
let circuitPositionX = 0;
let circuitPositionY = 0;
let circuitShiftX = 0;
let circuitShiftY = 0;
let yasScale = 1.5;
let monacoScale = 1.2;
let redbullRingScale = 1;


// CIRCUIT EDITOR
let kerbPaintMode = false;
let previousKerbX = -1;
let previousKerbY = -1;
let kerbStripe = 0;
let gridBeforePainting = null;
let savedEditedGrid = null;
let currentPalette;
let selectedColor;

let redBullRingReference;
let referenceOpacity = 150;

// SETUP
async function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);

  gridRows = Math.floor(height / CELL_SIZE);
  gridColumns = Math.floor(width / CELL_SIZE);
  grid = generateEmptyGrid(gridColumns, gridRows);

  yasMarina = await loadJSON("yasMarina.json");
  deMonaco = await loadJSON("monaco.json");
  redBullRing = await loadJSON("redBullRing.json");

  redBullRingReference = await loadImage("edbull_ring_reference.png");

  // Temporary image until the driver selection page is connected
  temporaryCarImage = await loadImage("redbull.png");

  // Temporary default driver
  // The selected driver will come from the driver page later.
  selectedDriver = new Driver(
    "Default Driver",
    "Default Team",
    temporaryCarImage,
    0.2,
    10,
    0.98,
    0.067
  );

  updateButtonPositions();

  // // Start Monaco for testing
  // circuitShiftY = 52;
  // startCircuit(deMonaco, monacoStartPosition, monacoScale, CIRCUIT_SETTINGS.monaco);
}


function draw() {
  background("#1b2333");

  if (gameState === "editing") {
    displayGrid();
    drawHomeButton();
    showCoordinates();
  }

  else if (gameState === "home") {
    menuScreen();
  }

  else if (gameState === "playing") {
    handleMovement();
    displayGrid();
    checkCrash();
    drawTimes();
    drawHomeButton();
    drawRestartButton();
  }

  else if (gameState === "finished" || gameState === "won") {
    displayGrid();

    if (gameState === "won") {
      fill("green");
      textSize(50);
      text("LAP COMPLETE", width / 2, 100);
    }

    else {
      fill("red");
      textSize(50);
      text("YOU CRASHED", width / 2, 100);
    }

    drawTimes();
    drawHomeButton();
    drawRestartButton();
  }
}


// CIRCUIT SETUP
function startCircuit(circuit, startPosition, startingScale, settings, startInEditor = false) {
  if (startInEditor) {
    savedEditedGrid = null;
  }

  currentCircuit = circuit;
  currentCircuitStartPosition = { x: startPosition.x, y: startPosition.y };
  currentCircuitScale = startingScale;
  currentCircuitSettings = settings;

  if (circuit === yasMarina) {
    selectPalette("yasMarina");
  }

  else if (circuit === deMonaco) {
    selectPalette("monaco");
  }

  grid = structuredClone(circuit);


  // Add extra space to Monaco
  if (circuit === deMonaco) {
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 60; x++) {
        grid[y].push(OPEN_TILE);
      }
    }

    for (let y = 0; y < 70; y++) {
      grid.unshift(Array(grid[0].length).fill(OPEN_TILE));
    }

    for (let y = 0; y < 30; y++) {
      grid.push(Array(grid[0].length).fill(OPEN_TILE));
    }
  }


  // Add extra space to Yas Marina
  if (circuit === yasMarina) {
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 60; x++) {
        grid[y].push(OPEN_TILE);
      }
    }

    for (let y = 0; y < 70; y++) {
      grid.unshift(Array(grid[0].length).fill(OPEN_TILE));
    }

    for (let y = 0; y < 30; y++) {
      grid.push(Array(grid[0].length).fill(OPEN_TILE));
    }
  }

  // Add extra space to Monaco
  if (circuit === redBullRing) {
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < 500; x++) {
        grid[y].push(OPEN_TILE);
      }
    }

    for (let y = 0; y < 500; y++) {
      grid.unshift(Array(grid[0].length).fill(OPEN_TILE));
    }

    for (let y = 0; y < 500; y++) {
      grid.push(Array(grid[0].length).fill(OPEN_TILE));
    }
  }

  // Load saved progress for this circuit
  loadProgress();
  gridRows = grid.length;
  gridColumns = grid[0].length;


  // Create one car using the selected driver's information.
  playerCar = new Car(
    selectedDriver,
    startPosition,
    settings.startingAngle,
    settings.carSize
  );

  circuitScale = startingScale;
  centerCircuit();

  gameState = startInEditor ? "editing" : "playing";
}


function restartCircuit() {
  if (currentCircuit) {
    startCircuit(
      currentCircuit,
      currentCircuitStartPosition,
      currentCircuitScale,
      currentCircuitSettings
    );

    if (savedEditedGrid) {
      grid = savedEditedGrid.map(row => [...row]);
      gridRows = grid.length;
      gridColumns = grid[0].length;
      centerCircuit();
    }
  }
}


function startTemplate() {
  currentCircuit = null;
  selectPalette("yasMarina");

  gridRows = Math.floor(height / CELL_SIZE);
  gridColumns = Math.floor(width / CELL_SIZE);
  grid = generateEmptyGrid(gridColumns, gridRows);

  circuitScale = 1;
  centerCircuit();

  gameState = "editing";
}


function generateEmptyGrid(gridCols, gridRows) {
  let newGrid = [];

  for (let y = 0; y < gridRows; y++) {
    newGrid.push([]);

    for (let x = 0; x < gridCols; x++) {
      newGrid[y].push(OPEN_TILE);
    }
  }

  return newGrid;
}


function selectPalette(circuitName) {
  currentPalette = CIRCUIT_COLORS[circuitName];
  selectedColor = null;
}


// DISPLAY CIRCUIT
function displayGrid() {

  // Only draw the cells that are on screen, so the game doesn't lag
  let firstColumn = max(0, screenToColumn(0));
  let lastColumn = min(gridColumns - 1, screenToColumn(width));
  let firstRow = max(0, screenToRow(0));
  let lastRow = min(gridRows - 1, screenToRow(height));


  // Draw the circuit
  push();
  translate(circuitPositionX, circuitPositionY);
  scale(circuitScale);
  // Red Bull Ring reference image
    if (
        gameState === "editing" &&
        currentCircuit === redBullRing &&
        redBullRingReference
    ) {
        tint(255, referenceOpacity);

        image(
            redBullRingReference,
            250,
            500 * CELL_SIZE+250,
            redBullRing[0].length * CELL_SIZE*1,
            redBullRing.length * CELL_SIZE*1
        );

        noTint();
    }

  if (gameState === "editing") {
    stroke(160);
    strokeWeight(0.5);
  }

  else {
    noStroke();
  }


  for (let y = firstRow; y <= lastRow; y++) {
    for (let x = firstColumn; x <= lastColumn; x++) {

      if (typeof grid[y][x] === "string") {
        fill(grid[y][x]);
      }

      else if (grid[y][x] === KERB_RED) {
        fill("#d62938");
      }

      else if (grid[y][x] === KERB_WHITE) {
        fill("#e4dede");
      }

      else if (grid[y][x] === IMPASSABLE) {
        fill("black");
      }

      else if (grid[y][x] === FINISH_LINE) {
        fill("white");
      }

      else if (grid[y][x] === DARK_FINISH) {
        fill(51, 51, 51);
      }

      else if (currentCircuit === yasMarina && gameState === "editing") {
        fill("#a1aea1");
      }

      else if (currentCircuit === deMonaco && gameState === "editing") {
        fill("#7caba9");
      }

      else if (
          gameState === "editing" &&
          currentCircuit === redBullRing &&
          grid[y][x] === OPEN_TILE
      ) {
          noFill();
      }
      else {
          fill(gameState === "editing" ? 220 : "#2c3443");
      }

      square(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE);
    }
  }

  pop();


  // Draw the player's car
  if (playerCar && (gameState === "playing" || gameState === "finished" || gameState === "won")) {

    push();
    translate(circuitPositionX, circuitPositionY);
    scale(circuitScale);

    push();
    translate(playerCar.x + CELL_SIZE / 2, playerCar.y + CELL_SIZE / 2);
    rotate(playerCar.angle);

    if (playerCar.driver.image) {
      imageMode(CENTER);

      image(
        playerCar.driver.image,
        0,
        0,
        CELL_SIZE * 4 * playerCar.carSize,
        CELL_SIZE * 4 * playerCar.carSize
      );
    }

    pop();
    pop();

    imageMode(CORNER);
    rectMode(CORNER);
  }
}


function checkCrash() {
  if (playerCar && playerCar.state === "crashed") {
    fill("red");
    textSize(30);
    text("You crashed", width / 2, 40);
  }
}


// PLAYER MOVEMENT
function handleMovement() {
  if (!playerCar || playerCar.state !== "racing") {
    return;
  }


  // Start the lap timer when the player first accelerates or brakes.
  if (!playerCar.started && (keyIsDown(UP_ARROW) || keyIsDown(DOWN_ARROW))) {
    playerCar.started = true;
    playerCar.startTime = millis();
  }


  // Acceleration and braking
  if (keyIsDown(UP_ARROW)) {
    playerCar.speed += playerCar.driver.acceleration;
  }

  if (keyIsDown(DOWN_ARROW)) {
    playerCar.speed -= playerCar.driver.acceleration;
  }


  // Steering
  if (keyIsDown(LEFT_ARROW)) {
    playerCar.angle -= playerCar.driver.turnSpeed;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    playerCar.angle += playerCar.driver.turnSpeed;
  }


  // Apply friction and limit the car's speed
  let playerGridX = Math.floor((playerCar.x + CELL_SIZE / 2) / CELL_SIZE);
  let playerGridY = Math.floor((playerCar.y + CELL_SIZE / 2) / CELL_SIZE);

  if (playerGridX < 0 || playerGridX >= gridColumns || playerGridY < 0 || playerGridY >= gridRows || grid[playerGridY][playerGridX] !== currentPalette.track
  ) {
      playerCar.speed *= 0.85;
  }
  else {
      playerCar.speed *= playerCar.driver.friction;
  }

  playerCar.speed = constrain(
    playerCar.speed,
    -playerCar.driver.maxSpeed / 2,
    playerCar.driver.maxSpeed
  );


  // Move the car
  playerCar.x += cos(playerCar.angle) * playerCar.speed;
  playerCar.y += sin(playerCar.angle) * playerCar.speed;


  // Check for a crash or finish line
  playerCar.state = checkCollision(playerCar.x, playerCar.y);

  if (playerCar.state === "won") {
    playerCar.finalTime = millis() - playerCar.startTime;
    gameState = "won";
  }

  else if (playerCar.state === "crashed") {
    gameState = "finished";
  }
}


// COLLISION DETECTION
function checkCollision(carX, carY) {
  let gridX = Math.floor((carX + CELL_SIZE / 2) / CELL_SIZE);
  let gridY = Math.floor((carY + CELL_SIZE / 2) / CELL_SIZE);

  if (gridX < 0 || gridX >= gridColumns || gridY < 0 || gridY >= gridRows) {
    return "crashed";
  }

  if (grid[gridY][gridX] === IMPASSABLE) {
    return "crashed";
  }

  if (grid[gridY][gridX] === FINISH_LINE || grid[gridY][gridX] === DARK_FINISH) {
    return "won";
  }

  return "racing";
}


// PAINT
function paintKerbCell() {
  let x = screenToColumn(mouseX);
  let y = screenToRow(mouseY);

  if (x < 0 || x >= gridColumns || y < 0 || y >= gridRows) {
    return;
  }

  if (x === previousKerbX && y === previousKerbY) {
    return;
  }


  // Paint the first cell
  if (previousKerbX === -1) {
    paintAlternatingKerb(x, y);
  }


  // Connect the previous cell to the new cell
  else {
    let currentX = previousKerbX;
    let currentY = previousKerbY;

    let dx = Math.abs(x - currentX);
    let stepX = currentX < x ? 1 : -1;

    let dy = -Math.abs(y - currentY);
    let stepY = currentY < y ? 1 : -1;

    let error = dx + dy;

    while (currentX !== x || currentY !== y) {
      let doubleError = 2 * error;
      let previousY = currentY;
      let movedHorizontally = false;
      let movedVertically = false;

      if (doubleError >= dy) {
        error += dy;
        currentX += stepX;
        movedHorizontally = true;
      }

      if (doubleError <= dx) {
        error += dx;
        currentY += stepY;
        movedVertically = true;
      }

      if (movedHorizontally && movedVertically) {
        paintAlternatingKerb(currentX, previousY);
      }

      paintAlternatingKerb(currentX, currentY);
    }
  }

  previousKerbX = x;
  previousKerbY = y;
}


function paintAlternatingKerb(x, y) {
  if (x < 0 || x >= gridColumns || y < 0 || y >= gridRows) {
    return;
  }

  if (kerbStripe === 0) {
    grid[y][x] = KERB_RED;
    kerbStripe = 1;
  }

  else {
    grid[y][x] = KERB_WHITE;
    kerbStripe = 0;
  }
}


function paintCell() {
  let x = screenToColumn(mouseX);
  let y = screenToRow(mouseY);


  // Check if the mouse is inside the grid
  if (x < 0 || x >= gridColumns || y < 0 || y >= gridRows) {
    return;
  }


  // Erase a cell
  if (keyIsDown(SHIFT)) {
    grid[y][x] = OPEN_TILE;
  }

  // Paint the finish line
  else if (finishPaintMode) {
    grid[y][x] = FINISH_LINE;
  }

  // Paint the selected colour
  else if (selectedColor) {
    grid[y][x] = selectedColor;
  }

  // Paint a black wall
  else {
    grid[y][x] = IMPASSABLE;
  }
}


// CIRCUIT MENU
function menuScreen() {
  fill("black");
  textSize(48);
  text("Select Your Circuit", width / 2, height / 2 - 100);

  drawButton("Template", menuButtonX, menuButtonY);
  drawButton("Yas Marina", menuButtonX, menuButtonY + 100);
  drawButton("Circuit De Monaco", menuButtonX, menuButtonY + 200);
  drawButton("Redbull Ring", menuButtonX, menuButtonY + 300);
}


// BUTTONS
function drawButton(label, buttonX, buttonY) {
  fill("black");
  rect(buttonX, buttonY, menuButtonWidth, menuButtonHeight);

  fill("white");
  textSize(24);
  text(label, buttonX + menuButtonWidth / 2, buttonY + menuButtonHeight / 2);
}


function drawHomeButton() {
  fill("black");
  rect(homeButtonX, homeButtonY, homeButtonWidth, homeButtonHeight);

  fill("white");
  textSize(20);
  text("Home", homeButtonX + homeButtonWidth / 2, homeButtonY + homeButtonHeight / 2);
}


function drawRestartButton() {
  fill("black");
  rect(restartButtonX, restartButtonY, restartButtonWidth, restartButtonHeight);

  fill("white");
  textSize(20);
  text("Restart", restartButtonX + restartButtonWidth / 2, restartButtonY + restartButtonHeight / 2);
}


function updateButtonPositions() {
  menuButtonX = width / 2 - menuButtonWidth / 2;
  menuButtonY = height / 2;

  homeButtonX = width - homeButtonWidth - 20;
  homeButtonY = 20;

  restartButtonX = 20;
  restartButtonY = 20;
}


// LAP TIME
function drawTimes() {
  if (!playerCar) {
    return;
  }

  fill("white");
  textSize(30);
  text(timeText(), width / 2, height - 50);
}


function timeText() {
  if (!playerCar) {
    return "Lap Time: 0.000 s";
  }

  if (playerCar.state === "crashed") {
    return "Lap Time: crashed";
  }

  if (playerCar.state === "won") {
    return "Lap Time: " + (playerCar.finalTime / 1000).toFixed(3) + " s";
  }

  if (!playerCar.started) {
    return "Lap Time: 0.000 s";
  }

  return "Lap Time: " + ((millis() - playerCar.startTime) / 1000).toFixed(3) + " s";
}


// CIRCUIT ZOOM
function enlargeCircuit(amount) {
  circuitScale = constrain(circuitScale + amount, 0.5, 3);
  centerCircuit();
}


// CENTRE CIRCUIT
function centerCircuit() {
  let minX = gridColumns;
  let maxX = 0;
  let minY = gridRows;
  let maxY = 0;
  let foundWall = false;

  for (let y = 0; y < gridRows; y++) {
    for (let x = 0; x < gridColumns; x++) {
      if (grid[y][x] === IMPASSABLE) {
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
        foundWall = true;
      }
    }
  }

  if (!foundWall) {
    circuitPositionX = 0;
    circuitPositionY = 0;

    // Red Bull Ring with no walls yet: jump to the reference picture
    if (currentCircuit === redBullRing) {
      circuitPositionY = -500 * CELL_SIZE * circuitScale;
    }

    return;
  }

  let centerX = (minX + maxX + 1) / 2 * CELL_SIZE;
  let centerY = (minY + maxY + 1) / 2 * CELL_SIZE;

  circuitPositionX = width / 2 - centerX * circuitScale + circuitShiftX;
  circuitPositionY = height / 2 - centerY * circuitScale + circuitShiftY;
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  updateButtonPositions();
  centerCircuit();
}


// COORDINATES
function showCoordinates() {
  let gridX = screenToColumn(mouseX);
  let gridY = screenToRow(mouseY);

  fill("black");
  noStroke();
  textSize(18);
  textAlign(LEFT, TOP);

  text("X: " + gridX + "   Y: " + gridY, 20, 75);

  textAlign(CENTER, CENTER);
}


// MOUSE AND KEYBOARD INPUTS
function mousePressed() {

  // Home button
  if (gameState !== "home" &&
    isMouseOver(homeButtonX, homeButtonY, homeButtonWidth, homeButtonHeight)) {
    gameState = "home";
    return;
  }


  // Restart button
  if ((gameState === "playing" || gameState === "finished" || gameState === "won") &&
    isMouseOver(restartButtonX, restartButtonY, restartButtonWidth, restartButtonHeight)) {
    restartCircuit();
    return;
  }


  // Menu buttons
  if (gameState === "home") {

    // Yas Marina
    if (isMouseOver(menuButtonX, menuButtonY, menuButtonWidth, menuButtonHeight)) {
      circuitShiftX = 0;
      circuitShiftY = 0;
      startTemplate();
    }


    // Circuit template
    else if (isMouseOver(menuButtonX, menuButtonY + 100, menuButtonWidth, menuButtonHeight)) {
      circuitShiftX = 0;
      circuitShiftY = 0;
      startCircuit(yasMarina, yasMarinaStartPosition, yasScale, CIRCUIT_SETTINGS.yasMarina, false);
      
    }

    // Monaco
    else if (isMouseOver(menuButtonX, menuButtonY + 200, menuButtonWidth, menuButtonHeight)) {
      circuitShiftX = 0;
      circuitShiftY = 52;

      startCircuit(
        deMonaco,
        monacoStartPosition,
        monacoScale,
        CIRCUIT_SETTINGS.monaco,
        false
      );
    }

    // Red Bull Ring (starting position and settings still need to be added)
    else if (isMouseOver(menuButtonX, menuButtonY + 300, menuButtonWidth, menuButtonHeight)) {
      startCircuit(redBullRing, redbullRingStartPosition, redbullRingScale, CIRCUIT_SETTINGS.redbullRing, true)
    }
  }


  // Circuit editing
  else if (gameState === "editing") {

    // Save the grid before painting
    gridBeforePainting = grid.map(row => [...row]);

    if (kerbPaintMode) {
      paintKerbCell();
    }

    else {
      paintCell();
    }
  }
}


function mouseDragged() {
  if (gameState === "editing") {
    if (kerbPaintMode) {
      paintKerbCell();
    }

    else {
      paintCell();
    }
  }
}


function mouseReleased() {
  previousKerbX = -1;
  previousKerbY = -1;
  saveProgress();
}


function keyPressed(event) {

  // Press P to save the circuit and start racing
  if ((key === "p" || key === "P") && gameState === "editing" && currentCircuit) {
    savedEditedGrid = grid.map(row => [...row]);
    kerbPaintMode = false;
    finishPaintMode = false;
    gameState = "playing";
  }


  // Select a colour using number keys
  if (currentPalette) {
    const colors = Object.values(currentPalette);
    const index = Number(key) - 1;

    if (index >= 0 && index < colors.length && index < 9) {
      selectedColor = colors[index];
    }
  }


  // B to paint black
  if (key === "b" || key === "B") {
    selectedColor = null;
  }
  

  // K to paint kerbs
  if ((key === "k" || key === "K") && !kerbPaintMode) {
    kerbPaintMode = true;
    kerbStripe = 0;
    previousKerbX = -1;
    previousKerbY = -1;
  }


  // Undo (Cmd + Z on Mac, Ctrl + Z on Windows)
  if ((key === "z" || key === "Z") && (event.metaKey || event.ctrlKey) &&
    gameState === "editing" && gridBeforePainting !== null) {
    grid = gridBeforePainting;
    saveProgress();
    gridBeforePainting = null;
    return false;
  }


  // Press F to paint the finish line
  if (key === "f" || key === "F") {
    finishPaintMode = true;
  }


  // Press R to restart the race
  if ((key === "r" || key === "R") &&
    (gameState === "playing" || gameState === "finished" || gameState === "won")) {
    restartCircuit();
  }


  // Stop arrow keys from scrolling the page
  if (key === "ArrowRight" || key === "ArrowLeft" || key === "ArrowUp" || key === "ArrowDown") {
    return false;
  }


  // Zoom in and out
  if (key === "+" || key === "=") {
    enlargeCircuit(0.1);
  }

  if (key === "-") {
    enlargeCircuit(-0.1);
  }
}


function keyReleased() {
  if (key === "f" || key === "F") {
    finishPaintMode = false;
  }

  if (key === "k" || key === "K") {
    kerbPaintMode = false;
    previousKerbX = -1;
    previousKerbY = -1;
  }
}


// GRID POSITION CONVERSION
function screenToColumn(screenX) {
  return Math.floor((screenX - circuitPositionX) / circuitScale / CELL_SIZE);
}


function screenToRow(screenY) {
  return Math.floor((screenY - circuitPositionY) / circuitScale / CELL_SIZE);
}


function isMouseOver(buttonX, buttonY, buttonWidth, buttonHeight) {
  return mouseX >= buttonX && mouseX <= buttonX + buttonWidth &&
    mouseY >= buttonY && mouseY <= buttonY + buttonHeight;
}

// SAVE AND LOAD PROGRESS
function getSaveName() {
  if (currentCircuit === yasMarina) {
    return "save_yasMarina";
  }
  if (currentCircuit === deMonaco) {
    return "save_monaco";
  }
  return "save_redBullRing";
}

function saveProgress() {
  if (currentCircuit && gameState === "editing") {
    try {
      localStorage.setItem(getSaveName(), JSON.stringify(grid));
    }
    catch (error) {
      console.log("Could not save", error);
    }
  }
}

function loadProgress() {
  let saved = localStorage.getItem(getSaveName());

  if (saved) {
    grid = JSON.parse(saved);
  }
}