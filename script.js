(function () {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link, .nav-cta");

  function setMenuState(open) {
    if (!navMenu || !navToggle) return;
    navMenu.classList.toggle("open", open);
    navToggle.classList.toggle("active", open);
    navToggle.setAttribute("aria-expanded", String(open));
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !navMenu.classList.contains("open");
      setMenuState(willOpen);
    });

    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        setMenuState(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setMenuState(false);
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  const currentPage = window.location.pathname.split("/").pop();
  if (currentPage) {
    navLinks.forEach((link) => {
      const hrefPage = link.getAttribute("href");
      if (link.classList.contains("nav-link")) {
        link.classList.toggle("active", hrefPage === currentPage);
      }
    });
  }
})();


// Writing & Erasing Animation
  const roles = [
    "Nepal's Fastest Typer",
    "Web Developer",
    "App Developer",
    "Graphic Designer"
  ];

  const writingRole = document.getElementById("writingRole");
  let roleIdx = 0;
  let charIdx = 0;
  let erasing = false;

  function typeRole() {
    if (!writingRole) return;
    const text = roles[roleIdx];

    if (!erasing) {
      charIdx++;
      writingRole.textContent = text.slice(0, charIdx);

      if (charIdx === text.length) {
        erasing = true;
        setTimeout(typeRole, 1400);
        return;
      }
      setTimeout(typeRole, 75);
    } else {
      charIdx--;
      writingRole.textContent = text.slice(0, charIdx);

      if (charIdx === 0) {
        erasing = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeRole, 280);
        return;
      }
      setTimeout(typeRole, 40);
    }
  }

  typeRole();




  (function () {
  const burger = document.getElementById("navBurger");
  const linksBox = document.getElementById("navLinks");
  const allLinks = document.querySelectorAll(".nav-item, .nav-cta");
  const pageItems = document.querySelectorAll(".nav-item");

  function toggleDrawer(open) {
    if (!burger || !linksBox) return;
    burger.classList.toggle("open", open);
    linksBox.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  }

  if (burger && linksBox) {
    burger.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleDrawer(!linksBox.classList.contains("open"));
    });

    document.addEventListener("click", (e) => {
      if (!linksBox.contains(e.target) && !burger.contains(e.target)) {
        toggleDrawer(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleDrawer(false);
    });
  }

  allLinks.forEach((link) => {
    link.addEventListener("click", () => toggleDrawer(false));
  });

  const currentFile = window.location.pathname.split("/").pop();
  if (currentFile) {
    pageItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === currentFile);
    });
  }

  // Writing & Erasing Animation
  const roles = [
    "Nepal's Fastest Typer",
    "Web Developer",
    "App Developer",
    "Graphic Designer"
  ];

  const writingRole = document.getElementById("writingRole");
  let roleIdx = 0;
  let charIdx = 0;
  let erasing = false;

  function typeRole() {
    if (!writingRole) return;
    const text = roles[roleIdx];

    if (!erasing) {
      charIdx++;
      writingRole.textContent = text.slice(0, charIdx);

      if (charIdx === text.length) {
        erasing = true;
        setTimeout(typeRole, 1400);
        return;
      }
      setTimeout(typeRole, 75);
    } else {
      charIdx--;
      writingRole.textContent = text.slice(0, charIdx);

      if (charIdx === 0) {
        erasing = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeRole, 280);
        return;
      }
      setTimeout(typeRole, 40);
    }
  }

  typeRole();
})();


(function () {
  const burger = document.getElementById("navBurger");
  const linksBox = document.getElementById("navLinks");
  const allLinks = document.querySelectorAll(".nav-item, .nav-cta");
  const pageItems = document.querySelectorAll(".nav-item");

  function setDrawer(open) {
    if (!burger || !linksBox) return;
    burger.classList.toggle("open", open);
    linksBox.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  }

  if (burger && linksBox) {
    burger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = linksBox.classList.contains("open");
      setDrawer(!isOpen);
    });

    // Prevent clicks inside the drawer from closing it prematurely
    linksBox.addEventListener("click", (e) => {
      e.stopPropagation();
    });

    // Close when tapping anywhere outside
    document.addEventListener("click", (e) => {
      if (
        linksBox.classList.contains("open") &&
        !linksBox.contains(e.target) &&
        !burger.contains(e.target)
      ) {
        setDrawer(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setDrawer(false);
    });
  }

  allLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  const currentFile = window.location.pathname.split("/").pop();
  if (currentFile) {
    pageItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === currentFile);
    });
  }

  // Writing & Erasing Animation
  const roles = [
    "Nepal's Fastest Typer",
    "Web Developer",
    "App Developer",
    "Graphic Designer"
  ];

  const writingRole = document.getElementById("writingRole");
  let roleIdx = 0;
  let charIdx = 0;
  let erasing = false;

  function typeRole() {
    if (!writingRole) return;
    const text = roles[roleIdx];

    if (!erasing) {
      charIdx++;
      writingRole.textContent = text.slice(0, charIdx);

      if (charIdx === text.length) {
        erasing = true;
        setTimeout(typeRole, 1400);
        return;
      }
      setTimeout(typeRole, 75);
    } else {
      charIdx--;
      writingRole.textContent = text.slice(0, charIdx);

      if (charIdx === 0) {
        erasing = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeRole, 280);
        return;
      }
      setTimeout(typeRole, 40);
    }
  }

  typeRole();
})();

(function () {
  function initPortfolio() {
    const burger = document.getElementById("navBurger");
    const linksBox = document.getElementById("navLinks");

    function setDrawer(open) {
      if (!burger || !linksBox) return;
      const isOpen = Boolean(open);
      burger.classList.toggle("open", isOpen);
      linksBox.classList.toggle("open", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    }

    if (burger && linksBox) {
      // Single-click / tap toggle
      burger.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        const currentlyOpen = linksBox.classList.contains("open");
        setDrawer(!currentlyOpen);
      });

      // Keep clicks inside the drawer from closing it
      linksBox.addEventListener("click", function (event) {
        event.stopPropagation();
      });

      // Close drawer when clicking outside
      document.addEventListener("click", function (event) {
        if (!linksBox.classList.contains("open")) return;
        if (!linksBox.contains(event.target) && !burger.contains(event.target)) {
          setDrawer(false);
        }
      });

      // Close drawer on Escape key
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && linksBox.classList.contains("open")) {
          setDrawer(false);
          burger.focus();
        }
      });

      // Close drawer when a nav link or CTA inside it is clicked
      const drawerLinks = linksBox.querySelectorAll("a");
      drawerLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          setDrawer(false);
        });
      });
    }

    // Highlight active page link
    const navItems = document.querySelectorAll(".nav-item");
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    navItems.forEach(function (item) {
      const href = item.getAttribute("href");
      if (href) {
        item.classList.toggle("active", href === currentPath);
      }
    });

    // Typing & erasing animation
    const roles = [
      "Nepal's Fastest Typer",
      "Web Developer",
      "App Developer",
      "Graphic Designer"
    ];

    const writingRole = document.getElementById("writingRole");
    if (writingRole) {
      let roleIdx = 0;
      let charIdx = 0;
      let erasing = false;

      function typeRole() {
        const currentText = roles[roleIdx];

        if (!erasing) {
          charIdx++;
          writingRole.textContent = currentText.slice(0, charIdx);

          if (charIdx === currentText.length) {
            erasing = true;
            window.setTimeout(typeRole, 1400);
            return;
          }
          window.setTimeout(typeRole, 75);
        } else {
          charIdx--;
          writingRole.textContent = currentText.slice(0, charIdx);

          if (charIdx === 0) {
            erasing = false;
            roleIdx = (roleIdx + 1) % roles.length;
            window.setTimeout(typeRole, 280);
            return;
          }
          window.setTimeout(typeRole, 40);
        }
      }

      typeRole();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPortfolio, { once: true });
  } else {
    initPortfolio();
  }
})();

// Formspree Contact Form Handler (On-Page Feedback Only)
    const contactForm = document.getElementById("contactForm");
    const contactSubmitBtn = document.getElementById("contactSubmitBtn");
    const contactSuccessBox = document.getElementById("contactSuccessBox");
    const contactErrorBox = document.getElementById("contactErrorBox");
    const contactErrorText = document.getElementById("contactErrorText");

    if (contactForm) {
      contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (contactSuccessBox) contactSuccessBox.hidden = true;
        if (contactErrorBox) contactErrorBox.hidden = true;

        const nameInput = document.getElementById("contactName");
        const emailInput = document.getElementById("contactEmail");
        const messageInput = document.getElementById("contactMessage");

        const nameVal = nameInput ? nameInput.value.trim() : "";
        const emailVal = emailInput ? emailInput.value.trim() : "";
        const messageVal = messageInput ? messageInput.value.trim() : "";
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

        if (!nameVal || !emailValid || !messageVal) {
          if (contactErrorText) {
            contactErrorText.textContent =
              "Please enter your name, a valid email address, and your message.";
          }
          if (contactErrorBox) contactErrorBox.hidden = false;
          return;
        }

        if (contactSubmitBtn) {
          contactSubmitBtn.disabled = true;
          contactSubmitBtn.textContent = "Sending...";
        }

        try {
          const formData = new FormData(contactForm);
          const response = await fetch("https://formspree.io/f/mnpdydpo", {
            method: "POST",
            body: formData,
            headers: {
              Accept: "application/json"
            }
          });

          if (response.ok) {
            contactForm.reset();
            if (contactSuccessBox) {
              contactSuccessBox.hidden = false;
            }
          } else {
            if (contactErrorText) {
              contactErrorText.textContent =
                "Could not send your message right now. Please try again on this page.";
            }
            if (contactErrorBox) {
              contactErrorBox.hidden = false;
            }
          }
        } catch (err) {
          if (contactErrorText) {
            contactErrorText.textContent =
              "Network issue while sending. Please check your connection and try again.";
          }
          if (contactErrorBox) {
            contactErrorBox.hidden = false;
          }
        } finally {
          if (contactSubmitBtn) {
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.textContent = "Send Message";
          }
        }
      });
    }