/* --------------------
CONFIG
-------------------- */

const DATA_URL = "collab.json";

const VISIBLE_PARTNERS = 15;

const board =
  document.querySelector(".network-board");

const svgBack =
  document.querySelector(
    ".board-connections-back"
  );

const svgFront =
  document.querySelector(
    ".board-connections-front"
  );

const center =
  document.querySelector(
    ".board-center"
  );

/* --------------------
SLOTS
-------------------- */

const slots = [

  { x: 12, y: 16 },
  { x: 26, y: 12 },
  { x: 42, y: 18 },

  { x: 68, y: 12 },
  { x: 84, y: 18 },

  { x: 18, y: 38 },
  { x: 34, y: 32 },

  { x: 72, y: 36 },
  { x: 86, y: 48 },

  { x: 14, y: 60 },
  { x: 30, y: 76 },

  { x: 50, y: 82 },

  { x: 68, y: 76 },
  { x: 84, y: 66 },

  { x: 78, y: 28 }

];


/* --------------------
INIT
-------------------- */

window.addEventListener(
  "DOMContentLoaded",
  initNetwork
);

/* --------------------
MAIN
-------------------- */

async function initNetwork() {

  if (
    !board ||
    !svgBack ||
    !svgFront ||
    !center
  ) {

    console.warn(
      "QMS Network: elementi mancanti"
    );

    return;

  }

  try {

    const partners =
      await loadPartners();

    buildBoard(partners);

    window.addEventListener(
      "resize",
      debounce(
        () => buildBoard(partners),
        300
      )
    );

  } catch (error) {

    console.error(
      "Errore caricamento partners:",
      error
    );

  }

}

/* --------------------
LOAD JSON
-------------------- */

async function loadPartners() {

  const response =
    await fetch(DATA_URL);

  if (!response.ok) {

    throw new Error(
      `HTTP ${response.status}`
    );

  }

  return await response.json();

}

/* --------------------
BUILD
-------------------- */

function buildBoard(partners) {

  document
    .querySelectorAll(
      ".partner-node,.post-it,.stamp"
    )
    .forEach(el => el.remove());

  svgBack.innerHTML = "";
  svgFront.innerHTML = "";

  const randomPartners =
    getRandomItems(partners);

  const shuffledSlots =
    [...slots].sort(
      () => Math.random() - 0.5
    );

  const createdNodes = [];

  randomPartners.forEach(
    (partner, index) => {

      const node =
        createPartner(
          partner,
          shuffledSlots[index]
        );

      createdNodes.push(node);

    }
  );

  setTimeout(() => {

    createSecondaryLinks(
      createdNodes
    );

  }, 50);

  createPostIts();
  createStamps();

}

/* --------------------
RANDOM
-------------------- */

function getRandomItems(
  partners
) {

  const cached =
    sessionStorage.getItem(
      "qms-random-network"
    );

  if (cached) {

    return JSON.parse(cached);

  }

  const selected =
    [...partners]

      .filter(
        item =>
          item.featured === true
      )

      .sort(
        () =>
          Math.random() - 0.5
      )

      .slice(
        0,
        VISIBLE_PARTNERS
      );

  sessionStorage.setItem(
    "qms-random-network",
    JSON.stringify(selected)
  );

  return selected;

}

/* --------------------
NODE
-------------------- */

function createPartner(
  partner,
  slot
) {

  const node =
    document.createElement("a");

  node.href =
    `collab.html#${partner.id}`;

  node.className =
    "partner-node";

  node.dataset.partner =
    partner.id;

  const jitterX =
    random(-9, 9);

  const jitterY =
    random(-9, 9);
  
    let finalX =
  slot.x + jitterX;

let finalY =
  slot.y + jitterY;

const distanceFromCenter =
  Math.hypot(
    finalX - 50,
    finalY - 50
  );

if (distanceFromCenter < 18) {

  const angle =
    Math.atan2(
      finalY - 50,
      finalX - 50
    );

  finalX =
    50 + Math.cos(angle) * 18;

  finalY =
    50 + Math.sin(angle) * 18;

}

  const rotationPool = [
    -15,
    -12,
    -10,
    -7,
    6,
    9,
    12,
    15
  ];

  const rotation =
    rotationPool[
      Math.floor(
        Math.random() *
        rotationPool.length
      )
    ];

  node.style.left =
  `${finalX}%`;
  
  node.style.top =
  `${finalY}%`;

  node.style.transform =
    `translate(-50%,-50%) rotate(${rotation}deg)`;

  node.innerHTML = `

    <div class="tape"></div>

    <img
      src="${partner.logo}"
      alt="${partner.name}"
      loading="lazy">

    <span class="partner-category">
      ${getEntityLabel(partner)}
    </span>

    <h3>
      ${partner.name}
    </h3>

    <p>
      ${partner.shortDescription}
    </p>

    <div class="node-tooltip">

      <strong>
        ${partner.name}
      </strong>

      <span>
        ${partner.category}
      </span>

      <p>
        ${partner.shortDescription}
      </p>

      <small>
        Apri scheda →
      </small>

    </div>

  `;

  board.appendChild(node);

  setTimeout(() => {

    const path =
      drawConnection(
        node,
        partner.id
      );

    setupNodeHover(
      node,
      path
    );

  }, 10);

  return node;

}

/* --------------------
LABELS
-------------------- */

function getEntityLabel(
  item
) {

  switch (
    item.entityType
  ) {

    case "publication":
      return "PUBBLICAZIONE";

    case "video":
      return "VIDEO";

    default:
      return item.category;

  }

}

/* --------------------
CENTER CONNECTIONS
-------------------- */

function drawConnection(
  node,
  partnerId
) {

  const boardRect =
    board.getBoundingClientRect();

  const centerRect =
    center.getBoundingClientRect();

  const nodeRect =
    node.getBoundingClientRect();

  const x1 =
    centerRect.left -
    boardRect.left +
    centerRect.width / 2;

  const y1 =
    centerRect.top -
    boardRect.top +
    centerRect.height / 2;

  const x2 =
    nodeRect.left -
    boardRect.left +
    nodeRect.width / 2;

  const y2 =
    nodeRect.top -
    boardRect.top +
    nodeRect.height / 2;

  const path =
    document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );

  path.dataset.partner =
    partnerId;

  path.setAttribute(
    "class",
    "connection"
  );

  path.setAttribute(
    "d",
    `M ${x1} ${y1} L ${x2} ${y2}`
  );

  svgFront.appendChild(path);

  return path;

}

/* --------------------
NODE TO NODE LINKS
-------------------- */

function createSecondaryLinks(
  nodes
) {

  const totalLinks =
    Math.min(
      Math.floor(nodes.length * 1.8),
      25
    );

  for (
    let i = 0;
    i < totalLinks;
    i++
  ) {

    const from =
      nodes[
        random(
          0,
          nodes.length - 1
        )
      ];

    const to =
      nodes[
        random(
          0,
          nodes.length - 1
        )
      ];

    if (
      !from ||
      !to ||
      from === to
    ) {
      continue;
    }

    drawNodeToNode(
      from,
      to
    );

  }

}

function drawNodeToNode(
  nodeA,
  nodeB
) {

  const boardRect =
    board.getBoundingClientRect();

  const rectA =
    nodeA.getBoundingClientRect();

  const rectB =
    nodeB.getBoundingClientRect();

  const x1 =
    rectA.left -
    boardRect.left +
    rectA.width / 2;

  const y1 =
    rectA.top -
    boardRect.top +
    rectA.height / 2;

  const x2 =
    rectB.left -
    boardRect.left +
    rectB.width / 2;

  const y2 =
    rectB.top -
    boardRect.top +
    rectB.height / 2;

  const path =
    document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );

  path.classList.add(
    "connection",
    "secondary"
  );

  path.setAttribute(
    "d",
    `M ${x1} ${y1} L ${x2} ${y2}`
  );

  svgBack.appendChild(path);

}

/* --------------------
HOVER
-------------------- */

function setupNodeHover(
  node,
  path
) {

  node.addEventListener(
    "mouseenter",
    () => {

      path.classList.add(
        "active"
      );

    }
  );

  node.addEventListener(
    "mouseleave",
    () => {

      path.classList.remove(
        "active"
      );

    }
  );

}

/* --------------------
POST-IT
-------------------- */

function createPostIts() {

  const notes = [

    "QUEER",
    "COMMUNITY",
    "ART",
    "CARE",
    "DIY",
    "RESIST",
    "MUTUALISM",
    "LOVE"

  ];

  for (let i = 0; i < 4; i++) {

    const post =
      document.createElement(
        "div"
      );

    post.className =
      "post-it";

    post.textContent =
      notes[
        Math.floor(
          Math.random() *
          notes.length
        )
      ];

    post.style.left =
      random(10, 90) + "%";

    post.style.top =
      random(10, 90) + "%";

    post.style.transform =
      `rotate(${random(-15,15)}deg)`;

    board.appendChild(post);

  }

}

/* --------------------
STAMPS
-------------------- */

function createStamps() {

  const stamps = [

    "QMS",
    "QUEER",
    "ART",
    "NETWORK",
    "COMMUNITY"

  ];

  for (let i = 0; i < 3; i++) {

    const stamp =
      document.createElement(
        "div"
      );

    stamp.className =
      "stamp";

    stamp.textContent =
      stamps[
        Math.floor(
          Math.random() *
          stamps.length
        )
      ];

    stamp.style.left =
      random(10, 80) + "%";

    stamp.style.top =
      random(10, 80) + "%";

    stamp.style.transform =
      `rotate(${random(-25,25)}deg)`;

    board.appendChild(stamp);

  }

}

/* --------------------
UTILS
-------------------- */

function random(
  min,
  max
) {

  return Math.floor(
    Math.random() *
    (max - min + 1)
  ) + min;

}

function debounce(
  fn,
  delay
) {

  let timer;

  return () => {

    clearTimeout(timer);

    timer =
      setTimeout(
        fn,
        delay
      );

  };

}