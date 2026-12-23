// Major Project
// Muhammad Abidi
// January 19, 2027

// References:

// Extra for Experts:


// CONSTANTS
const OPEN_TILE = 0;
const IMPASSABLE = 1;
const FINISH_LINE = 2;
const SPAWN_MARKER = "#00FFFF";
const CELL_SIZE = 10;
const EDITOR_BACKGROUND = "#2c2929"; // Change this to change the editing background
const DARK_FINISH = 3;
const KERB_RED = 4;
const KERB_WHITE = 5;


// Empty cells added around every circuit 
const PADDING = { left: 100, top: 100, right: 1, bottom: 1 };

const SECTOR_MARKER = "#ee07ee";
const SECTOR_COLORS = {
  trackBest: "#A855F7",   // Purple
  personalBest: "#22C55E", // Green
  slower: "#FACC15",       // Yellow
};

// CIRCUIT COLORS
const CIRCUIT_COLORS = {
  yasMarina: {
    track: "#585757",
    grass: "#96d483",
    gdarkgrass: "#1c5a1a",
    white: "#FFFFFF",
    water: "#25BFE0",
    runoff: "#3db9ae",
    buildings: "#A6A6A6",
    buildingsDark: "#707070",
  },

  monaco: {
      track: "#585757",
      grass: "#569243",
      white: "#FFFFFF",
      water: "#7db4cc",
      treeDark: "#234A20",     // Darker foliage and shading
      treeTrunk: "#79502F",    // Tree trunk
      // yachtWindows: "#102331", // Dark windows 6
      yachtShadow: "#6c6767",  // Shadow and lower hull7
      // yachtDeck: "#C49A6C",    // Wooden deck details8
      // yachtDetails: "#D9E0E3", // Antenna and small details9
      lightrunoff: "#110801",
      // runoff: "#d5b384",
      // darkrunoff: "#c8ab82",
      // buildings: "#B8B8B8",
      // buildingsDark: "#777777"
      f1banner: "#dd0909",
      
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
};


// CIRCUITS
// startPosition is measured from the circuit's own file. The padding is added automatically.
const CIRCUITS = {
  yasMarina: {
    name: "Yas Marina",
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
    name: "Circuit de Monaco",
    file: "circuits/monaco.json",
    palette: "monaco",
    startPosition: { x: 114, y: 0 },
    scale: 0.4,
    shiftY: -70,
    carSize: 1.7,
    speedMultiplier: 0.8,
    startingAngle: 120,
    openInEditor: false,
  },

  redBullRing: {
    name: "Redbull Ring",
    file: "circuits/redbullRing.json",
    palette: "redBullRing",
    startPosition: { x: 513, y: 395 },
    scale: 0.5,
    shiftY: 0,
    carSize: 1.5,
    speedMultiplier: 0.95,
    startingAngle: -34,
    openInEditor: false,
  },

  spa: {
    name: "Circuit de Spa-Francorchamps",
    file: "circuits/spaFrancorchamps.json",
    palette: "spa",
    startPosition: { x: 355, y: 280 },
    scale: 0.5,
    shiftY: 0,
    carSize: 2,
    speedMultiplier: 1.2,
    startingAngle: 150,
    openInEditor: false,
  },

  monza: {
    name: "Autodromo Nazionale Monza",
    file: "circuits/monza.json",
    palette: "monza",
    startPosition: { x: 560, y: 535 },
    scale: 0.5,
    shiftY: 0,
    carSize: 2,
    speedMultiplier: 1,
    startingAngle: 180,
    openInEditor: true,
  },

  silverstone: {
    name: "Silverstonee",
    file: "circuits/silverstone.json",
    palette: "silverstone",
    startPosition: { x: 235, y: 140 },
    scale: 0.55,
    shiftY: 0,
    carSize: 1.3,
    speedMultiplier: 1,
    startingAngle: 34,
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
    // Sector timing
    this.sectorTimes = [null, null, null];
    this.sectorResults = [null, null, null];

    this.nextSector = 0;
    this.sectorStartTime = 0;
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
let bestSectorTimes = [null, null, null];
let previousSectorTimes = [null, null, null];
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
let spawnPaintMode = false;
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
function findSpawnPosition(circuit) {
  // Search the loaded grid for the spawn marker
  for (let y = 0; y < gridRows; y++) {
    for (let x = 0; x < gridColumns; x++) {
      if (grid[y][x] === SPAWN_MARKER) {
        return { x, y };
      }
    }
  }

  // Fall back to the old coordinates if no marker exists
  return {
    x: circuit.startPosition.x + PADDING.left,
    y: circuit.startPosition.y + PADDING.top
  };
}

function startCircuit(circuit) {

  // Reset sector comparisons only when changing circuits.
  if (currentCircuit !== circuit) {
    bestSectorTimes = [null, null, null];
    previousSectorTimes = [null, null, null];
  }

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
  const spawnPosition = findSpawnPosition(circuit);

  playerCar = new Car(
    selectedDriver,
    spawnPosition,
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

  // Find the visible part of the circuit.
  let firstColumn = max(0, screenToColumn(0));
  let lastColumn = min(gridColumns - 1, screenToColumn(width));
  let firstRow = max(0, screenToRow(0));
  let lastRow = min(gridRows - 1, screenToRow(height));

  push();

  translate(circuitPositionX, circuitPositionY);
  scale(circuitScale);

  // REFERENCE IMAGE (underneath the circuit)
  if (
    gameState === "editing" &&
    currentCircuit &&
    currentCircuit.referenceImage
  ) {

    let ref = currentCircuit.referenceImage;

    let mapWidth = currentCircuit.data[0].length * CELL_SIZE;
    let mapHeight = currentCircuit.data.length * CELL_SIZE;

    // Change these values to adjust the image.
    let refScale = 0.5;
    let refX = 700;
    let refY = 500;

    let imageScale = Math.min(
      mapWidth / ref.width,
      mapHeight / ref.height
    ) * refScale;

    tint(255, 150);
    imageMode(CORNER);

    image(
      ref,
      refX,
      refY,
      ref.width * imageScale,
      ref.height * imageScale
    );

    noTint();
    imageMode(CORNER);
  }

  // CIRCUIT GRID
  let tileOpacity = 190;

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

      if (cell === SPAWN_MARKER) {
        if (gameState === "editing") {
          fill(0, 255, 255, 85);
        }
        else {
          fill(currentPalette.track);
        }
            
      }

      else if (typeof cell === "string") {

        if (
          gameState === "editing" &&
          currentCircuit &&
          currentCircuit.referenceImage
        ) {
          let tileColor = color(cell);

          fill(
            red(tileColor),
            green(tileColor),
            blue(tileColor),
            tileOpacity
          );
        }
        else {
          fill(cell);
        }
      }

      else if (cell === KERB_RED) {
        fill("#d62938");
      }

      else if (cell === KERB_WHITE) {
        fill(currentCircuit === CIRCUITS.spa ? "#e1c912" : "#FFFFFF");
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

      else if (gameState === "editing" && cell === OPEN_TILE) {
        noFill();
      }

      else if (currentCircuit === CIRCUITS.yasMarina) {
        fill("#a1aea1");
      }

      else if (currentCircuit === CIRCUITS.monaco) {
        fill("#7caba9");
      }

      else {
        fill(220);
      }

      square(
        x * CELL_SIZE,
        y * CELL_SIZE,
        CELL_SIZE
      );
    }
  }

  pop();

  // PLAYER'S CAR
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

      const carImage = playerCar.driver.image;

      const carWidth = CELL_SIZE * 5 * playerCar.carSize;
      const carHeight = CELL_SIZE * 2.5 * playerCar.carSize;

      image(
        carImage,
        0,
        0,
        carWidth,
        carHeight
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

  // Each circuit has its own base speed
  let speedMultiplier = currentCircuit.speedMultiplier || 1;
  let acceleration = playerCar.driver.acceleration * speedMultiplier;
  let maxSpeed = playerCar.driver.maxSpeed * speedMultiplier;

  // Start the lap timer
  if (!playerCar.started && (keyIsDown(UP_ARROW) || keyIsDown(DOWN_ARROW))) {
    playerCar.started = true;
    playerCar.startTime = millis();
    playerCar.sectorStartTime = millis();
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

    // Yas Marina runoff
    if (
      currentCircuit === CIRCUITS.yasMarina &&
      currentCell === currentPalette.runoff
    ) {
      playerCar.speed *= 0.10;
    }

    // Sector and finish markers
else if (
  currentCell === SPAWN_MARKER ||
  isSectorMarker(currentCell) ||
  currentCell === FINISH_LINE ||
  currentCell === DARK_FINISH
) {
  playerCar.speed *= playerCar.driver.friction;
}

    // Grass
    else if (currentCell === currentPalette.grass) {
      playerCar.speed *= 0.30;
    }

    // Other surfaces
    else if (currentCell !== currentPalette.track) {
      playerCar.speed *= 0.85;
    }

    // Normal track
    else {
      playerCar.speed *= playerCar.driver.friction;
    }
  }

  playerCar.speed = constrain(playerCar.speed, -maxSpeed / 2, maxSpeed);

  // Remember the previous position.
  let previousX = playerCar.x;
  let previousY = playerCar.y;

  // Move the car.
  playerCar.x += cos(playerCar.moveAngle) * playerCar.speed;
  playerCar.y += sin(playerCar.moveAngle) * playerCar.speed;

  // Check for walls.
  playerCar.state = checkCollision(playerCar.x, playerCar.y);

  if (playerCar.state === "crashed") {
    gameState = "finished";
    return;
  }

  // Check sector checkpoints and finish line.
  checkSectorCrossing(previousX, previousY);
}


// COLLISION DETECTION
// Get the value of a circuit cell at a position.
function getCellAt(x, y) {
  let gridX = Math.floor((x + CELL_SIZE / 2) / CELL_SIZE);
  let gridY = Math.floor((y + CELL_SIZE / 2) / CELL_SIZE);

  if (
    gridX < 0 ||
    gridX >= gridColumns ||
    gridY < 0 ||
    gridY >= gridRows
  ) {
    return null;
  }

  return grid[gridY][gridX];
}


// Check whether a cell is a sector checkpoint.
function isSectorMarker(cell) {
  return (
    typeof cell === "string" &&
    cell.toLowerCase() === SECTOR_MARKER.toLowerCase()
  );
}


// Check for a crash.
function checkCollision(carX, carY) {
  let cell = getCellAt(carX, carY);

  if (cell === null || cell === IMPASSABLE || cell === "#000000") {
    return "crashed";
  }

  return "racing";
}


// Record a completed sector.
function recordSectorTime(sector) {
  let splitTime = millis() - playerCar.sectorStartTime;

  playerCar.sectorTimes[sector] = splitTime;

  // New fastest sector this session.
  if (
    bestSectorTimes[sector] === null ||
    splitTime < bestSectorTimes[sector]
  ) {
    playerCar.sectorResults[sector] = {
      color: SECTOR_COLORS.trackBest,
      label: "BEST"
    };

    bestSectorTimes[sector] = splitTime;
  }

  // Faster than the previous attempt.
  else if (
    previousSectorTimes[sector] !== null &&
    splitTime < previousSectorTimes[sector]
  ) {
    playerCar.sectorResults[sector] = {
      color: SECTOR_COLORS.personalBest,
      label: "FASTER"
    };
  }

  // Slower than the previous attempt.
  else {
    playerCar.sectorResults[sector] = {
      color: SECTOR_COLORS.slower,
      label: "SLOWER"
    };
  }

  previousSectorTimes[sector] = splitTime;
  playerCar.sectorStartTime = millis();
}


// Detect the two sector lines and finish line.
function checkSectorCrossing(previousX, previousY) {

  // Check the path between the car's old and new positions.
  let distance = dist(
    previousX, previousY,
    playerCar.x, playerCar.y
  );

  let steps = Math.max(1, Math.ceil(distance / (CELL_SIZE / 2)));

  let previousCell = getCellAt(previousX, previousY);

  for (let i = 1; i <= steps; i++) {

    let amount = i / steps;

    let x = previousX + (playerCar.x - previousX) * amount;
    let y = previousY + (playerCar.y - previousY) * amount;

    let currentCell = getCellAt(x, y);

    // First and second purple checkpoints.
    if (
      isSectorMarker(currentCell) &&
      !isSectorMarker(previousCell) &&
      playerCar.nextSector < 2
    ) {
      recordSectorTime(playerCar.nextSector);
      playerCar.nextSector++;
    }

    // Finish line.
    let crossedFinish =
      (currentCell === FINISH_LINE || currentCell === DARK_FINISH) &&
      previousCell !== FINISH_LINE &&
      previousCell !== DARK_FINISH;

    if (crossedFinish && playerCar.nextSector === 2) {

      // Record the third sector.
      recordSectorTime(2);

      // Complete the lap.
      playerCar.finalTime = millis() - playerCar.startTime;
      playerCar.state = "won";
      gameState = "won";

      return;
    }

    previousCell = currentCell;
  }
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
function formatRaceTime(time) {
  return (time / 1000).toFixed(3);
}


function drawTimes() {
  if (!playerCar) {
    return;
  }

  push();
  noStroke();
  textAlign(CENTER, CENTER);

  // DRIVER AND CIRCUIT NAME
  fill(15, 21, 32, 230);
  rect(width / 2 - 170, 12, 340, 55, 8);

  fill("#A8B5C5");
  textSize(12);
  text(currentCircuit.name, width / 2, 28);

  fill("white");
  textSize(19);
  text(playerCar.driver.name, width / 2, 49);


  // SECTOR TIMING BOX
  let boxWidth = Math.min(width - 24, 450);
  let boxHeight = 110;

  let boxX = width / 2 - boxWidth / 2;
  let boxY = height - boxHeight - 12;

  fill(15, 21, 32, 235);
  rect(boxX, boxY, boxWidth, boxHeight, 8);


  // LAP TIME
  let lapTime = 0;

  if (playerCar.state === "won") {
    lapTime = playerCar.finalTime;
  }
  else if (playerCar.started) {
    lapTime = millis() - playerCar.startTime;
  }

  fill("white");
  textSize(18);

  if (playerCar.state === "crashed") {
    text("LAP TIME: CRASHED", width / 2, boxY + 20);
  }
  else {
    text(
      "LAP TIME: " + formatRaceTime(lapTime) + " s",
      width / 2,
      boxY + 20
    );
  }


// SECTOR TIMES
for (let i = 0; i < 3; i++) {

  let color = "#A8B5C5";
  let label = "WAITING";
  let sectorTime = null;

  // Show the live time for the current sector.
  if (
    playerCar.started &&
    playerCar.nextSector === i &&
    playerCar.state === "racing"
  ) {
    sectorTime = millis() - playerCar.sectorStartTime;
    color = "white";
    label = "LIVE";
  }

  // Show the completed sector result.
  else if (playerCar.sectorResults[i] !== null) {
    color = playerCar.sectorResults[i].color;
    label = playerCar.sectorResults[i].label;
    sectorTime = playerCar.sectorTimes[i];
  }

  let timeText = "---";

  if (sectorTime !== null) {
    timeText = formatRaceTime(sectorTime);
  }

  let columnX = boxX + (boxWidth / 3) * i + boxWidth / 6;

  fill(color);
  textSize(17);
  text("S" + (i + 1) + "  " + timeText, columnX, boxY + 61);

  textSize(10);
  text(label, columnX, boxY + 86);
}

  pop();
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
    if (spawnPaintMode) {
      placeSpawnMarker();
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

function placeSpawnMarker() {
  let x = screenToColumn(mouseX);
  let y = screenToRow(mouseY);

  if (x < 0 || x >= gridColumns ||
      y < 0 || y >= gridRows) {
    return;
  }

  // Spawn must be placed on the actual racing surface
  if (grid[y][x] !== currentPalette.track &&
      grid[y][x] !== SPAWN_MARKER) {
    return;
  }

  // Remove the previous marker and restore its track tile
  for (let row = 0; row < gridRows; row++) {
    for (let column = 0; column < gridColumns; column++) {
      if (grid[row][column] === SPAWN_MARKER) {
        grid[row][column] = currentPalette.track;
      }
    }
  }

  // Place the new spawn marker
  grid[y][x] = SPAWN_MARKER;

  spawnPaintMode = false;
  saveProgress();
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

  // Press P to switch between editing and racing
  if (event.key.toLowerCase() === "p" && currentCircuit) {

    // EDITING → PLAYING
    if (gameState === "editing") {
      kerbPaintMode = false;
      finishPaintMode = false;
      spawnPaintMode = false;

      saveProgress();

      // Find the saved spawn marker
      const spawnPosition = findSpawnPosition(currentCircuit);

      // Recreate the car at the spawn position
      playerCar = new Car(
        selectedDriver,
        spawnPosition,
        currentCircuit.startingAngle,
        currentCircuit.carSize
      );

      gameState = "playing";
    }

    // PLAYING / FINISHED / WON → EDITING
    else if (
      gameState === "playing" ||
      gameState === "finished" ||
      gameState === "won"
    ) {
      kerbPaintMode = false;
      finishPaintMode = false;
      spawnPaintMode = false;

      if (playerCar) {
        playerCar.speed = 0;
      }

      gameState = "editing";
    }

    return false;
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

  // Press E to export the clean circuit JSON without editor padding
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

  // S to paint sector markers
  if ((key === "s" || key === "S") && gameState === "editing") {
    selectedColor = SECTOR_MARKER;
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

  // V switches to spawn-point placement mode
  if ((key === "v" || key === "V") && gameState === "editing") {
    spawnPaintMode = !spawnPaintMode;
    kerbPaintMode = false;
    finishPaintMode = false;
    return false;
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