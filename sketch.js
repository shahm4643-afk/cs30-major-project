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

};

// GLOBAL VARIABLES
let gridRows, gridColumns, grid, yasMarina, deMonaco;
let gameState = "home";
let finishPaintMode = false;
let currentCircuit;
let redBullStartPosition, ferrariStartPosition, currentCircuitScale;
let winner = "";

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

// STARTING POSITIONS
let redBullStartingPosition = { x: 124, y: 118 };
let ferrariStartingPosition = { x: 124, y: 123 };
let monacoRedBullStart = { x: 134, y: 512 };
let monacoFerrariStart = { x: 134, y: 517 };

// CAR IMAGES AND PHYSICS
let redBullImage;
let redBullSpeed = 0;
let redBullAcceleration = 0.2;
let redBullMaxSpeed = 10;
let redBullFriction = 0.98;
let redBullTurnSpeed = 0.067;
let redBullAngle = 0;
let redBullX;
let redBullY;

let ferrariImage;
let ferrariSpeed = 0;
let ferrariAcceleration = 0.18;
let ferrariFriction = 0.98;
let ferrariMaxSpeed = 9.5;
let ferrariTurnSpeed = 0.065;
let ferrariAngle = 0;
let ferrariX;
let ferrariY;

let redBullState = "racing";
let ferrariState = "racing";

// CIRCUIT POSITION AND ZOOM
let circuitScale = 1;
let circuitPositionX = 0;
let circuitPositionY = 0;
let circuitShiftX = 0;
let circuitShiftY = 0;
let yasScale = 1.5;
let monacoScale = 1.2;

// LAP TIMES
let redBullStartTime = 0;
let ferrariStartTime = 0;
let redBullStarted = false;
let ferrariStarted = false;
let redBullTime = 0;
let ferrariTime = 0;

// CIRCUIT EDITOR
let kerbPaintMode = false;
let previousKerbX = -1;
let previousKerbY = -1;
let kerbStripe = 0;
let gridBeforePainting = null;
let savedEditedGrid = null;
let currentPalette;
let selectedColor;
let currentCircuitSettings;


// SETUP
async function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);

  gridRows = Math.floor(height / CELL_SIZE);
  gridColumns = Math.floor(width / CELL_SIZE);
  grid = generateEmptyGrid(gridColumns, gridRows);

  yasMarina = await loadJSON("yas_marina.json");
  deMonaco = await loadJSON("monaco.json");

  redBullImage = await loadImage("redbull.png");
  ferrariImage = await loadImage("ferrari.png");

  updateButtonPositions();

  // Start Monaco
  circuitShiftY = 52;

  startCircuit(
    deMonaco,
    monacoRedBullStart,
    monacoFerrariStart,
    monacoScale,
    CIRCUIT_SETTINGS.monaco
  );
}

function draw() {
  background("#10141c");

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
    textSize(50);

    if (gameState === "won") {
      fill("green");
      text(winner + " wins!", width / 2, 100);
    }
    else {
      fill("red");
      text("BOTH CRASHED", width / 2, 100);
    }

    drawTimes();
    drawHomeButton();
    drawRestartButton();
  }
}


// CIRCUIT SETUP
function startCircuit(circuit, redBullStart, ferrariStart, startingScale, settings, startInEditor = false) {
  if (startInEditor) {
    savedEditedGrid = null;
  }

  currentCircuit = circuit;
  currentCircuitSettings = settings;

  if (circuit === yasMarina) {
    selectPalette("yasMarina");
  }
  else if (circuit === deMonaco) {
    selectPalette("monaco");
  }

  redBullStartPosition = redBullStart;
  ferrariStartPosition = ferrariStart;
  currentCircuitScale = startingScale;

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
  // Update grid dimensions
  gridRows = grid.length;
  gridColumns = grid[0].length;

  // Red Bull starting position
  redBullX = redBullStart.x * CELL_SIZE;
  redBullY = redBullStart.y * CELL_SIZE;
  redBullAngle = radians(settings.startingAngle);
  redBullSpeed = 0;

  // Ferrari starting position
  ferrariX = ferrariStart.x * CELL_SIZE;
  ferrariY = ferrariStart.y * CELL_SIZE;
  ferrariAngle = radians(settings.startingAngle);
  ferrariSpeed = 0;

  winner = "";
  redBullState = "racing";
  ferrariState = "racing";
  redBullStarted = false;
  ferrariStarted = false;
  redBullTime = 0;
  ferrariTime = 0;

  circuitScale = startingScale;

  // Centre the circuit after expanding the grid
  centerCircuit();

  gameState = startInEditor ? "editing" : "playing";
}

function restartCircuit() {
  if (currentCircuit) {
    startCircuit(
      currentCircuit,
      redBullStartPosition,
      ferrariStartPosition,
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

function displayGrid() {
  // Only draw the cells that are on screen, so the game doesn't lag
  let firstColumn = max(0, screenToColumn(0));
  let lastColumn = min(gridColumns - 1, screenToColumn(width));
  let firstRow = max(0, screenToRow(0));
  let lastRow = min(gridRows - 1, screenToRow(height));

  // Draw circuit
  push();
  translate(circuitPositionX, circuitPositionY);
  scale(circuitScale);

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
      else {
          fill(gameState === "editing" ? 220 : "#10141c");
      }
      square(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE);
    }
  }
  pop();

  // Draw both cars separately
  if (gameState === "playing" || gameState === "finished" || gameState === "won") {
    push();
    translate(circuitPositionX, circuitPositionY);
    scale(circuitScale);

    // Get the car size for the selected circuit
    let carSize = currentCircuitSettings.carSize;

    // Red Bull
    push();
    translate(redBullX + CELL_SIZE / 2, redBullY + CELL_SIZE / 2);
    rotate(redBullAngle);

    if (redBullImage) {
      imageMode(CENTER);
      image(
        redBullImage,
        0,
        0,
        CELL_SIZE * 4 * carSize,
        CELL_SIZE * 4 * carSize
      );
    }
    pop();

    // Ferrari
    push();
    translate(ferrariX + CELL_SIZE / 2, ferrariY + CELL_SIZE / 2);
    rotate(ferrariAngle);

    if (ferrariImage) {
      imageMode(CENTER);
      image(
        ferrariImage,
        0,
        0,
        CELL_SIZE * 4.3 * carSize,
        CELL_SIZE * 2.3 * carSize
      );
    }
    pop();

    pop();

    imageMode(CORNER);
    rectMode(CORNER);
  }
}

function checkCrash() {
  fill("red");
  textSize(30);

  if (redBullState === "crashed") {
    text("Red Bull crashed", width / 2, 40);
  }

  if (ferrariState === "crashed") {
    text("Ferrari crashed", width / 2, 80);
  }
}

function handleMovement() {

  // RED BULL
  if (redBullState === "racing") {
    if (!redBullStarted && (keyIsDown(UP_ARROW) || keyIsDown(DOWN_ARROW))) {
      redBullStarted = true;
      redBullStartTime = millis();
    }

    if (keyIsDown(UP_ARROW)) {
      redBullSpeed += redBullAcceleration;
    }
    if (keyIsDown(DOWN_ARROW)) {
      redBullSpeed -= redBullAcceleration;
    }
    if (keyIsDown(LEFT_ARROW)) {
      redBullAngle -= redBullTurnSpeed;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      redBullAngle += redBullTurnSpeed;
    }

    redBullSpeed *= redBullFriction;
    redBullSpeed = constrain(redBullSpeed, -redBullMaxSpeed / 2, redBullMaxSpeed);

    redBullX += cos(redBullAngle) * redBullSpeed;
    redBullY += sin(redBullAngle) * redBullSpeed;

    redBullState = checkCollision(redBullX, redBullY);

    if (redBullState === "won") {
      redBullTime = millis() - redBullStartTime;
    }
  }

  // FERRARI
  if (ferrariState === "racing") {
    if (!ferrariStarted && (keyIsDown("KeyW") || keyIsDown("KeyS"))) {
      ferrariStarted = true;
      ferrariStartTime = millis();
    }

    if (keyIsDown("KeyW")) {
      ferrariSpeed += ferrariAcceleration;
    }
    if (keyIsDown("KeyS")) {
      ferrariSpeed -= ferrariAcceleration;
    }
    if (keyIsDown("KeyA")) {
      ferrariAngle -= ferrariTurnSpeed;
    }
    if (keyIsDown("KeyD")) {
      ferrariAngle += ferrariTurnSpeed;
    }

    ferrariSpeed *= ferrariFriction;
    ferrariSpeed = constrain(ferrariSpeed, -ferrariMaxSpeed / 2, ferrariMaxSpeed);

    ferrariX += cos(ferrariAngle) * ferrariSpeed;
    ferrariY += sin(ferrariAngle) * ferrariSpeed;

    ferrariState = checkCollision(ferrariX, ferrariY);

    if (ferrariState === "won") {
      ferrariTime = millis() - ferrariStartTime;
    }
  }

  // Check if the game is over
  if (redBullState !== "racing" && ferrariState !== "racing") {
    if (redBullState === "won" && ferrariState === "won") {
      winner = redBullTime < ferrariTime ? "Red Bull" : "Ferrari";
      gameState = "won";
    }
    else if (redBullState === "won") {
      winner = "Red Bull";
      gameState = "won";
    }
    else if (ferrariState === "won") {
      winner = "Ferrari";
      gameState = "won";
    }
    else {
      gameState = "finished";
    }
  }
}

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

function menuScreen() {
  fill("black");
  textSize(48);
  text("Select Your Circuit", width / 2, height / 2 - 100);

  drawButton("Yas Marina", menuButtonX, menuButtonY);
  drawButton("Circuit Template", menuButtonX, menuButtonY + 100);
  drawButton("Circuit De Monaco", menuButtonX, menuButtonY + 200);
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


// LAP TIMES
function drawTimes() {
  fill("black");
  textSize(30);
  text(timeText("Red Bull", redBullState, redBullStarted, redBullStartTime, redBullTime), width / 2, height - 70);
  text(timeText("Ferrari", ferrariState, ferrariStarted, ferrariStartTime, ferrariTime), width / 2, height - 35);
}

function timeText(name, state, started, startTime, finalTime) {
  if (state === "crashed") {
    return name + ": crashed";
  }

  if (state === "won") {
    return name + ": " + (finalTime / 1000).toFixed(3) + " s";
  }

  if (!started) {
    return name + ": 0.000 s";
  }

  return name + ": " + ((millis() - startTime) / 1000).toFixed(3) + " s";
}


function enlargeCircuit(amount) {
  circuitScale = constrain(circuitScale + amount, 0.5, 3);
  centerCircuit();
}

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
      startCircuit(yasMarina, redBullStartingPosition, ferrariStartingPosition, yasScale, CIRCUIT_SETTINGS.yasMarina, false);
    }
    // Circuit template
    else if (isMouseOver(menuButtonX, menuButtonY + 100, menuButtonWidth, menuButtonHeight)) {
      circuitShiftX = 0;
      circuitShiftY = 0;
      startTemplate();
    }
    // Monaco
    else if (isMouseOver(menuButtonX, menuButtonY + 200, menuButtonWidth, menuButtonHeight)) {
      circuitShiftX = 0;
      circuitShiftY = 52;
      startCircuit(deMonaco, monacoRedBullStart, monacoFerrariStart, monacoScale, CIRCUIT_SETTINGS.monaco, false);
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