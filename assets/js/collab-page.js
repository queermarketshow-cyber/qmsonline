import { partners } from "assets/js/partners.js";
import { initializeModalLinks } from "./collab-modal.js";

/* =====================================
   ELEMENTS
===================================== */

const grid =
  document.querySelector("#collab-grid");

const searchInput =
  document.querySelector("#collab-search");

const filterButtons =
  document.querySelectorAll(".filter-btn");

/* =====================================
   STATE
===================================== */

let activeType = "all";
let searchTerm = "";

/* =====================================
   INIT
===================================== */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    renderPartners(partners);

    setupFilters();
    setupSearch();

    updateResultsCounter(
      partners.length
    );

    openHashPartner();
  }
);

/* =====================================
   RENDER
===================================== */

function renderPartners(list) {

  if (!grid) return;

  grid.innerHTML =

    list
      .map(createCard)
      .join("");

  initializeModalLinks();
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
   CARD TEMPLATE
===================================== */

function createCard(item) {

  return `

    <article
      class="collab-card"
      data-id="${item.id}"
      data-category="${item.category}"
      data-type="${item.entityType}"
    >

      <div class="collab-card-image">

        <img
          src="${item.logo}"
          alt="${item.name}"
          loading="lazy"
        >

      </div>

      <div class="collab-card-content">

        <span
          class="collab-card-category"
        >

          ${getEntityLabel(item)}

        </span>

        <h3>
          ${item.name}
        </h3>

        <p>
          ${item.shortDescription}
        </p>

        <div class="collab-card-tags">

          ${(item.tags || [])
            .slice(0, 3)
            .map(
              tag =>
                `<span>${tag}</span>`
            )
            .join("")}

        </div>

        <button
          class="collab-open"
          data-partner="${item.id}"
          aria-label="Apri scheda ${item.name}"
        >
          Esplora →
        </button>

      </div>

    </article>

  `;
}

/* =====================================
   SEARCH
===================================== */

function setupSearch() {

  if (!searchInput) return;

  searchInput.addEventListener(
    "input",
    e => {

      searchTerm =
        e.target.value
          .trim()
          .toLowerCase();

      applyFilters();

    }
  );
}

/* =====================================
   FILTERS
===================================== */

function setupFilters() {

  filterButtons.forEach(
    button => {

      button.addEventListener(
        "click",
        () => {

          activeType =
            button.dataset.filter;

          filterButtons.forEach(
            btn =>
              btn.classList.remove(
                "active"
              )
          );

          button.classList.add(
            "active"
          );

          applyFilters();
        }
      );

    }
  );

}

/* =====================================
   APPLY FILTERS
===================================== */

function applyFilters() {

  const filteredItems =

    partners.filter(item => {

      const typeMatch =

        activeType === "all"

        ||

        item.entityType ===
        activeType;

      const searchableContent = [

        item.name,

        item.category,

        item.shortDescription,

        item.longDescription,

        ...(item.tags || [])

      ]

        .join(" ")

        .toLowerCase();

      const textMatch =

        searchableContent.includes(
          searchTerm
        );

      return (
        typeMatch &&
        textMatch
      );

    });

  renderPartners(
    filteredItems
  );

  updateResultsCounter(
    filteredItems.length
  );
}

/* =====================================
   COUNTER
===================================== */

function updateResultsCounter(
  count
) {

  const counter =
    document.querySelector(
      "#collab-results-count"
    );

  if (!counter) return;

  counter.textContent =

    `${count} elementi`;
}

/* =====================================
   HASH SUPPORT
===================================== */

function openHashPartner() {

  const hash =

    window.location.hash
      .replace("#", "");

  if (!hash) return;

  const target =

    partners.find(
      item => item.id === hash
    );

  if (!target) return;

  setTimeout(() => {

    const button =

      document.querySelector(
        `[data-partner="${hash}"]`
      );

    button?.click();

  }, 400);

}

/* =====================================
   OPTIONAL STATS
===================================== */

export function getNetworkStats() {

  return {

    total:
      partners.length,

    organizations:

      partners.filter(
        item =>
          item.entityType ===
          "organization"
      ).length,

    publications:

      partners.filter(
        item =>
          item.entityType ===
          "publication"
      ).length,

    videos:

      partners.filter(
        item =>
          item.entityType ===
          "video"
      ).length

  };

}