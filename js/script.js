document.addEventListener("DOMContentLoaded", function () {

      const menuButton = document.querySelector(".three_lines_menu_button");
      const mobileMenu = document.querySelector(".mobile_hover_response_menu");

      if (!menuButton || !mobileMenu) {
        console.log("Menu button or mobile menu not found.");
        return;
      }

      function closeMobileMenu() {
        mobileMenu.classList.remove("open");

        menuButton.innerHTML = '<i data-lucide="menu"></i>';

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");

        lucide.createIcons();
      }


      menuButton.addEventListener("click", function (event) {

        event.stopPropagation();

        const menuIsOpen = mobileMenu.classList.toggle("open");

        if (menuIsOpen) {

          menuButton.innerHTML = '<i data-lucide="x"></i>';

          menuButton.setAttribute("aria-expanded", "true");
          menuButton.setAttribute("aria-label", "Close menu");

        } else {

          menuButton.innerHTML = '<i data-lucide="menu"></i>';

          menuButton.setAttribute("aria-expanded", "false");
          menuButton.setAttribute("aria-label", "Open menu");

        }

        lucide.createIcons();
      });


      const mobileMenuLinks = document.querySelectorAll(
        ".mobile_nav_list a, .mobile_menu_actions a"
      );

      mobileMenuLinks.forEach(function (link) {

        link.addEventListener("click", function () {
          closeMobileMenu();
        });

      });


      document.addEventListener("click", function (event) {

        const clickedInsideMenu = mobileMenu.contains(event.target);
        const clickedMenuButton = menuButton.contains(event.target);

        if (
          mobileMenu.classList.contains("open") &&
          !clickedInsideMenu &&
          !clickedMenuButton
        ) {
          closeMobileMenu();
        }

      });


      lucide.createIcons();

    });