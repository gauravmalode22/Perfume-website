document.addEventListener("DOMContentLoaded", function () {
  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Search
  const searchButton = document.querySelector(".search_toggle");
  const searchPanel = document.querySelector("#site-search");
  const searchInput = document.querySelector("#product-search");
  const searchFeedback = document.querySelector(".search_feedback");
  const productCards = document.querySelectorAll(".product_card");

  function filterProducts() {
    if (!searchInput) return;

    const query = searchInput.value.trim().toLowerCase();
    let matches = 0;

    productCards.forEach(function (card) {
      const found = card.textContent.toLowerCase().includes(query);
      card.hidden = !found;
      if (found) matches++;
    });

    if (searchFeedback) {
      searchFeedback.textContent = query
        ? matches
          ? matches + " result(s) found"
          : "No fragrances found"
        : "";
    }
  }

  if (searchButton && searchPanel && searchInput) {
    searchButton.addEventListener("click", function () {
      const open = searchPanel.hidden;
      searchPanel.hidden = !open;
      searchButton.setAttribute("aria-expanded", String(open));

      if (open) {
        searchInput.focus();
      } else {
        searchInput.value = "";
        filterProducts();
      }
    });

    searchInput.addEventListener("input", filterProducts);

    searchPanel.addEventListener("submit", function (event) {
      event.preventDefault();
      filterProducts();
    });
  }

  // Mobile menu
  const menuButton = document.querySelector(".three_lines_menu_button");
  const mobileMenu = document.querySelector(".mobile_hover_response_menu");

  if (menuButton && mobileMenu) {
    function closeMobileMenu() {
      mobileMenu.classList.remove("open");
      menuButton.innerHTML = '<i data-lucide="menu"></i>';
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
      refreshIcons();
    }

    menuButton.addEventListener("click", function (event) {
      event.stopPropagation();

      const open = mobileMenu.classList.toggle("open");
      menuButton.innerHTML = open
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      refreshIcons();
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", function (event) {
      if (
        mobileMenu.classList.contains("open") &&
        !mobileMenu.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  refreshIcons();
});