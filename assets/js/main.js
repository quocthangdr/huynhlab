/**
 * SMART-Nano Lab — Shared UI & Page Renderers
 */
(function () {
  "use strict";

  const DATA = window.SITE_DATA || {};

  // 1. Mobile Navigation Toggle
  function initNavbar() {
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    toggle.addEventListener("click", function () {
      const isOpen = links.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Lightbox Modal for Infographic / Cover Images
  function initLightbox() {
    const modal = document.getElementById("lightbox");
    const modalImg = document.getElementById("lightbox-img");
    const closeBtn = document.getElementById("lightbox-close");
    if (!modal || !modalImg) return;

    document.querySelectorAll("[data-lightbox]").forEach(function (el) {
      el.addEventListener("click", function () {
        modalImg.src = el.getAttribute("src") || el.getAttribute("data-lightbox");
        modalImg.alt = el.getAttribute("alt") || "Preview";
        modal.classList.add("open");
      });
    });

    function close() {
      modal.classList.remove("open");
    }

    if (closeBtn) closeBtn.addEventListener("click", close);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("open")) close();
    });
  }

  // 3. Homepage News Renderer
  function renderNews() {
    const tbody = document.getElementById("news-tbody");
    if (!tbody || !DATA.news) return;

    tbody.innerHTML = DATA.news
      .map(function (item) {
        return "<tr><th>" + item.date + "</th><td>" + item.html + "</td></tr>";
      })
      .join("");
  }

  // 4. Homepage Cover Carousel Renderer
  function renderCarousel() {
    const track = document.getElementById("carousel-track");
    const dotsWrap = document.getElementById("carousel-dots");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    if (!track || !DATA.carouselSlides) return;

    const slides = DATA.carouselSlides;
    let index = 0;

    track.innerHTML = slides
      .map(function (s) {
        const link = s.url
          ? '<a href="' + s.url + '" target="_blank" rel="noopener">DOI &rarr;</a>'
          : "";
        return (
          '<div class="carousel-slide">' +
          '<img src="' + s.img + '" alt="' + s.caption.replace(/"/g, "&quot;") + '" data-lightbox="' + s.img + '">' +
          '<div class="carousel-caption"><span>' + s.caption + "</span>" + link + "</div>" +
          "</div>"
        );
      })
      .join("");

    if (dotsWrap) {
      dotsWrap.innerHTML = slides
        .map(function (_, i) {
          return '<button class="carousel-dot' + (i === 0 ? " active" : "") + '" aria-label="Slide ' + (i + 1) + '"></button>';
        })
        .join("");
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(-" + index * 100 + "%)";
      if (dotsWrap) {
        dotsWrap.querySelectorAll(".carousel-dot").forEach(function (d, idx) {
          d.classList.toggle("active", idx === index);
        });
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(index - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(index + 1); });
    if (dotsWrap) {
      dotsWrap.querySelectorAll(".carousel-dot").forEach(function (dot, idx) {
        dot.addEventListener("click", function () { goTo(idx); });
      });
    }

    let timer = setInterval(function () { goTo(index + 1); }, 4500);
    track.parentElement.addEventListener("mouseenter", function () { clearInterval(timer); });
    track.parentElement.addEventListener("mouseleave", function () {
      timer = setInterval(function () { goTo(index + 1); }, 4500);
    });
  }

  // 5. Social Icons Renderer (renders only non-empty URLs from site-data.js)
  function renderSocialIcons() {
    const container = document.getElementById("social-icons");
    if (!container || !DATA.socialLinks) return;

    const icons = {
      email: {
        title: "Email",
        svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>'
      },
      cv: {
        title: "Curriculum Vitae",
        svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>'
      },
      scholar: {
        title: "Google Scholar",
        svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm0 14.2L4.24 13 4 15.8c0 2.43 3.58 4.4 8 4.4s8-1.97 8-4.4L19.76 13 12 17.2z"/></svg>'
      },
      orcid: {
        title: "ORCID",
        svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-3.6 5.2a.95.95 0 1 1 0 1.9.95.95 0 0 1 0-1.9zM7.6 10h1.6v7.2H7.6V10zm3.4 0h3.1c2.7 0 4.3 1.5 4.3 3.6s-1.6 3.6-4.3 3.6H11V10zm1.6 1.4v4.4H14c1.8 0 2.7-.9 2.7-2.2s-.9-2.2-2.7-2.2h-1.4z"/></svg>'
      },
      researchgate: {
        title: "ResearchGate",
        svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 3h-15A1.5 1.5 0 0 0 3 4.5v15A1.5 1.5 0 0 0 4.5 21h15a1.5 1.5 0 0 0 1.5-1.5v-15A1.5 1.5 0 0 0 19.5 3zm-8.6 14.2-2.4-3.7H7.3v3.7H5.7V7.4h3.5c2 0 3.2 1 3.2 2.8 0 1.4-.8 2.4-2.1 2.8l2.6 4.2h-2zm4.8-5.9c-.6 0-1 .4-1 1v1.2h2.1v1.1h-2.1v2.6h-1.3V12c0-1.3.9-2.1 2.2-2.1.7 0 1.2.2 1.6.5l-.6 1c-.3-.1-.6-.1-.9-.1z"/></svg>'
      },
      github: {
        title: "GitHub",
        svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.38 7.86 10.9.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.4-5.26 5.69.41.36.78 1.07.78 2.15v3.19c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/></svg>'
      },
      linkedin: {
        title: "LinkedIn",
        svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>'
      }
    };

    const html = Object.keys(icons)
      .filter(function (key) {
        return Boolean(DATA.socialLinks[key]);
      })
      .map(function (key) {
        const href = DATA.socialLinks[key];
        const target = href.startsWith("mailto:") ? "" : ' target="_blank" rel="noopener"';
        return (
          '<a class="social-icon-link" href="' + href + '"' + target + ' title="' + icons[key].title + '" aria-label="' + icons[key].title + '">' +
          icons[key].svg +
          "</a>"
        );
      })
      .join("");

    container.innerHTML = html;
  }

  // 6. Publications Page Renderer (Papers, Patents, Presentations + Interactive Filter & Toggles)
  function formatAuthors(authors) {
    return authors
      .map(function (name) {
        if (name.indexOf("Thang Quoc Huynh") !== -1) {
          return '<span class="me">' + name + "</span>";
        }
        return name;
      })
      .join(", ");
  }

  function buildBibtex(pub, idx) {
    const key = "huynh" + (pub.year.match(/\d{4}/) ? pub.year : "2026") + "_" + (idx + 1);
    return (
      "@article{" + key + ",\n" +
      "  title   = {" + pub.title + "},\n" +
      "  author  = {" + pub.authors.join(" and ") + "},\n" +
      "  journal = {" + pub.journal + "},\n" +
      "  year    = {" + (pub.year.match(/\d{4}/) ? pub.year : "2026") + "}" +
      (pub.doi ? ",\n  doi     = {" + pub.doi.replace("https://doi.org/", "") + "}" : "") +
      "\n}"
    );
  }

  function renderPublications() {
    const root = document.getElementById("publications-root");
    if (!root || !DATA.publications) return;

    const tabs = document.querySelectorAll(".pub-tab");
    let currentFilter = "all";

    function draw() {
      let html = "";

      // Section 1: Journal Articles / Manuscripts
      const showPapers = currentFilter === "all" || currentFilter === "published" || currentFilter === "under-review" || currentFilter === "in-prep";
      if (showPapers) {
        const filtered = DATA.publications.filter(function (p) {
          return currentFilter === "all" || p.category === currentFilter;
        });

        const yearOrder = ["2027", "2026", "2025", "2024", "2021", "Under Review", "In Preparation"];
        yearOrder.forEach(function (yr) {
          const items = filtered.filter(function (p) { return p.year === yr; });
          if (!items.length) return;

          html += '<h2 class="pub-year-heading">' + yr + "</h2>";
          html += '<ol class="bibliography">';
          items.forEach(function (pub, idx) {
            const isMuted = pub.category !== "published";
            const absId = "abs-" + pub.badge;
            const bibId = "bib-" + pub.badge;
            const bibTex = buildBibtex(pub, idx);

            html += '<li class="bib-item">';
            html += '<div class="bib-abbr"><span class="bib-badge' + (isMuted ? " is-muted" : "") + '">' + pub.badge + "</span></div>";
            html += '<div class="bib-body">';
            html += '<div class="bib-title">' + pub.title + "</div>";
            html += '<div class="bib-authors">' + formatAuthors(pub.authors) + "</div>";
            html += '<div class="bib-periodical"><em>' + pub.journal + "</em>" + (pub.venueDetail ? " " + pub.venueDetail : "");
            if (pub.note && pub.category === "published") {
              html += '<span class="bib-note">&middot; ' + pub.note + "</span>";
            }
            html += "</div>";
            html += '<div class="bib-links">';
            if (pub.abstract) {
              html += '<button class="bib-btn" type="button" data-toggle="' + absId + '">Abs</button>';
            }
            if (pub.doi) {
              html += '<a class="bib-btn" href="' + pub.doi + '" target="_blank" rel="noopener">DOI / HTML</a>';
            }
            html += '<button class="bib-btn" type="button" data-toggle="' + bibId + '">BibTeX</button>';
            html += "</div>";
            if (pub.abstract) {
              html += '<div class="bib-hidden" id="' + absId + '">' + pub.abstract + "</div>";
            }
            html += '<div class="bib-hidden" id="' + bibId + '"><pre>' + bibTex + "</pre></div>";
            html += "</div></li>";
          });
          html += "</ol>";
        });
      }

      // Section 2: Book Chapters
      if ((currentFilter === "all" || currentFilter === "books") && (DATA.bookChapters || []).length) {
        html += '<h2 class="pub-year-heading" id="book-chapters">Book Chapters</h2>';
        html += '<ol class="bibliography">';
        DATA.bookChapters.forEach(function (bk) {
          html += '<li class="bib-item">';
          html += '<div class="bib-abbr"><span class="bib-badge">' + bk.badge + "</span></div>";
          html += '<div class="bib-body">';
          html += '<div class="bib-title">' + bk.title + "</div>";
          html += '<div class="bib-authors">' + formatAuthors(bk.authors) + "</div>";
          html += '<div class="bib-periodical">' + bk.status + "</div>";
          html += "</div></li>";
        });
        html += "</ol>";
      }

      // Section 3: Patents
      if (currentFilter === "all" || currentFilter === "patents") {
        html += '<h2 class="pub-year-heading" id="patents">Patents</h2>';
        html += '<ol class="bibliography">';
        (DATA.patents || []).forEach(function (pt) {
          html += '<li class="bib-item">';
          html += '<div class="bib-abbr"><span class="bib-badge">' + pt.badge + "</span></div>";
          html += '<div class="bib-body">';
          html += '<div class="bib-title">' + pt.title + "</div>";
          html += '<div class="bib-periodical">' + pt.status + "</div>";
          if (pt.doi) {
            html += '<div class="bib-links"><a class="bib-btn" href="https://doi.org/' + pt.doi + '" target="_blank" rel="noopener">DOI</a></div>';
          }
          html += "</div></li>";
        });
        html += "</ol>";
      }

      // Section 3: Presentations & Invited Seminars
      if (currentFilter === "all" || currentFilter === "presentations") {
        html += '<h2 class="pub-year-heading" id="presentations">Presentations</h2>';
        html += '<ol class="bibliography">';
        (DATA.presentations || []).forEach(function (pr) {
          html += '<li class="bib-item">';
          html += '<div class="bib-abbr"><span class="bib-badge">' + pr.badge + "</span></div>";
          html += '<div class="bib-body">';
          html += '<div class="bib-title">' + pr.title + "</div>";
          html += '<div class="bib-periodical">' + pr.venue + ' &middot; <span class="bib-note">' + pr.type + " (" + pr.year + ")</span></div>";
          html += "</div></li>";
        });
        html += "</ol>";
      }

      root.innerHTML = html;

      // Bind Abs / BibTeX toggles
      root.querySelectorAll("[data-toggle]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const target = document.getElementById(btn.getAttribute("data-toggle"));
          if (target) target.classList.toggle("open");
        });
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");
        currentFilter = tab.getAttribute("data-filter");
        draw();
      });
    });

    draw();
  }

  // 7. Resources / Study Material Renderer
  function renderResources() {
    const root = document.getElementById("resources-root");
    if (!root || !DATA.resources) return;

    root.innerHTML = DATA.resources
      .map(function (group) {
        const cards = group.items
          .map(function (item) {
            let host = "";
            try {
              host = new URL(item.url).hostname.replace(/^www\./, "");
            } catch (_) {
              host = "external link";
            }
            return (
              '<a class="resource-card" href="' + item.url + '" target="_blank" rel="noopener">' +
              '<div><div class="resource-card-title">' + item.title + ' &nearr;</div>' +
              '<div class="resource-card-desc">' + item.desc + "</div></div>" +
              '<div class="resource-card-domain">' + host + "</div>" +
              "</a>"
            );
          })
          .join("");
        return '<h2 class="resource-group-title">' + group.group + '</h2><div class="resource-grid">' + cards + "</div>";
      })
      .join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNavbar();
    renderNews();
    renderCarousel();
    renderSocialIcons();
    renderPublications();
    renderResources();
    initLightbox();
  });
})();
