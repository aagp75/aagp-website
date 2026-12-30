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

Supports:
    Local Live Server
    GitHub Pages project sites
    Nested HTML pages
--------------------------------------------------
*/

// Determine the website base from the location
// of this JavaScript file.

const componentScriptURL = new URL(
    document.currentScript.src
);

const siteBase = new URL("../", componentScriptURL);

document.addEventListener("DOMContentLoaded", async function () {

    console.log("AAGP Site Base:", siteBase.href);


    /*
    ----------------------------------------------
    Correct Shared Component URLs
    ----------------------------------------------
    */

    function correctComponentU*Ls(container) {

        const ele*ents = container.querySelectorAll(*            "a[href], img[src]"
  *     );

        elements.forEach(*unction (element) {

            const attribute = element.tagName === "A"
                ? "href"
                : "src";

            const originalPath = element.getAttribute(attribute);

            if (!originalPath) {
                return;
            }

            // Leave external URLs, anchors and special
            // protocols unchanged.

            if (
                originalPath.startsWith("#") ||
                originalPath.startsWith("//") ||
                /^[a-z][a-z0-9+.-]*:/i.test(originalPath)
            ) {
                return;
            }

            // Treat internal component paths as relative
            // to the website's base directory.

            const relativePath = originalPath.replace(/^\/+/, "");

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


    /*
    ----------------------------------------------
    Load Shared HTML Component
    ----------------------------------------------
    */

    async function loadComponen*(elementId, filePath) {

        c*nst placeholder = document.getElem*ntById(elementId);

        if (!p*aceholder) {
            return fa*se;
        }

        try {

    *       const componentURL = new UR*(
                filePath,
      *         siteBase
            );

*           const response = await *etch(componentURL.href);

        *   if (!response.ok) {
           *    throw new Error(
             *      `Failed to load ${componentU*L.href}: ${response.status}`
     *          );
            }

      *     const html = await response.t*xt();

            // Parse the HT*L before inserting it.
           *const template = document.createEl*ment("template");

            tem*late.innerHTML = html;

          * // Correct URLs inside the compon*nt.
            correctComponentUR*s(template.content);

            // Insert the corrected HTML.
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

    function initializeMenu() {*
        const nav = document.quer*Selector("nav");
        const btn*= document.querySelector(".btn-menu");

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

    function highlightCurrent*age() {

        const currentURL * new URL(window.location.href);

 *      const navigationLinks = docu*ent.querySelectorAll(
            *nav a[href]"
        );

        /* Normalize directory URLs and inde*.html URLs.
        function norma*izePath(path) {

            let n*rmalized = path.replace(
         *      /\/index\.html$/i,
         *      "/"
            );

        *   if (!normalized.endsWith("/") &*
                !/\.[^/]+$/.test(*ormalized)) {

                nor*alized += "/";

            }

   *        return normalized;
       *}

        const currentPath = nor*alizePath(
            currentURL.*athname
        );

        const *esourcesPath = normalizePath(
    *       new URL("resources/", siteB*se).pathname
        );

        n*vigationLinks.forEach(function (li*k) {

            const linkURL = *ew URL(link.href);

            co*st linkPath = normalizePath(
     *          linkURL.pathname
       *    );

            // Remove any *reviously assigned state.
        *   link.removeAttribute("id");
   *        link.removeAttribute("aria*current");

            // Exact p*ge match.
            if (
       *        linkURL.origin === current*RL.origin &&
                linkPath === currentPath
            ) {

                link.id = "current-page";

                link.setAttribute(
                    "aria-current",
                    "page"
                );

            }

            // Highlight Resources on nested pages.
            else if (
                currentPath.startsWith(resourcesPath) &&
                linkPath === resourcesPath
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
        "html/header-nav.html"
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
      * "footer",
        "html/footer.ht*l"
    );

});
