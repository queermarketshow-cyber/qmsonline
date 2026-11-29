import { partners }
from "./partners.js";

/* -----------------------
ELEMENTS
------------------------ */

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

/* -----------------------
INIT
------------------------ */

export function initializeModalLinks() {

  const buttons =
    document.querySelectorAll(
      ".collab-open"
    );

  buttons.forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const id =
          button.dataset.partner;

        const partner =
          partners.find(
            p => p.id === id
          );

        openPartner(partner);
      }
    );
  });
}

/* -----------------------
OPEN
------------------------ */

function openPartner(partner) {

  modalBody.innerHTML = `

    <div class="partner-detail">

      <div
        class="partner-detail-logo"
      >

        <img
          src="${partner.logo}"
          alt="${partner.name}"
        >

      </div>

      <span
        class="partner-detail-category"
      >
        ${partner.category}
      </span>

      <h2>
        ${partner.name}
      </h2>

      <p
        class="partner-detail-description"
      >
        ${partner.longDescription}
      </p>

      <div
        class="partner-detail-tags"
      >

        ${partner.tags
          .map(
            tag =>
            `
            <span>
              ${tag}
            </span>
            `
          )
          .join("")
        }

      </div>

      ${
        partner.website
        ? `
          <a
            href="${partner.website}"
            target="_blank"
            class="partner-link"
          >
            Visita il sito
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
}

/* -----------------------
CLOSE
------------------------ */

closeButton.addEventListener(
  "click",
  closeModal
);

modal.addEventListener(
  "click",
  e => {

    if (
      e.target === modal ||
      e.target.classList.contains(
        "partner-modal-overlay"
      )
    ) {

      closeModal();
    }
  }
);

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

function closeModal() {

  modal.classList.remove(
    "active"
  );

  document.body.style.overflow =
    "";
}