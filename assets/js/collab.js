import { partners } from "assets/js/partners.js";

/* ====================================
   RANDOM ITEMS
==================================== */

export function getRandomPartners(
  count = 12
) {

  return [...partners]

    .filter(
      item => item.featured
    )

    .sort(
      () => Math.random() - 0.5
    )

    .slice(
      0,
      count
    );
}

/* ====================================
   ENTITY LABEL
==================================== */

export function getEntityLabel(
  item
) {

  switch (
    item.entityType
  ) {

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

/* ====================================
   CARD TEMPLATE
==================================== */

export function createPartnerCard(
  item
) {

  return `

    <article
      class="collab-card"
      data-id="${item.id}"
      data-category="${item.category}"
      data-type="${item.entityType}"
    >

      <div class="collab-card__logo">

        <img
          src="${item.logo}"
          alt="${item.name}"
          loading="lazy"
        >

      </div>

      <div class="collab-card__content">

        <span
          class="collab-card__type"
        >

          ${getEntityLabel(item)}

        </span>

        <h3>
          ${item.name}
        </h3>

        <p>
          ${item.shortDescription}
        </p>

        <div
          class="collab-card__tags"
        >

          ${(item.tags || [])
            .slice(0, 3)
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

        <button
          class="collab-open"
          data-partner="${item.id}"
        >

          Esplora →

        </button>

      </div>

    </article>

  `;
}

/* ====================================
   GRID RENDER
==================================== */

export function renderPartners(
  container,
  list
) {

  if (!container) return;

  container.innerHTML =

    list
      .map(
        createPartnerCard
      )
      .join("");

}

/* ====================================
   FILTER HELPERS
==================================== */

export function filterByType(
  items,
  type
) {

  if (
    type === "all"
  ) {

    return items;
  }

  return items.filter(
    item =>
      item.entityType === type
  );
}

export function filterByCategory(
  items,
  category
) {

  if (
    category === "all"
  ) {

    return items;
  }

  return items.filter(
    item =>
      item.category === category
  );
}

export function searchItems(
  items,
  term
) {

  const query =
    term
      .trim()
      .toLowerCase();

  if (!query) {

    return items;
  }

  return items.filter(
    item => {

      const content = [

        item.name,

        item.category,

        item.shortDescription,

        item.longDescription,

        ...(item.tags || [])

      ]

        .join(" ")

        .toLowerCase();

      return content.includes(
        query
      );
    }
  );
}

/* ====================================
   COUNTS
==================================== */

export function getStats(
  items
) {

  return {

    total:
      items.length,

    organizations:

      items.filter(
        item =>
          item.entityType ===
          "organization"
      ).length,

    publications:

      items.filter(
        item =>
          item.entityType ===
          "publication"
      ).length,

    videos:

      items.filter(
        item =>
          item.entityType ===
          "video"
      ).length

  };
}