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
const EDITOR_BACKGROUND = "#bdbdbd"; // Change this to change the editing background
const DARK_FINISH = 3;
const KERB_RED = 4;
const KERB_WHITE = 5;
const EXTRA_SPACE = 1;


// CIRCUIT COLORS
const CIRCUIT_COLORS = {
  yasMarina: {
    track: "#585757",
    grass: "#477A45",
    white: "#FFFFFF",
    water: "#25BFE0",
    runoff: "#0B8F84",
    buildings: "#A6A6A6",
    buildingsDark: "#707070",
  },

  monaco: {
    track: "#585757",
    grass: "#53634B",
    white: "#FFFFFF",
    water: "#168FC1",
    runoff: "#B8A98D",
    buildings: "#B8B8B8",
    buildingsDark: "#777777",
  },

  redBullRing: {
    track: "#585757",
    grass: "#477A3C",
    white: "#FFFFFF",
    water: "#4B91A0",
    runoff: "#C8B7A0",
    buildings: "#A6A6A6",
    buildingsDark: "#707070",
  },

  spa: {
    track: "#585757",
    grass: "#23752b",
    white: "#FFFFFF",
    water: "#477E8C",
    runoff: "#B9B9B9",
    buildings: "#858585",
    buildingsDark: "#555555",
  },

  monza: {
    track: "#585757",
    grass: "#315D32",
    white: "#FFFFFF",
    water: "#3985A0",
    runoff: "#B8B8B8",
    buildings: "#A6A6A6",
    buildingsDark: "#707070",
  },

  silverstone: {
    track: "#585757",
    grass: "#477A45",
    white: "#FFFFFF",
    water: "#438A9A",
    runoff: "#B9B9B9",
    buildings: "#A6A6A6",
    buildingsDark: "#707070",
  },

  montreal: {
    track: "#585757",
    grass: "#397044",
    white: "#FFFFFF",
    water: "#287DA5",
    runoff: "#B8B8B8",
    buildings: "#929292",
    buildingsDark: "#626262",
  },
};


// CIRCUITS
const CIRCUITS = {
  yasMarina: {
    file: "yasMarina.json",
    palette: "yasMarina",
    startPosition: { x: 624, y: 550 },
    scale: 1.5,
    shiftY: 0,
    carSize: 1,
    startingAngle: 0,
    openInEditor: false,
  },

  monaco: {
    file: "monaco.json",
    palette: "monaco",
    startPosition: { x: 634, y: 1012 },
    scale: 1.2,
    shiftY: 52,
    carSize: 1.3,
    startingAngle: 180,
    openInEditor: false,
  },

  redBullRing: {
    file: "redBullRing.json",
    referenceFile: "redBullRing.png",
    palette: "redBullRing",
    startPosition: { x: 500, y: 500 },
    scale: 1,
    shiftY: 0,
    carSize: 1,
    startingAngle: 0,
    openInEditor: true,
  },

  spa: {
    file: "spaFrancorchamps.json",
    palette: "spa",
    startPosition: { x: 0, y: 0 },
    scale: 1,
    shiftY: 0,
    carSize: 1,
    startingAngle: 0,
    openInEditor: true,
  },

  // These circuits stay disabled until their JSON files are available.

  // monza: {
  //   file: "monza.json",
  //   palette: "monza",
  //   startPosition: { x: 0, y: 0 },
  //   scale: 1,
  //   shiftY: 0,
  //   carSize: 1,
  //   startingAngle: 0,
  //   openInEditor: true,
  // },

  // silverstone: {
  //   file: "silverstone.json",
  //   referenceFile: "silverstone.png",
  //   palette: "silverstone",
  //   startPosition: { x: 0, y: 0 },
  //   scale: 1,
  //   shiftY: 0,
  //   carSize: 1,
  //   startingAngle: 0,
  //   openInEditor: true,
  // },

  // montreal: {
  //   file: "montreal.json",
  //   referenceFile: "montreal.png",
  //   palette: "montreal",
  //   startPosition: { x: 0, y: 0 },
  //   scale: 1,
  //   shiftY: 0,
  //   carSize: 1,
  //   startingAngle: 0,
  //   openInEditor: true,
  // },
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


// DRIVERS
const DRIVERS = {
  maxVerstappen: {
    name: "Max Verstappen",
    team: "RedBull",
    image: "max.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  isackHadjar: {
    name: "Isack Hadjar",
    team: "RedBull",
    image: "hadjar.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  landoNorris: {
    name: "Lando Norris",
    team: "McLaren",
    image: "lando.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  oscarPiastri: {
    name: "Oscar Piastri",
    team: "McLaren",
    image: "oscar.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  lewisHamilton: {
    name: "Lewis Hamilton",
    team: "Ferrari",
    image: "lewis.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  charlesLeclerc: {
    name: "Charles Leclerc",
    team: "Ferrari",
    image: "charles.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  georgeRussel: {
    name: "George Russel",
    team: "Mercedes",
    image: "russel.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  kimiAntonelli: {
    name: "Kimi Antonelli",
    team: "Mercedes",
    image: "kimi.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },
};


// GLOBAL VARIABLES
let gridRows, gridColumns, grid;

let gameState = "home";
let finishPaintMode = false;
let currentCircuit;

let playerCar;
let selectedDriver;
let temporaryCarImage;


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


// CIRCUIT EDITOR
let kerbPaintMode = false;
let previousKerbX = -1;
let previousKerbY = -1;
let kerbStripe = 0;
let gridBeforePainting = null;
let savedEditedGrid = null;
let currentPalette;
let selectedColor;

let movingCircuit = false;
let lastMouseX = 0;
let lastMouseY = 0;


// SETUP
async function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);

  gridRows = Math.floor(height / CELL_SIZE);
  gridColumns = Math.floor(width / CELL_SIZE);
  grid = generateEmptyGrid(gridColumns, gridRows);

  // Load each circuit and its reference image, if it has one
  for (let name in CIRCUITS) {
    CIRCUITS[name].id = name;
    CIRCUITS[name].data = await loadJSON(CIRCUITS[name].file);

    if (CIRCUITS[name].referenceFile) {
      CIRCUITS[name].referenceImage = await loadImage(CIRCUITS[name].referenceFile);
    }
  }

  // Temporary image until the driver selection page is connected
  temporaryCarImage = await loadImage("redbull.png");

  // Temporary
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
}


function draw() {
  background(EDITOR_BACKGROUND);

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
function startCircuit(circuit) {
  currentCircuit = circuit;
  selectPalette(circuit.palette);

  circuitShiftX = 0;
  circuitShiftY = circuit.shiftY;

  grid = structuredClone(circuit.data);

  // Add extra space to every circuit
  for (let row of grid) {
    row.unshift(...Array(EXTRA_SPACE).fill(OPEN_TILE));
    row.push(...Array(EXTRA_SPACE).fill(OPEN_TILE));
  }

  for (let i = 0; i < EXTRA_SPACE; i++) {
    grid.unshift(Array(grid[0].length).fill(OPEN_TILE));
    grid.push(Array(grid[0].length).fill(OPEN_TILE));
  }

  
  loadProgress();
  gridRows = grid.length;
  gridColumns = grid[0].length;

  
  playerCar = new Car(
    selectedDriver,
    circuit.startPosition,
    circuit.startingAngle,
    circuit.carSize
  );

  circuitScale = circuit.scale;
  gameState = circuit.openInEditor ? "editing" : "playing";
  centerCircuit();
}


function restartCircuit() {
  if (currentCircuit) {
    let editedGrid = savedEditedGrid
      ? savedEditedGrid.map(row => [...row])
      : null;

    startCircuit(currentCircuit);

    if (editedGrid) {
      grid = editedGrid;
      gridRows = grid.length;
      gridColumns = grid[0].length;
      centerCircuit();
    }
  }
}


function startTemplate() {
  currentCircuit = null;
  selectPalette("yasMarina");

  grid = generateEmptyGrid(
    Math.floor(width / CELL_SIZE) + EXTRA_SPACE * 2,
    Math.floor(height / CELL_SIZE) + EXTRA_SPACE * 2
  );

  gridRows = grid.length;
  gridColumns = grid[0].length;

  circuitScale = 1;

  circuitPositionX = -EXTRA_SPACE * CELL_SIZE;
  circuitPositionY = -EXTRA_SPACE * CELL_SIZE;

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

  if (gameState !== "editing") {
    background("#2c3443");
  }

  // Only draw the cells that are on screen
  let firstColumn = max(0, screenToColumn(0));
  let lastColumn = min(gridColumns - 1, screenToColumn(width));
  let firstRow = max(0, screenToRow(0));
  let lastRow = min(gridRows - 1, screenToRow(height));

  push();
  translate(circuitPositionX, circuitPositionY);
  scale(circuitScale);

  // Draw the reference image behind the circuit
  if (gameState === "editing" && currentCircuit && currentCircuit.referenceImage) {
    tint(255, 150);

    image(
      currentCircuit.referenceImage,
      EXTRA_SPACE * CELL_SIZE,
      EXTRA_SPACE * CELL_SIZE,
      currentCircuit.data[0].length * CELL_SIZE * 0.26,
      currentCircuit.data.length * CELL_SIZE * 0.12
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
      let cell = grid[y][x];

      if (gameState !== "editing" && cell === OPEN_TILE) {
        continue;
      }

      if (typeof cell === "string") {
        fill(cell);
      }
      else if (cell === KERB_RED) {
        fill("#d62938");
      }
      else if (cell === KERB_WHITE) {
        fill("#e4dede");
      }
      else if (cell === IMPASSABLE) {
        fill("black");
      }
      else if (cell === FINISH_LINE) {
        fill("white");
      }
      else if (cell === DARK_FINISH) {
        fill(51, 51, 51);
      }
      else if (currentCircuit === CIRCUITS.yasMarina) {
        fill("#a1aea1");
      }
      else if (currentCircuit === CIRCUITS.monaco) {
        fill("#7caba9");
      }
      else if (gameState === "editing" && cell === OPEN_TILE) {
        noFill();
      }
      else {
        fill(220);
      }

      square(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE);
    }
  }

  pop();

  // Draw the player's car
  if (
    playerCar &&
    (
      gameState === "playing" ||
      gameState === "finished" ||
      gameState === "won"
    )
  ) {
    push();
    translate(circuitPositionX, circuitPositionY);
    scale(circuitScale);

    push();
    translate(
      playerCar.x + CELL_SIZE / 2,
      playerCar.y + CELL_SIZE / 2
    );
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

  // Start the lap timer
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

  if (
    playerGridX < 0 ||
    playerGridX >= gridColumns ||
    playerGridY < 0 ||
    playerGridY >= gridRows ||
    grid[playerGridY][playerGridX] !== currentPalette.track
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

  let paintValue;

  // Choose what to paint
  if (keyIsDown(SHIFT)) {
    paintValue = OPEN_TILE;
  }
  else if (finishPaintMode) {
    paintValue = FINISH_LINE;
  }
  else if (selectedColor) {
    paintValue = selectedColor;
  }
  else {
    paintValue = IMPASSABLE;
  }

  // Paint a 2 by 2 block
  for (let row = 0; row < 2; row++) {
    for (let column = 0; column < 2; column++) {
      let paintX = x + column;
      let paintY = y + row;

      if (paintX >= 0 && paintX < gridColumns && paintY >= 0 && paintY < gridRows) {
        grid[paintY][paintX] = paintValue;
      }
    }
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

  drawButton("Spa", menuButtonX + 300, menuButtonY);

  if (CIRCUITS.montreal) {
    drawButton("Montreal", menuButtonX + 300, menuButtonY + 100);
  }

  if (CIRCUITS.monza) {
    drawButton("Monza", menuButtonX + 300, menuButtonY + 200);
  }

  if (CIRCUITS.silverstone) {
    drawButton("Silverstone", menuButtonX + 300, menuButtonY + 300);
  }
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
      if (grid[y][x] !== OPEN_TILE) {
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

  circuitPositionX =
    width / 2 - centerX * circuitScale + circuitShiftX;

  circuitPositionY =
    height / 2 - centerY * circuitScale + circuitShiftY;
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
  if (
    gameState !== "home" &&
    isMouseOver(homeButtonX, homeButtonY, homeButtonWidth, homeButtonHeight)
  ) {
    gameState = "home";
    return;
  }

  // Restart button
  if (
    (gameState === "playing" || gameState === "finished" || gameState === "won") &&
    isMouseOver(restartButtonX, restartButtonY, restartButtonWidth, restartButtonHeight)
  ) {
    restartCircuit();
    return;
  }

  // Menu buttons
  if (gameState === "home") {
    savedEditedGrid = null;

    // Template
    if (isMouseOver(menuButtonX, menuButtonY, menuButtonWidth, menuButtonHeight)) {
      circuitShiftX = 0;
      circuitShiftY = 0;
      startTemplate();
    }

    // Yas Marina
    else if (isMouseOver(menuButtonX, menuButtonY + 100, menuButtonWidth, menuButtonHeight)) {
      startCircuit(CIRCUITS.yasMarina);
    }

    // Monaco
    else if (isMouseOver(menuButtonX, menuButtonY + 200, menuButtonWidth, menuButtonHeight)) {
      startCircuit(CIRCUITS.monaco);
    }

    // Red Bull Ring
    else if (isMouseOver(menuButtonX, menuButtonY + 300, menuButtonWidth, menuButtonHeight)) {
      startCircuit(CIRCUITS.redBullRing);
    }

    // Spa
    else if (isMouseOver(menuButtonX + 300, menuButtonY, menuButtonWidth, menuButtonHeight)) {
      startCircuit(CIRCUITS.spa);
    }

    // Montreal
    else if (
      CIRCUITS.montreal &&
      isMouseOver(menuButtonX + 300, menuButtonY + 100, menuButtonWidth, menuButtonHeight)
    ) {
      startCircuit(CIRCUITS.montreal);
    }

    // Monza
    else if (
      CIRCUITS.monza &&
      isMouseOver(menuButtonX + 300, menuButtonY + 200, menuButtonWidth, menuButtonHeight)
    ) {
      startCircuit(CIRCUITS.monza);
    }

    // Silverstone
    else if (
      CIRCUITS.silverstone &&
      isMouseOver(menuButtonX + 300, menuButtonY + 300, menuButtonWidth, menuButtonHeight)
    ) {
      startCircuit(CIRCUITS.silverstone);
    }
  }

  // Circuit editing
  else if (gameState === "editing") {
    // Hold Space and drag to move the circuit
    if (keyIsDown(32)) {
      movingCircuit = true;
      lastMouseX = mouseX;
      lastMouseY = mouseY;
      return;
    }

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

    // Move the circuit when Space is held
    if (movingCircuit) {
      circuitPositionX += mouseX - lastMouseX;
      circuitPositionY += mouseY - lastMouseY;

      lastMouseX = mouseX;
      lastMouseY = mouseY;

      return;
    }

    if (kerbPaintMode) {
      paintKerbCell();
    }
    else {
      paintCell();
    }
  }
}

function mouseReleased() {
  movingCircuit = false;

  previousKerbX = -1;
  previousKerbY = -1;

  saveProgress();
}


function keyPressed(event) {

  // Stop Space from scrolling the page
  if (keyCode === 32) {
    return false;
  }

  // Press P to save the circuit and start racing
  if ((key === "p" || key === "P") && gameState === "editing" && currentCircuit) {
    savedEditedGrid = grid.map(row => [...row]);
    kerbPaintMode = false;
    finishPaintMode = false;
    saveProgress();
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
  if (
    (key === "z" || key === "Z") &&
    (event.metaKey || event.ctrlKey) &&
    gameState === "editing" &&
    gridBeforePainting !== null
  ) {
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
  if (
    (key === "r" || key === "R") &&
    (gameState === "playing" || gameState === "finished" || gameState === "won")
  ) {
    restartCircuit();
  }

  // Move the circuit while editing
  if (gameState === "editing") {
    if (keyCode === LEFT_ARROW || key === "a" || key === "A") {
      circuitPositionX -= 20;
    }

    if (keyCode === RIGHT_ARROW || key === "d" || key === "D") {
      circuitPositionX += 20;
    }

    if (keyCode === UP_ARROW || key === "w" || key === "W") {
      circuitPositionY -= 20;
    }

    if (keyCode === DOWN_ARROW || key === "s" || key === "S") {
      circuitPositionY += 20;
    }
  }

  // Stop arrow keys from scrolling the page
  if (
    keyCode === RIGHT_ARROW ||
    keyCode === LEFT_ARROW ||
    keyCode === UP_ARROW ||
    keyCode === DOWN_ARROW
  ) {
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
  if (currentCircuit === CIRCUITS.spa) {
    return "changes_spa_clean";
  }

  if (currentCircuit) {
    return "changes_" + currentCircuit.id;
  }

  return "changes_template";
}



function getOriginalCell(x, y) {
  if (!currentCircuit) {
    return OPEN_TILE;
  }

  let data = currentCircuit.data;
  let dataX = x - EXTRA_SPACE;
  let dataY = y - EXTRA_SPACE;

  if (dataY >= 0 && dataY < data.length && dataX >= 0 && dataX < data[dataY].length) {
    return data[dataY][dataX];
  }

  return OPEN_TILE;
}


function saveProgress() {
  if (gameState !== "editing") {
    return;
  }


  let changes = [];

  for (let y = 0; y < gridRows; y++) {
    for (let x = 0; x < gridColumns; x++) {
      if (grid[y][x] !== getOriginalCell(x, y)) {
        changes.push([x, y, grid[y][x]]);
      }
    }
  }

  try {
    localStorage.setItem(getSaveName(), JSON.stringify(changes));
  }
  catch (error) {
    console.log("Could not save", error);
  }
}


function loadProgress() {
  let saved = localStorage.getItem(getSaveName());

  if (!saved) {
    return;
  }

  // Put every saved change back onto the grid
  let changes = JSON.parse(saved);

  for (let change of changes) {
    let x = change[0];
    let y = change[1];

    if (y < grid.length && x < grid[0].length) {
      grid[y][x] = change[2];
    }
  }
}