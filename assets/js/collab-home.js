import { partners } from "assets/js/partners.js";

/* --------------------
CONFIG
-------------------- */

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
SESSION RANDOM
-------------------- */

let randomPartners;

const cachedPartners =
  sessionStorage.getItem(
    "qms-random-partners"
  );

if (cachedPartners) {

  randomPartners =
    JSON.parse(cachedPartners);

} else {

  randomPartners =
    [...partners]
      .sort(() => Math.random() - 0.5)
      .slice(0, VISIBLE_PARTNERS);

  sessionStorage.setItem(
    "qms-random-partners",
    JSON.stringify(randomPartners)
  );
}

/* --------------------
BUILD
-------------------- */

window.addEventListener(
  "load",
  buildBoard
);

window.addEventListener(
  "resize",
  debounce(buildBoard, 300)
);

/* --------------------
MAIN
-------------------- */

function buildBoard() {

  document
    .querySelectorAll(
      ".partner-node,.post-it,.stamp"
    )
    .forEach(el => el.remove());

  svg.innerHTML = "";

  const shuffled =
    [...slots]
      .sort(() => Math.random() - 0.5);

  randomPartners.forEach(
    (partner, index) => {

      const slot = shuffled[index];

      createPartner(
        partner,
        slot
      );
    }
  );

  createPostIts();
  createStamps();

  setupCenterHover();
}

/* --------------------
PARTNER
-------------------- */

function createPartner(
  partner,
  slot
) {

  const node =
    document.createElement("article");

  node.className =
    "partner-node";

  node.dataset.partner =
    partner.id;

  const rotate =
    random(-8, 8);

  node.style.left =
    `${slot.x}%`;

  node.style.top =
    `${slot.y}%`;

  node.style.setProperty(
    "--rotation",
    `${rotate}deg`
  );

  node.style.transform =
    `translate(-50%,-50%) rotate(${rotate}deg)`;

  node.innerHTML = `

    <div class="tape"></div>

    <img
      src="${partner.logo}"
      alt="${partner.name}"
    >

    <span class="partner-category">
      ${partner.category}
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
CONNECTION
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
    "d",
    `
    M ${x1} ${y1}
    Q ${curveX} ${curveY}
    ${x2} ${y2}
    `
  );

  path.setAttribute(
    "class",
    "connection"
  );

  svg.appendChild(path);

  return path;
}

/* --------------------
CARD HOVER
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
CENTER HOVER
-------------------- */

function setupCenterHover() {

  center.addEventListener(
    "mouseenter",
    () => {

      document
        .querySelectorAll(
          ".connection"
        )
        .forEach(
          el => el.classList.add(
            "active"
          )
        );

    }
  );

  center.addEventListener(
    "mouseleave",
    () => {

      document
        .querySelectorAll(
          ".connection"
        )
        .forEach(
          el => el.classList.remove(
            "active"
          )
        );

    }
  );
}

/* --------------------
POST IT
-------------------- */

function createPostIts() {

  const notes = [
    "QUEER",
    "COMMUNITY",
    "CARE",
    "DIY",
    "ART",
    "MUTUALISM",
    "RESIST",
    "LOVE"
  ];

  for (let i = 0; i < 4; i++) {

    const post =
      document.createElement("div");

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
      random(8, 90) + "%";

    post.style.transform =
      `rotate(${random(-14, 14)}deg)`;

    board.appendChild(post);
  }
}

/* --------------------
STAMPS
-------------------- */

function createStamps() {

  const stamps = [
    "QMS",
    "NETWORK",
    "QUEER",
    "COLLAB",
    "ART"
  ];

  for (let i = 0; i < 3; i++) {

    const stamp =
      document.createElement("div");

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
      `rotate(${random(-25, 25)}deg)`;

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