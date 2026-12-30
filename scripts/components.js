"use strict";

/*
--------------------------------------------------
AAGP Shared Website Components
--------------------------------------------------

Loads:
    html/header-nav.html
    html/footer.html

Initializes:
    Mobile navigation
    Current-page highlighting

Designed for a static website using client-side
JavaScript and shared HTML components.
--------------------------------------------------
*/

document.addEventListener("DOMContentLoaded", async function () {

    /*
    ----------------------------------------------
    Load Shared HTML Component
    ----------------------------------------------
    */

    async function loadComponent(elementId, filePath) {

        const placeholder = document.getElementById(elementId);

        if (!placeholder) {
            return false;
        }

        try {

            const response = await fetch(filePath);

            if (!response.ok) {
                throw new Error(
                    `Failed to load ${filePath}: ${response.status}`
                );
            }

            const html = await response.text();

            placeholder.outerHTML = html;

            return true;

        } catch (error) {

            console.error(
                `Error loading component ${filePath}:`,
                error
            );

            return false;
        }
    }


    /*
    ----------------------------------------------
    Initialize Mobile Navigation
    ----------------------------------------------
    */

    function initializeMenu() {

        const nav = document.querySelector("nav");
        const btn = document.querySelector(".btn-menu");

        if (!nav || !btn) {
            console.warn("Navigation elements not found.");
            return;
        }

        btn.setAttribute("aria-expanded", "false");

        btn.addEventListener("click", function () {

            const isOpen = nav.classList.toggle("show");

            btn.textContent = isOpen ? "✕" : "☰";

            btn.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });
    }


    /*
    ----------------------------------------------
    Highlight Current Navigation Page
    ----------------------------------------------
    */

    function highlightCurrentPage() {

        const currentPath = window.location.pathname;

        const navigationLinks =
            document.querySelectorAll("nav a");

        navigationLinks.forEach(function (link) {

            const linkPath = new URL(
                link.href,
                window.location.origin
            ).pathname;

            // Highlight exact page matches.
            if (linkPath === currentPath) {

                link.id = "current-page";

            }

            // Highlight Resources for nested pages.
            else if (
                currentPath.startsWith("/resources/") &&
                linkPath === "/resources/"
            ) {

                link.id = "current-page";

            }

        });
    }


    /*
    ----------------------------------------------
    Load Header and Navigation
    ----------------------------------------------
    */

    const headerLoaded = await loadComponent(
        "header",
        "/html/header-nav.html"
    );

    if (headerLoaded) {

        initializeMenu();

        highlightCurrentPage();

    }


    /*
    ----------------------------------------------
    Load Footer
    ----------------------------------------------
    */

    await loadComponent(
        "footer",
        "/html/footer.html"
    );

});