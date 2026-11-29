import { partners } from "assets/js/partners.js";

/* =====================================
   ELEMENTS
===================================== */

const modal =
  document.querySelector(
    "#partner-modal"
  );

const modalBody =
  document.querySelector(
    "#modal-body"
  );

const closeButton =
  document.querySelector(
    "#modal-close"
  );

/* =====================================
   INIT
===================================== */

export function initializeModalLinks() {

  const buttons =
    document.querySelectorAll(
      ".collab-open"
    );

  buttons.forEach(button => {

    button.addEventListener(
      "click",
      event => {

        event.preventDefault();

        const id =
          button.dataset.partner;

        const item =
          partners.find(
            p => p.id === id
          );

        if (!item) return;

        openItem(item);

      }
    );

  });

}

/* =====================================
   ENTITY LABEL
===================================== */

function getEntityLabel(item) {

  switch (item.entityType) {

    case "publication":
      return "PUBBLICAZIONE";

    case "video":
      return "VIDEO";

    case "project":
      return "PROGETTO";

    default:
      return item.category;

  }

}

/* =====================================
   ACTION LABEL
===================================== */

function getActionLabel(item) {

  switch (item.entityType) {

    case "video":
      return "Guarda il video";

    case "publication":
      return "Scopri la pubblicazione";

    default:
      return "Visita il sito";

  }

}

/* =====================================
   OPEN
===================================== */

function openItem(item) {

  modalBody.innerHTML = `

    <div class="partner-detail">

      <div
        class="partner-detail-header"
      >

        <div
          class="partner-detail-logo"
        >

          <img
            src="${item.logo}"
            alt="${item.name}"
            loading="lazy"
          >

        </div>

        <div
          class="partner-detail-meta"
        >

          <span
            class="partner-detail-category"
          >

            ${getEntityLabel(item)}

          </span>

          ${item.year
            ? `
              <span
                class="partner-detail-year"
              >
                ${item.year}
              </span>
            `
            : ""
          }

          ${item.location
            ? `
              <span
                class="partner-detail-location"
              >
                ${item.location}
              </span>
            `
            : ""
          }

        </div>

      </div>

      <h2>
        ${item.name}
      </h2>

      <p
        class="partner-detail-description"
      >

        ${item.longDescription}

      </p>

      <div
        class="partner-detail-tags"
      >

        ${(item.tags || [])
          .map(
            tag => `
              <span>
                ${tag}
              </span>
            `
          )
          .join("")
        }

      </div>

      ${
        item.website
          ? `
            <a
              href="${item.website}"
              target="_blank"
              rel="noopener noreferrer"
              class="partner-link"
            >

              ${getActionLabel(item)}

            </a>
          `
          : ""
      }

    </div>

  `;

  modal.classList.add(
    "active"
  );

  document.body.style.overflow =
    "hidden";

  updateUrlHash(item.id);

}

/* =====================================
   URL STATE
===================================== */

function updateUrlHash(id) {

  history.replaceState(
    null,
    "",
    `#${id}`
  );

}

/* =====================================
   CLOSE
===================================== */

function closeModal() {

  modal.classList.remove(
    "active"
  );

  document.body.style.overflow =
    "";

  history.replaceState(
    null,
    "",
    window.location.pathname
  );

}

/* =====================================
   EVENTS
===================================== */

if (closeButton) {

  closeButton.addEventListener(
    "click",
    closeModal
  );

}

if (modal) {

  modal.addEventListener(
    "click",
    e => {

      if (

        e.target === modal

        ||

        e.target.classList.contains(
          "partner-modal-overlay"
        )

      ) {

        closeModal();

      }

    }
  );

}

document.addEventListener(
  "keydown",
  e => {

    if (
      e.key === "Escape"
    ) {

      closeModal();

    }

  }
);

/* =====================================
   EXTERNAL OPEN SUPPORT
===================================== */

export function openItemById(id) {

  const item =
    partners.find(
      partner =>
        partner.id === id
    );

  if (!item) return;

  openItem(item);

}