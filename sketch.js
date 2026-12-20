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

// Empty cells added around every circuit 
const PADDING = { left: 100, top: 100, right: 1, bottom: 1 };


// CIRCUIT COLORS
const CIRCUIT_COLORS = {
  yasMarina: {
    sector: "#ee07ee",
    track: "#585757",
    grass: "#2d822a",
    gdarkgrass: "#1c5a1a",
    white: "#FFFFFF",
    water: "#25BFE0",
    runoff: "#3db9ae",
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
    grass: "#438B3D",
    white: "#FFFFFF",
    water: "#4B91A0",
    runoff: "#CBB995",
    buildings: "#ED2939",
    buildingsDark: "#707070",
  },

  spa: {
    track: "#585757",
    grass: "#23752b",
    white: "#FFFFFF",
    water: "#c80d19",
    runoff: "#FDDA24",
    buildings: "#171414",
    buildingsDark: "#555555",
  },

  monza: {
    track: "#585757",//1
    grass: "#34852D",//2
    white: "#513422",

    water: "#3985A0",
    //runoff: "#D5BD8E",
    runoff: "#fbdc9f",
    buildings: "#ff0000",

    buildingsDark: "#707070",
    tree: "#264a27",
    darkgreen: "#1C5517",
  },

  silverstone: {
    track: "#585757", //1
    grass: "#477A45", //2
    f1grass: "#2d502c", //3
    lightgrass: "#6bad69",

    lightrunoff: "#fadfb9",
    runoff: "#d5b384",
    darkrunoff: "#c8ab82",

    buildings: "#A6A6A6",
    buildingsDark: "#000000",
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
// startPosition is measured from the circuit's own file. The padding is added automatically.
const CIRCUITS = {
  yasMarina: {
    file: "circuits/yasMarina.json",
    palette: "yasMarina",
    startPosition: { x: 680, y: 573 },
    scale: 0.4,
    shiftY: 0,
    carSize: 2,
    speedMultiplier: 1.15,
    startingAngle: -90,
    openInEditor: false,
  },

  monaco: {
    file: "circuits/monaco.json",
    palette: "monaco",
    startPosition: { x: 134, y: 445 },
    scale: 0.9,
    shiftY: 0,
    carSize: 1.2,
    speedMultiplier: 0.8,
    startingAngle: 180,
    openInEditor: false,
  },

  redBullRing: {
    file: "circuits/redbullRing.json",
    palette: "redBullRing",
    startPosition: { x: 513, y: 395 },
    scale: 0.8,
    shiftY: 0,
    carSize: 1.5,
    speedMultiplier: 0.95,
    startingAngle: -34,
    openInEditor: false,
  },

  spa: {
    file: "circuits/spaFrancorchamps.json",
    palette: "spa",
    startPosition: { x: 355, y: 280 },
    scale: 0.5,
    shiftY: 0,
    carSize: 2,
    speedMultiplier: 1.2,
    startingAngle: 0,
    openInEditor: false,
  },

  monza: {
    file: "circuits/monza.json",
    palette: "monza",
    startPosition: { x: 560, y: 535 },
    scale: 0.7,
    shiftY: 0,
    carSize: 2,
    speedMultiplier: 1,
    startingAngle: 0,
    openInEditor: false,
  },

  silverstone: {
    file: "circuits/silverstone.json",
    palette: "silverstone",
    startPosition: { x: 235, y: 140 },
    scale: 0.75,
    shiftY: 0,
    carSize: 1,
    speedMultiplier: 1,
    startingAngle: 0,
    openInEditor: false,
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
    this.moveAngle = this.angle;   // the direction the car is actually travelling
    this.sliding = false;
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
    image: "cars/redbull.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  isackHadjar: {
    name: "Isack Hadjar",
    team: "RedBull",
    image: "cars/redbull.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  landoNorris: {
    name: "Lando Norris",
    team: "McLaren",
    image: "cars/mclaren.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  oscarPiastri: {
    name: "Oscar Piastri",
    team: "McLaren",
    image: "cars/mclaren.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  lewisHamilton: {
    name: "Lewis Hamilton",
    team: "Ferrari",
    image: "cars/ferrari.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  charlesLeclerc: {
    name: "Charles Leclerc",
    team: "Ferrari",
    image: "cars/ferrari.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  georgeRussell: {
    name: "George Russel",
    team: "Mercedes",
    image: "cars/mercedes.png",
    acceleration: 0.2,
    maxSpeed: 10,
    friction: 0.98,
    turnSpeed: 0.067,
  },

  kimiAntonelli: {
    name: "Kimi Antonelli",
    team: "Mercedes",
    image: "cars/mercedes.png",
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
let embeddedGame = false;
let loadErrorMessage = "";

function assetPath(path) {
  const prefix = window.location.pathname.includes("/website/") ? "../" : "";
  return prefix + path;
}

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
let paintSize = 5;
let kerbPaintMode = false;
let previousKerbX = -1;
let previousKerbY = -1;
let kerbStripe = 0;
let gridBeforePainting = null;
let currentPalette;
let selectedColor;

let movingCircuit = false;
let lastMouseX = 0;
let lastMouseY = 0;

// Drift settings
const DRIFT_MIN_SPEED = 3;     // you must be going at least this fast to drift
const DRIFT_TURN_BOOST = 1.6;  // how much sharper the car turns while drifting

// SETUP
function stopArrowKeyScroll(event) {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
  }
}

async function setup() {
  const gameContainer = document.getElementById("game-container");

  embeddedGame = Boolean(gameContainer);

  // Stop the browser page from scrolling while driving with the arrow keys.
  window.addEventListener("keydown", stopArrowKeyScroll, { capture: true });

  const canvasHeight = embeddedGame
    ? Math.max(600, Math.floor(windowHeight * 0.78))
    : windowHeight;

  const canvas = createCanvas(
    embeddedGame ? Math.min(windowWidth * 0.88, 1320) : windowWidth,
    canvasHeight
  );

  if (embeddedGame) {
    canvas.parent("game-container");
  }

  textAlign(CENTER, CENTER);

  gridRows = Math.floor(height / CELL_SIZE);
  gridColumns = Math.floor(width / CELL_SIZE);
  grid = generateEmptyGrid(gridColumns, gridRows);

  // Read the selected driver and circuit from the website URL.
  const params = new URLSearchParams(window.location.search);
  const requestedDriver = params.get("driver");
  const requestedCircuit = params.get("circuit");

  // Convert the short driver IDs used by the website.
  const driverKeys = {
    norris: "landoNorris",
    piastri: "oscarPiastri",
    leclerc: "charlesLeclerc",
    hamilton: "lewisHamilton",
    verstappen: "maxVerstappen",
    hadjar: "isackHadjar",
    russell: "georgeRussell",
    antonelli: "kimiAntonelli",
  };

  const driverData = DRIVERS[driverKeys[requestedDriver] || requestedDriver];

  if (!driverData) {
    const circuitQuery = requestedCircuit
      ? "?circuit=" + encodeURIComponent(requestedCircuit)
      : "";

    window.location.href = "website/driver-selection.html" + circuitQuery;
    return;
  }

  const selectedCircuitData = CIRCUITS[requestedCircuit];

  if (!selectedCircuitData) {
    window.location.href =
      "website/circuit-selection.html?driver=" +
      encodeURIComponent(requestedDriver);
    return;
  }

  // Load only the selected circuit and car at the same time.
  try {
    const [circuitData, driverImage, referenceImage] = await Promise.all([
      loadJSON(assetPath(selectedCircuitData.file)),
      loadImage(assetPath(driverData.image)),
      selectedCircuitData.referenceFile
        ? loadImage(assetPath(selectedCircuitData.referenceFile))
        : Promise.resolve(null),
    ]);

    if (!Array.isArray(circuitData) || circuitData.length === 0 ||
        !Array.isArray(circuitData[0])) {
      throw new Error("The selected circuit file is empty or invalid.");
    }

    selectedCircuitData.data = circuitData;

    if (referenceImage) {
      selectedCircuitData.referenceImage = referenceImage;
    }

    selectedDriver = new Driver(
      driverData.name,
      driverData.team,
      driverImage,
      driverData.acceleration,
      driverData.maxSpeed,
      driverData.friction,
      driverData.turnSpeed
    );
  }
  catch (error) {
    console.error("Unable to load the selected car or circuit:", error);
    gameState = "error";
    loadErrorMessage = "Could not load the selected car or circuit. Please return to selection and try again.";
    return;
  }

  updateButtonPositions();
  startCircuit(selectedCircuitData);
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

  else if (gameState === "error") {
    fill("white");
    textSize(24);
    text(loadErrorMessage, width / 2, height / 2, width * 0.8);
  }

  else if (gameState === "playing") {
    handleMovement();
    displayGrid();
    showCoordinates();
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

  // Add extra space around the circuit
  for (let row of grid) {
    row.unshift(...Array(PADDING.left).fill(OPEN_TILE));
    row.push(...Array(PADDING.right).fill(OPEN_TILE));
  }

  for (let i = 0; i < PADDING.top; i++) {
    grid.unshift(Array(grid[0].length).fill(OPEN_TILE));
  }

  for (let i = 0; i < PADDING.bottom; i++) {
    grid.push(Array(grid[0].length).fill(OPEN_TILE));
  }

  // Put back everything that was painted before

  loadProgress();
  gridRows = grid.length;
  gridColumns = grid[0].length;

  // The start position is measured from the circuit file, so add the padding
  playerCar = new Car(
    selectedDriver,
    {
      x: circuit.startPosition.x + PADDING.left,
      y: circuit.startPosition.y + PADDING.top,
    },
    circuit.startingAngle,
    circuit.carSize
  );

  circuitScale = circuit.scale;
  gameState = circuit.openInEditor ? "editing" : "playing";
  centerCircuit();
}


function restartCircuit() {
  if (currentCircuit) {
    startCircuit(currentCircuit);   // loads your saved painting again
    gameState = "playing";          // restart should race, not reopen the editor
  }
}


function startTemplate() {
  currentCircuit = null;
  selectPalette("yasMarina");

  grid = generateEmptyGrid(
    Math.floor(width / CELL_SIZE) + PADDING.left + PADDING.right,
    Math.floor(height / CELL_SIZE) + PADDING.top + PADDING.bottom
  );

  loadProgress();
  gridRows = grid.length;
  gridColumns = grid[0].length;

  circuitScale = 1;

  circuitPositionX = -PADDING.left * CELL_SIZE;
  circuitPositionY = -PADDING.top * CELL_SIZE;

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
    imageMode(CENTER, CENTER);

    image(
      currentCircuit.referenceImage,
      PADDING.left * CELL_SIZE + 900,
      PADDING.top * CELL_SIZE - 100,
      currentCircuit.data[0].length * CELL_SIZE * 1,
      currentCircuit.data.length * CELL_SIZE*0.7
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
        if (currentCircuit === CIRCUITS.spa) {
          fill("#e1c912");
        }
        else {
          fill("#FFFFFF");
        }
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

      // Keep the same square display size as the original Red Bull car.
      const carImage = playerCar.driver.image;

      const carWidth = CELL_SIZE * 5 * playerCar.carSize;
      const carHeight = CELL_SIZE * 2.5 * playerCar.carSize;

      image(carImage, 0, 0, carWidth, carHeight);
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

  // Each circuit has its own base speed
  let speedMultiplier = currentCircuit.speedMultiplier || 1;
  let acceleration = playerCar.driver.acceleration * speedMultiplier;
  let maxSpeed = playerCar.driver.maxSpeed * speedMultiplier;

  // Start the lap timer
  if (!playerCar.started && (keyIsDown(UP_ARROW) || keyIsDown(DOWN_ARROW))) {
    playerCar.started = true;
    playerCar.startTime = millis();
  }

  // Acceleration and braking
  if (keyIsDown(UP_ARROW)) {
    playerCar.speed += acceleration;
  }

  if (keyIsDown(DOWN_ARROW)) {
    playerCar.speed -= acceleration;
  }

  // Steering: -1 is left, 1 is right
  let steering = 0;

  if (keyIsDown(LEFT_ARROW)) {
    steering -= 1;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    steering += 1;
  }

  // Drift: hold Shift while steering and going fast enough
  let drifting = keyIsDown(SHIFT) && steering !== 0 && playerCar.speed > DRIFT_MIN_SPEED;

  let turnSpeed = playerCar.driver.turnSpeed;

  if (drifting) {
    turnSpeed *= DRIFT_TURN_BOOST;
  }

  playerCar.angle += steering * turnSpeed;

  // How far the car is pointing away from where it is travelling
  let angleDifference = atan2(
    sin(playerCar.angle - playerCar.moveAngle),
    cos(playerCar.angle - playerCar.moveAngle)
  );

  if (drifting) {
    // The travel direction follows slowly, so the car slides sideways
    playerCar.sliding = true;
    playerCar.moveAngle += angleDifference * 0.04;
    playerCar.speed *= 0.99;
  }
  else if (playerCar.sliding) {
    // Shift released: the tyres grip again and the car straightens out
    playerCar.moveAngle += angleDifference * 0.15;

    if (abs(angleDifference) < 0.03) {
      playerCar.sliding = false;
      playerCar.moveAngle = playerCar.angle;
    }
  }
  else {
    playerCar.moveAngle = playerCar.angle;
  }

  // Apply friction depending on the surface
  let playerGridX = Math.floor((playerCar.x + CELL_SIZE / 2) / CELL_SIZE);
  let playerGridY = Math.floor((playerCar.y + CELL_SIZE / 2) / CELL_SIZE);

  if (
    playerGridX < 0 ||
    playerGridX >= gridColumns ||
    playerGridY < 0 ||
    playerGridY >= gridRows
  ) {
    playerCar.speed *= 0.85;
  }
  else {
    let currentCell = grid[playerGridY][playerGridX];

    // Grass: slow down drastically
    if (currentCell === currentPalette.grass) {
      playerCar.speed *= 0.30;
    }

    // Other surfaces that aren't the track
    else if (currentCell !== currentPalette.track) {
      playerCar.speed *= 0.85;
    }

    // Normal track
    else {
      playerCar.speed *= playerCar.driver.friction;
    }
  }

  playerCar.speed = constrain(playerCar.speed, -maxSpeed / 2, maxSpeed);

  // Move the car in the direction it is travelling, not the way it faces
  playerCar.x += cos(playerCar.moveAngle) * playerCar.speed;
  playerCar.y += sin(playerCar.moveAngle) * playerCar.speed;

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

  const cell = grid[gridY][gridX];

  // Keep older saved black wall cells solid as well.
  if (cell === IMPASSABLE || cell === "#000000") {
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
  for (let row = 0; row < paintSize; row++) {
    for (let column = 0; column < paintSize; column++) {
      let paintX = x + column;
      let paintY = y + row;

      if (paintX < gridColumns && paintY < gridRows) {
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

    const canvasWidth = embeddedGame
        ? Math.min(windowWidth * 0.88, 1320)
        : windowWidth;

    const canvasHeight = embeddedGame
        ? Math.max(600, Math.floor(windowHeight * 0.78))
        : windowHeight;

    resizeCanvas(canvasWidth, canvasHeight);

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

if (
    gameState !== "home" &&
    isMouseOver(homeButtonX, homeButtonY, homeButtonWidth, homeButtonHeight)
) {
    // Return to the main F1 website.
    window.location.href = "website/index.html";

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

  // Press E to export the clean circuit JSON without editor padding.
  if ((key === "e" || key === "E") && gameState === "editing") {
    saveProgress();

    const cleanGrid = grid
      .slice(PADDING.top, grid.length - PADDING.bottom)
      .map(row => row.slice(PADDING.left, row.length - PADDING.right));

    const fileName = currentCircuit
      ? currentCircuit.file.split("/").pop()
      : "newCircuit.json";

    saveJSON(cleanGrid, fileName);
  }

  // Press F to paint the finish line
  if (key === "f" || key === "F") {
    finishPaintMode = true;
  }
  // Press D to paint the dark finish line
  if (key === "d" || key === "D") {
    selectedColor = DARK_FINISH;
  }

  // Press R to restart the race
  if (
    (key === "r" || key === "R") &&
    (gameState === "playing" || gameState === "finished" || gameState === "won")
  ) {
    restartCircuit();
  }

  // Stop arrow keys from scrolling the page
  if (
    keyCode === RIGHT_ARROW ||
    keyCode === LEFT_ARROW ||
    keyCode === UP_ARROW ||
    keyCode === DOWN_ARROW
  ) {
    event.preventDefault();
    return false;
  }

  // Zoom in and out
  if (key === "+" || key === "=") {
    enlargeCircuit(0.1);
  }

  if (key === "-") {
    enlargeCircuit(-0.1);
  }

  // G to switch between 2x2 and 1x1 painting
  if ((key === "g" || key === "G") && gameState === "editing") {
    if (paintSize === 2) {
      paintSize = 1;
    }
    else {
      paintSize = 2;
    }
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
    const circuitName = currentCircuit.file.split("/").pop().replace(/\.json$/i, "");
    return "changes_" + circuitName;
  }

  return "changes_template";
}


// What this cell was before you painted on it
function getOriginalCell(x, y) {
  if (!currentCircuit) {
    return OPEN_TILE;
  }

  let data = currentCircuit.data;
  let dataX = x - PADDING.left;
  let dataY = y - PADDING.top;

  if (dataY >= 0 && dataY < data.length && dataX >= 0 && dataX < data[dataY].length) {
    return data[dataY][dataX];
  }

  return OPEN_TILE;
}


function saveProgress() {
  if (gameState !== "editing") {
    return;
  }

  // Only remember the cells that are different from the original circuit
  let changes = [];

  for (let y = 0; y < gridRows; y++) {
    for (let x = 0; x < gridColumns; x++) {
      if (grid[y][x] !== getOriginalCell(x, y)) {
        changes.push([x, y, grid[y][x]]);
      }
    }
  }

  // The padding is saved too, so changing PADDING later can't break the save
  try {
    localStorage.setItem(getSaveName(), JSON.stringify({
      left: PADDING.left,
      top: PADDING.top,
      changes: changes,
    }));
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

  let data = JSON.parse(saved);

  // Older saves are a plain list, made when the padding was 1 cell
  let savedLeft = 1;
  let savedTop = 1;
  let changes = data;

  if (!Array.isArray(data)) {
    savedLeft = data.left;
    savedTop = data.top;
    changes = data.changes;
  }

  // Move every saved cell to where it belongs with the current padding
  for (let change of changes) {
    let x = change[0] - savedLeft + PADDING.left;
    let y = change[1] - savedTop + PADDING.top;

    if (y >= 0 && y < grid.length && x >= 0 && x < grid[0].length) {
      grid[y][x] = change[2];
    }
  }
}