/* --------------------
CONFIG
-------------------- */

const DATA_URL =
  "collab.json";

const VISIBLE_PARTNERS = 12;

const board =
  document.querySelector(".network-board");

const svg =
  document.querySelector(".board-connections");

const center =
  document.querySelector(".board-center");

/* --------------------
SLOTS
-------------------- */

const slots = [

  { x: 10, y: 12 },
  { x: 28, y: 10 },
  { x: 72, y: 12 },
  { x: 88, y: 25 },

  { x: 12, y: 38 },
  { x: 88, y: 42 },

  { x: 18, y: 68 },
  { x: 32, y: 88 },

  { x: 68, y: 87 },
  { x: 84, y: 74 },

  { x: 22, y: 55 },
  { x: 78, y: 58 }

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

  if (!board || !svg || !center) {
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

function buildBoard(
  partners
) {

  document
    .querySelectorAll(
      ".partner-node,.post-it,.stamp"
    )
    .forEach(
      el => el.remove()
    );

  svg.innerHTML = "";

  const randomPartners =
    getRandomItems(
      partners
    );

  const shuffledSlots =
    [...slots]
      .sort(
        () =>
          Math.random() - 0.5
      );

  randomPartners.forEach(
    (partner, index) => {

      createPartner(
        partner,
        shuffledSlots[index]
      );

    }
  );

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

  const rotation =
    random(-8, 8);

  node.style.left =
    `${slot.x}%`;

  node.style.top =
    `${slot.y}%`;

  node.style.transform =
    `translate(-50%,-50%) rotate(${rotation}deg)`;

  node.innerHTML = `

    <div class="tape"></div>

    <img
      src="${partner.logo}"
      alt="${partner.name}"
      loading="lazy"
    >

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
CONNECTIONS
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

  const curveX =
    ((x1 + x2) / 2) +
    random(-120, 120);

  const curveY =
    ((y1 + y2) / 2) +
    random(-120, 120);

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
    `
    M ${x1} ${y1}
    Q ${curveX} ${curveY}
    ${x2} ${y2}
    `
  );

  svg.appendChild(path);

  return path;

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
      `rotate(${random(-12,12)}deg)`;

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