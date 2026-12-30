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
    Determine Website Base Path
    ----------------------------------------------
    */

    const scriptElement = document.querySelector(
        'script[src*="components.js"]'
    );

    const scriptURL = new URL(scriptElement.src);

    const siteBase = new URL("../", scriptURL);

    console.log("AAGP Site Base:", siteBase.href);
	
    /*
    ----------------------------------------------
    Correct Shared Component URLs
    ----------------------------------------------
    */

    function correctComponentURLs(container) {

        const elements = container.querySelectorAll(
            'a[href^="/"], img[src^="/"]'
        );

        elements.forEach(function (element) {

            const attribute = element.tagName === "A"
                ? "href"
                : "src";

            const originalPath = element.getAttribute(attribute);

            if (!originalPath) {
                return;
            }

            const correctedURL = new URL(
                originalPath.substring(1),
                siteBase
            );

            element.setAttribute(
                attribute,
                correctedURL.href
            );

        });
    }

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
		new URL("html/header-nav.html", siteBase).href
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
		new URL("html/footer.html", siteBase).href
	);

});
