"use strict";

// AAGP Shared Website Components

// Determine the website base URL from this script's location.
const scriptURL = new URL(document.currentScript.src);
const siteBase = new URL("../", scriptURL);

document.addEventListener("DOMContentLoaded", async function () {

    console.log("AAGP Site Base:", siteBase.href);


    // --------------------------------------------------
    // Correct URLs in shared HTML components
    // --------------------------------------------------

    function correctComponentURLs(container) {

        const elements = container.querySelectorAll(
            "a[href], img[src]"
        );

        elements.forEach(function (element) {

            const attribute = element.tagName === "A"
                ? "href"
                : "src";

            const originalPath = element.getAttribute(attribute);

            if (!originalPath) {
                return;
            }

            // Only modify site-root-relative paths.
            // Leave external links and other paths unchanged.

            if (!originalPath.startsWith("/")) {
                return;
            }

            if (originalPath.startsWith("//")) {
                return;
            }

            const relativePath = originalPath.substring(1);

            const correctedURL = new URL(
                relativePath,
                siteBase
            );

            element.setAttribute(
                attribute,
                correctedURL.href
            );

        });

    }


    // --------------------------------------------------
    // Load a shared HTML component
    // --------------------------------------------------

    async function loadComponent(elementId, filePath) {

        const placeholder = document.getElementById(elementId);

        if (!placeholder) {
            return false;
        }

        try {

            const componentURL = new URL(
                filePath,
                siteBase
            );

            const response = await fetch(componentURL.href);

            if (!response.ok) {
                throw new Error(
                    "HTTP error: " + response.status
                );
            }

			const html = await response.text();

			const template = document.createElement("template");

			template.innerHTML = html;

			// Correct URLs before inserting the HTML.
			correctComponentURLs(template.content);

			// Explicitly correct the AAGP logo URL.
			const logo = template.content.querySelector("#top_logo");

			if (logo) {
				logo.setAttribute(
					"src",
					new URL("images/header/top_logo.png", siteBase).href
				);
			}

			// Insert the corrected component.
			placeholder.replaceWith(
				template.content.cloneNode(true)
			);

            console.log(
                "Loaded component:",
                componentURL.href
            );

            return true;

        } catch (error) {

            console.error(
                "Unable to load component:",
                filePath,
                error
            );

            return false;

        }

    }


    // --------------------------------------------------
    // Initialize mobile navigation
    // --------------------------------------------------

    function initializeMenu() {

        const nav = document.querySelector("nav");
        const btn = document.querySelector(".btn-menu");

        if (!nav || !btn) {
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


    // --------------------------------------------------
    // Normalize page paths for comparison
    // --------------------------------------------------

    function normalizePath(path) {

        let result = path;

        if (result.endsWith("/index.html")) {
            result = result.substring(
                0,
                result.length - "index.html".length
            );
        }

        if (
            !result.endsWith("/") &&
            !result.split("/").pop().includes(".")
        ) {
            result += "/";
        }

        return result;

    }


    // --------------------------------------------------
    // Highlight current navigation page
    // --------------------------------------------------

    function highlightCurrentPage() {

        const currentPath = normalizePath(
            window.location.pathname
        );

        const resourcesPath = normalizePath(
            new URL("resources/", siteBase).pathname
        );

        const navigationLinks = document.querySelectorAll(
            "nav a[href]"
        );

        navigationLinks.forEach(function (link) {

            const linkPath = normalizePath(
                new URL(link.href).pathname
            );

            link.removeAttribute("id");
            link.removeAttribute("aria-current");

            if (linkPath === currentPath) {

                link.id = "current-page";
                link.setAttribute("aria-current", "page");

            } else if (
                currentPath.startsWith(resourcesPath) &&
                linkPath === resourcesPath
            ) {

                link.id = "current-page";

            }

        });

    }


    // --------------------------------------------------
    // Highlight current Resources submenu item
    // --------------------------------------------------

    function highlightResourcesSubmenu() {

        const currentPath = normalizePath(
            window.location.pathname
        );

        const submenuLinks = document.querySelectorAll(
            ".submenu a[href]"
        );

        submenuLinks.forEach(function (link) {

            const linkPath = normalizePath(
                new URL(link.href).pathname
            );

            link.removeAttribute("aria-current");

            if (linkPath === currentPath) {

                link.setAttribute("aria-current", "page");

            }

        });

    }


    // --------------------------------------------------
    // Load header and navigation
    // --------------------------------------------------

    const headerLoaded = await loadComponent(
        "header",
        "html/header-nav.html"
    );

    if (headerLoaded) {

        initializeMenu();
        highlightCurrentPage();

    }


    // --------------------------------------------------
    // Load Resources submenu when present
    // --------------------------------------------------

    const submenuLoaded = await loadComponent(
        "resources-menu",
        "html/submenu-resources.html"
    );

    if (submenuLoaded) {

        highlightResourcesSubmenu();

    }


    // --------------------------------------------------
    // Load footer
    // --------------------------------------------------

    await loadComponent(
        "footer",
        "html/footer.html"
    );

});
