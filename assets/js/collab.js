import { partners } from "assets/js/partners.js";

export function getRandomPartners(count = 12) {
  const shuffled = [...partners].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function createPartnerCard(partner) {
  return `
    <article
      class="collab-card"
      data-category="${partner.category}"
      data-id="${partner.id}"
    >

      <div class="collab-card__logo">
        <img
          src="${partner.logo}"
          alt="${partner.name}"
          loading="lazy"
        >
      </div>

      <div class="collab-card__content">

        <span class="collab-card__category">
          ${partner.category}
        </span>

        <h3>
          ${partner.name}
        </h3>

        <p>
          ${partner.shortDescription}
        </p>

      </div>

    </article>
  `;
}

export function renderPartners(container, list) {
  container.innerHTML = list
    .map(createPartnerCard)
    .join("");
}