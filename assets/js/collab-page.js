import { partners } from "assets/js/partners.js";
import { initializeModalLinks } from "assets/js//collab-modal.js";

const grid =
  document.querySelector("#collab-grid");

const searchInput =
  document.querySelector("#collab-search");

const filterButtons =
  document.querySelectorAll(".filter-btn");

let activeCategory = "all";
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

  }
);

/* =====================================
   RENDER
===================================== */

function renderPartners(list) {

  grid.innerHTML =
    list
      .map(createCard)
      .join("");

  initializeModalLinks();
}

/* =====================================
   CARD TEMPLATE
===================================== */

function createCard(partner) {

  return `

    <article
      class="collab-card"
      data-id="${partner.id}"
      data-category="${partner.category}"
    >

      <div class="collab-card-image">

        <img
          src="${partner.logo}"
          alt="${partner.name}"
          loading="lazy"
        >

      </div>

      <div class="collab-card-content">

        <span class="collab-card-category">
          ${partner.category}
        </span>

        <h3>
          ${partner.name}
        </h3>

        <p>
          ${partner.shortDescription}
        </p>

        <div class="collab-card-tags">

          ${partner.tags
            .slice(0, 3)
            .map(
              tag =>
                `<span>${tag}</span>`
            )
            .join("")}

        </div>

        <button
          class="collab-open"
          data-partner="${partner.id}"
          aria-label="Apri scheda ${partner.name}"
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

  filterButtons.forEach(button => {

    button.addEventListener(
      "click",
      () => {

        activeCategory =
          button.dataset.filter;

        filterButtons.forEach(btn =>
          btn.classList.remove("active")
        );

        button.classList.add(
          "active"
        );

        applyFilters();
      }
    );

  });

}

/* =====================================
   APPLY FILTERS
===================================== */

function applyFilters() {

  const filteredPartners =
    partners.filter(partner => {

      const categoryMatch =
        activeCategory === "all"
        || partner.category === activeCategory;

      const searchableContent = [

        partner.name,

        partner.shortDescription,

        partner.longDescription,

        partner.category,

        ...(partner.tags || [])

      ]
        .join(" ")
        .toLowerCase();

      const textMatch =
        searchableContent.includes(
          searchTerm
        );

      return (
        categoryMatch &&
        textMatch
      );
    });

  renderPartners(
    filteredPartners
  );

  updateResultsCounter(
    filteredPartners.length
  );
}

/* =====================================
   OPTIONAL RESULTS COUNTER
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
    `${count} realtà`;
}

/* =====================================
   URL HASH SUPPORT
===================================== */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    const hash =
      window.location.hash
        .replace("#", "");

    if (!hash) return;

    const target =
      partners.find(
        p => p.id === hash
      );

    if (!target) return;

    setTimeout(() => {

      const button =
        document.querySelector(
          `[data-partner="${hash}"]`
        );

      button?.click();

    }, 300);

  }
);