/**
 * Cotality JavaScript
 * 
 * Table of Contents:
 * 1. Lenis Smooth Scrolling
 * 2. Body Scroll Lock
 * 3. Article Header - Conditional Image
 * 4. Hide Article Topics
 * 5. External Background Image Handling
 * 6. Handle "View All" Button Click (temporary)
 * 7. Related Insights and Product Resources
 * 8. Map Responsive Handling
 * 9. Floating Labels on Forms
 * 10. Accordion Functionality (temporary)
 * 11. Random Card Color
 * 12. Success Message - Multiple Forms
 * 13. Search Functionality
 * 14. Superscripts in Heading
 * 15. Hubspot Submission URL
 * 16. Swiper Slider functionality
 * 17. AU/NZ form handling
 * 18. CMS Driven Accordion w/ Images
 * 19. CMS Driven Locations Map Tabs Functionality
 * 20. Multiple Lightbox Modals in same page
 * 21. Standard List Accordion
 * 22. Interactive Cards
 * 23. Mega Menu Version 2.0
 * 24. Region Data Layer Push
 * 25. Use Case tab component
 */


/**
 * Body scroll lock
 * @description Lock the body scroll when the mega menu is open.
 */
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.mobile-nav--hamburger');
  const menuWrapper = document.querySelector('.header-navbar--menu');
  const body = document.body;

  if (!hamburger || !menuWrapper) return;

  let isMenuOpen = false;

  function applyScrollLock(state) {
    isMenuOpen = state;
    body.classList.toggle('menu-open', state);
  }

  // Click hamburger to toggle menu state
  hamburger.addEventListener('click', () => {
    const willOpen = !isMenuOpen;

    applyScrollLock(willOpen);
  });

  // Observe menu for external changes (Webflow animations etc.)
  const observer = new MutationObserver(() => {
    const isVisible = isMenuVisible();
    if (!isVisible && isMenuOpen) {
      applyScrollLock(false);
    }
  });

  observer.observe(menuWrapper, { attributes: true, childList: false, subtree: false });

  // On resize > 991, always clean up scroll lock
  window.addEventListener('resize', () => {
    if (window.innerWidth > 991) {
      applyScrollLock(false);
      menuWrapper.scrollTop = 0;
    }
  });

  // Utility: is the menu open?
  function isMenuVisible() {
    return (
      window.innerWidth <= 991 &&
      menuWrapper.offsetHeight > 0 &&
      window.getComputedStyle(menuWrapper).display !== 'none'
    );
  }
});



/**
 * Article Header - Conditional Image
 * @description Update article header with CSS class based on whether an image exists or not and adjust the layout accordingly.
 */
document.addEventListener('DOMContentLoaded', () => {

    // Get proper div elements
    const rightDiv = document.querySelector('.article-header-right-cms');
    const leftDiv = document.querySelector('.article-header-left');
  
    // Do both divs exist?
    if (rightDiv && leftDiv) {
        // If right div has w-condition-invisible, no image exists,
        // add container-regular class to left div to stretch content
        if (rightDiv.classList.contains('w-condition-invisible')) {
            leftDiv.classList.add('container-regular');
        }
    }

});

/**
 * Hide Article Topics
 * @description Hide all but first article topic in the list
 * @todo Update the class name in the CMS to match the one used here
 */
document.addEventListener('DOMContentLoaded', function () {
    
    // Delay execution to ensure all elements are loaded
    setTimeout(function () {
        const articleCards = document.querySelectorAll('.article-card-titles');

        articleCards.forEach(function (card) {

            // Need to update the class selection below once the class name is updated in the CMS
            const links = card.querySelectorAll('.text-deco-none');
            for (let i = 1; i < links.length; i++) {
                links[i].style.display = 'none'; // Hide all but the first
            }
        });

    }, 2000);
    
});

/**
 * External Background Image Handling
 * @description allow for an external background to be used with a custom data-bg attribute
 */
document.addEventListener("DOMContentLoaded", function () {
    // Get background div selectors
    const bgDivs = document.querySelectorAll(".background-div");

    // Check if any background divs exist
    if (bgDivs.length > 0) {
        bgDivs.forEach(function (div) {
        const bg = div.getAttribute("data-bg");
        if (bg) {
            div.style.backgroundImage = `url("${bg}")`;
            div.style.backgroundSize = "cover";
            div.style.backgroundPosition = "center center";
            div.style.backgroundRepeat = "no-repeat";
        }
        });
    }
});

/**
 * Handle "View All" Button Click
 * @description When the "View All" button is clicked, change the dropdown value and scroll to the "view-all" section.
 * @note This is a workaround for no article topic pages. Can be removed once the CMS is updated.
 * @todo Remove this code once the CMS is updated to handle article topics correctly.
 */
document.addEventListener("DOMContentLoaded", function () {
    document.body.addEventListener("click", function (event) {
        if (event.target.classList.contains("view-all-btn")) {
        const category = event.target.getAttribute("data-category"); // Get category from button

        // ✅ Get the dropdown element
        const dropdown = document.querySelector("select[fs-cmsfilter-field='categories']");
        if (dropdown) {
            dropdown.value = category; // Change the selected value
            dropdown.classList.add("fs-cmsfilter_active"); // Add active class

            // 🔥 Simulate real user interaction (Trigger both change & input events)
            dropdown.dispatchEvent(new Event("change", { bubbles: true }));
            dropdown.dispatchEvent(new Event("input", { bubbles: true }));
        }

        // ✅ Scroll smoothly to the "view-all" section
        const section = document.getElementById("view-all");
        if (section) {
            setTimeout(() => {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 300);
        }
        }
    });
});

/**
 * Related Insights and Related Resources
 * @description Hide related insights and related resources sections if they are empty.
 * @todo Update this function and CMS classes to utilize a more scalable solution
 */
document.addEventListener("DOMContentLoaded", function () {

    // pr = product resources
    // ri = related insights

    // Parse pr-count and ri-count

    // Calculate number of related resources
    const prCount = document.querySelectorAll('.pr-section .article-items:not(.hidden)').length;

    // Calculate number of related insights
    const riCount = document.querySelectorAll('.ri-section .article-items').length;

    // Hide .pr-btn-hide if prCount <= 3
    if (prCount <= 4) {
        const prBtnHide = document.querySelectorAll(".pr-btn-hide");
        if (prBtnHide){
            prBtnHide.forEach(btn => {
                btn.style.display = "none"
            })
        } 
    }

    // Hide .pr-section if prCount === 0
    if (prCount === 0) {
        const prSection = document.querySelector(".pr-section");
        if (prSection) prSection.style.display = "none";
    }

    // Hide .ri-btn-hide if riCount <= 3
    if (riCount <= 3) {
        const riBtnHide = document.querySelectorAll(".ri-btn-hide");
        if (riBtnHide){
            riBtnHide.forEach(btn => {
                btn.style.display = "none";
            })
        }
    }

    // Hide .ri-btn-sm-hide if riCount <= 2
    if (riCount <= 2) {
        const riBtnSmHide = document.querySelectorAll(".ri-btn-sm-hide");
        if (riBtnSmHide){
            riBtnSmHide.forEach(btn => {
                btn.style.display = "none";
            })
        }
    }

    // Hide .ri-section if riCount === 0
    if (riCount === 0) {
        const riSection = document.querySelector(".ri-section");
        if (riSection) riSection.style.display = "none";
    }

    // Hide .hide-both-sections if both prCount and riCount are 0
    if (prCount === 0 && riCount === 0) {
        const bothSection = document.querySelector(".hide-both-sections");
        if (bothSection) bothSection.style.display = "none";
    }

    // Check q-count with attribute [fs-countitems-element="value-3"]
    const qCount = document.querySelector('.q-count[fs-countitems-element="value-3"]');
    if (qCount && qCount.textContent.trim() === "1") {
        const qBtnHide = document.querySelector(".q-btn-hide");
        if (qBtnHide) qBtnHide.style.display = "none";
    }

});
  
/**
 * Map Responsive Handling
 * @description Handle responsive functionality of the Locations page map and tabs
 */
document.addEventListener("DOMContentLoaded", function () {
    let isDropdownOpen = false;

    // Toggle dropdown on current tab click
    document.addEventListener("click", function (e) {
        const target = e.target;

        if (
        target.closest(".map-section .map-tabs-menu--tab__active") &&
        window.innerWidth <= 991
        ) {
        e.preventDefault();
        e.stopPropagation();
        isDropdownOpen = !isDropdownOpen;
        const menu = target.closest(".map-tabs-menu");
        if (menu) {
            menu.classList.toggle("show-dropdown");
        }
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", function (e) {
        if (window.innerWidth <= 991) {
        const target = e.target;
        if (!target.closest(".map-tabs-menu") && isDropdownOpen) {
            isDropdownOpen = false;
            document.querySelectorAll(".map-tabs-menu").forEach((menu) => {
            menu.classList.remove("show-dropdown");
            });
        }
        }
    });

    // Reset dropdown state on window resize
    window.addEventListener("resize", function () {
        isDropdownOpen = false;
        document.querySelectorAll(".map-tabs-menu").forEach((menu) => {
        menu.classList.remove("show-dropdown");
        });
    });
});

/**
 * Hubspot Success Message
 * @description Handle the success message for Hubspot forms, specifically when there are two forms on the page.
 */
document.addEventListener("DOMContentLoaded", function () {
    document.addEventListener("submit", function (event) {
      const form = event.target;
  
      // Match only the target form inside .hubspot-form-wrapper .hbspt-form
      if (form.closest(".hubspot-form-wrapper .hbspt-form")) {
        setTimeout(function () {
          const thankYouMessage = form.querySelector(".submitted-message");
  
          if (thankYouMessage) {
            thankYouMessage.style.display = "block"; // Ensure it's visible
          } else {
            const message = document.createElement("div");
            message.className = "submitted-message hs-main-font-element";
            message.textContent = "Success! You are now subscribed to Cotality's weekly Property Pulse Newsletter.";
            form.parentNode.insertBefore(message, form.nextSibling);
          }
  
          form.style.display = "none"; // Hide the form
        }, 1000); // Allow HubSpot processing time
      }
    });
});

/**
 * Floating Labels on Forms
 * @description Add floating labels to form fields when they are focused or filled.
 */
window.addEventListener("message", function (event) {
    const data = event.data;
  
    if (data && data.type === "hsFormCallback" && data.eventName === "onFormReady") {
      
      function applyLabelEffect(element) {
        const formField = element.closest(".hs-form-field");
        if (!formField) return;
  
        const label = formField.querySelector("label:not(.hs-error-msg):not(.hs-form-booleancheckbox-display)");
        if (!label) return;
  
        if (element.value.trim() !== "") {
          label.style.transition = "all 0.3s ease";
          label.style.opacity = "0.7";
        } else {
          label.style.opacity = "0";
        }
      }
  
      // Attach to all input fields
      document.querySelectorAll("input").forEach(function (input) {
        input.addEventListener("keyup", function () {
          applyLabelEffect(input);
        });
      });
  
      // Attach to all select fields
      document.querySelectorAll("select").forEach(function (select) {
        select.addEventListener("change", function () {
          applyLabelEffect(select);
        });
      });
    }
});

/**
 * Accordion Functionality
 * @description Handle the accordion functionality for the FAQ section.
 * @note Temporary and should see if we can utilize Webflow interactions instead. Might need a simple script to handle the initial state.
 * @todo Update this to use Webflow interactions instead of custom JS.
 */
var accordion = (function () {

    var $accordion = $('.add-ons_js-accordion');
    var $accordion_header = $accordion.find('.add-ons_js-accordion-header');
    var $accordion_item = $('.add-ons_js-accordion-item');

    // default settings 
    var settings = {
        // animation speed
        speed: 100,

        // close all other accordion items if true
        oneOpen: false,
    };

    return {
        // pass configurable object literal
        init: function ($settings) {
            $accordion_header.on('click', function () {
                accordion.toggle($(this));
            });

            $.extend(settings, $settings);

            // ensure only one accordion is active if oneOpen is true
            if (settings.oneOpen && $('.add-ons_js-accordion-item.active').length > 1) {
                $('.add-ons_js-accordion-item.active:not(:first)').removeClass('active');
            }

            // reveal the active accordion bodies
            $('.add-ons_js-accordion-item.active').find('> .add-ons_js-accordion-body').show();
        },
        toggle: function ($this) {

            if (settings.oneOpen && $this[0] != $this.closest('.add-ons_js-accordion').find('> .add-ons_js-accordion-item.active > .add-ons_js-accordion-header')[0]) {
                $this.closest('.add-ons_js-accordion')
                    .find('> .add-ons_js-accordion-item')
                    .removeClass('active')
                    .find('.add-ons_js-accordion-body')
                    .slideUp()
            }

            // show/hide the clicked accordion item
            $this.closest('.add-ons_js-accordion-item').toggleClass('active');
            $this.next().stop().slideToggle(settings.speed);
        }
    }
})();

$(document).ready(function () {
    accordion.init({ speed: 400, oneOpen: true });
});

/**
 * Random Card Color
 * @description Randomly assign a background color to cards that are hovered
 */
document.addEventListener("DOMContentLoaded", function () {
    const colors = ["#FFCD2E", "#FF8E65", "#FF6E80", "#DD37D2"];
    const covers = document.querySelectorAll(".random-cover");

    covers.forEach(function (cover) {
        // If cover is not a full-bleed card component variant
        if(!cover.classList.contains("w-variant-95cead34-cd3f-c208-876a-ab6e2b940a1f")){
          cover.addEventListener("mouseenter", function () {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            cover.style.backgroundColor = randomColor;
        });
        }
        cover.addEventListener("mouseleave", function () {
            cover.style.backgroundColor = ""; // Reset to default
        });
    });
});

/**
 * Search functionality
 * @description Handle the search functionality for the search input field.
 * @todo Look into using Webflow's native search functionality instead of custom JS.
 */
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.querySelector(".c_search_input");
    const searchButtonIcon = document.querySelector(".c_search_button.icon");
    const searchButtonText = document.querySelector(".c_search_button.captiontext");
    const searchClear = document.querySelector(".c_search_clear");
    const searchChips = document.querySelectorAll(".schips");
    const schipBlock = document.querySelector(".schip_block");
    const searchSection = document.querySelector(".search-section");
    const headerTabs = document.querySelector(".header-tabs");
    const headerSearchInput = document.querySelector(".header_sinput");
    const searchResult = document.querySelector(".sresult");
  
    function handleSearchInput() {
      const value = searchInput.value.trim();
      if (value !== "") {
        searchButtonIcon.style.display = "inline-block";
        searchButtonText.style.display = "inline-block";
        searchClear.style.display = "inline-block";
      } else {
        searchButtonIcon.style.display = "none";
        searchButtonText.style.display = "none";
        searchClear.style.display = "none";
      }
    }
  
    // Initial state
    handleSearchInput();
  
    // When chip is clicked
    searchChips.forEach(chip => {
      chip.addEventListener("click", function () {
        const chipText = this.querySelector("div")?.textContent || "";
        searchInput.value = chipText;
        handleSearchInput();
      });
    });
  
    // On input keyup
    searchInput.addEventListener("keyup", handleSearchInput);
  
    // Clear button logic
    searchClear.addEventListener("click", function () {
      searchInput.value = "";
      searchButtonIcon.style.display = "none";
      searchButtonText.style.display = "none";
      searchClear.style.display = "none";
      if (searchResult) searchResult.style.display = "none";
      if (schipBlock) schipBlock.style.display = "block";
      if (searchSection) searchSection.style.display = "none";
      if (headerTabs) headerTabs.style.display = "flex";
    });
  
    // Focus into header input
    if (headerSearchInput) {
      headerSearchInput.addEventListener("focus", function () {
        if (searchSection) searchSection.style.display = "block";
        if (headerTabs) headerTabs.style.display = "none";
      });
    }
  });

/**
 * Global Superscript Support & Replacement for rare symbols
 * @description Uses TreeWalker for efficient text node traversal
 */
document.addEventListener('DOMContentLoaded', function () {
  // --- First Loop Setup: Replace 🅪 with <sup>MC</sup> everywhere ---
  const mcSymbol = '🅪';
  const caretPattern = /\^(\S+)/;

  // Collect text nodes that contain 🅪
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: node => {
      const parent = node.parentNode;
      if (parent && ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(parent.nodeName)) {
        return NodeFilter.FILTER_REJECT;
      }
      return node.nodeValue.includes(mcSymbol) || caretPattern.test(node.nodeValue)
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_SKIP;
    }
  });

  const nodesToUpdate = [];
  while (walker.nextNode()) {
    nodesToUpdate.push(walker.currentNode);
  }

  // Now safely modify those nodes
  nodesToUpdate.forEach(node => {
    if(node.nodeValue.includes(mcSymbol)){
      const frag = document.createDocumentFragment();
      const parts = node.nodeValue.split(mcSymbol);

      parts.forEach((part, index) => {
        frag.appendChild(document.createTextNode(part));
        if (index < parts.length - 1) {
          const sup = document.createElement('sup');
          sup.textContent = 'MC';
          frag.appendChild(sup);
        }
      });

      node.parentNode.replaceChild(frag, node);
    }
    else{
      const frag = document.createDocumentFragment();
      let lastIndex = 0;
      node.nodeValue.replace(caretPattern, (match, captured, offset) => {
        // Append text before the match
        if (offset > lastIndex) {
          frag.appendChild(document.createTextNode(node.nodeValue.slice(lastIndex, offset)));
        }

        // Append the <sup>x</sup>
        const sup = document.createElement('sup');
        sup.textContent = captured;
        frag.appendChild(sup);

        lastIndex = offset + match.length;
        return match; // not used, just needed for .replace
      });

      // Append any remaining text after the last match
      if (lastIndex < node.nodeValue.length) {
        frag.appendChild(document.createTextNode(node.nodeValue.slice(lastIndex)));
      }

      node.parentNode.replaceChild(frag, node);
    }
  });


  // ---  Loop 2 Setup : Superscript ®, ™, © only in headings ---
  const headings = document.querySelectorAll('h1, h2, h3');
  const pattern = /(®|™|©)/g;

  headings.forEach(element => {
    element.childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        let lastIndex = 0;
        const text = node.textContent;
        let match;

        while ((match = pattern.exec(text)) !== null) {
          if (match.index > lastIndex) {
            frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
          }
          const sup = document.createElement('sup');
          sup.textContent = match[0];
          frag.appendChild(sup);
          lastIndex = pattern.lastIndex;
        }

        if (lastIndex < text.length) {
          frag.appendChild(document.createTextNode(text.slice(lastIndex)));
        }

        if (frag.childNodes.length > 0) {
          node.parentNode.replaceChild(frag, node);
        }
      }
    });
  });
});

/**
 * Hubspot Hidden Field Population.
 * @description populate hidden fields (submission_url + UTMs if the parameters don't exist)
 */
(() => {
  const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'];

  const getUTMsFromURL = () => {
    const params = new URLSearchParams(window.location.search);
    const utms = {};
    UTM_KEYS.forEach(key => {
      if (params.has(key)) {
        utms[key] = params.get(key);
      }
    });
    return utms;
  };

  const getUTMsFromCookie = () => {
    const cookieMatch = document.cookie.match(/utm_data=([^;]+)/);
    if (!cookieMatch) return {};
    try {
      return JSON.parse(decodeURIComponent(cookieMatch[1]));
    } catch (e) {
      return {};
    }
  };

  const populateFormFields = (form, utms, includeUTMs = false) => {
    if (includeUTMs) {
      UTM_KEYS.forEach(key => {
        const input = form.querySelector(`input[name="${key}"]`);
        if (input && utms[key]) {
          input.value = utms[key];
        }
      });
    }

    const urlInput = form.querySelector('input[name="form_submission_url"]');
    if (urlInput) {
      urlInput.value = window.location.href;
    }
  };

  window.addEventListener('message', event => {
    if (event.data.type === 'hsFormCallback' && event.data.eventName === 'onFormReady') {
      const forms = document.querySelectorAll('.hs-form');
      const utmsFromURL = getUTMsFromURL();
      const hasUTMsInURL = Object.keys(utmsFromURL).length > 0;

      forms.forEach(form => {
        if (hasUTMsInURL) {
          populateFormFields(form, utmsFromURL, false); // Only set form_submission_url
        } else {
          const utmsFromCookie = getUTMsFromCookie();
          populateFormFields(form, utmsFromCookie, true); // Set UTM fields + form_submission_url
        }
      });
    }
  });
})();


/**
 * Update Hubspot Submit Button Text for Resources
 * @description Change the submit button text for Hubspot forms on resource pages based on Webflow CMS field.
 */
document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.querySelector(".resource-gate-form-wrapper");
  if (!wrapper) return;

  const customText = wrapper.getAttribute("data-submit-text");
  if (!customText) return;


  // Listen for HubSpot form ready event
  window.addEventListener("message", function (event) {

    if (event.data.type === 'hsFormCallback' && event.data.eventName === 'onFormReady') {
        const form = wrapper.querySelector("form");
        if (!form) return;

        const submitButton = form.querySelector('input[type="submit"]');
        if (submitButton) {
          submitButton.value = customText;
          submitButton.textContent = customText;
        }
    }

  
  });
});



/**
 * Swiper Slider JS
 * 
 */


// Related Resource and Related Insights Sliders
function setupCotalitySwiper(slider, slidesPerViewLg) {
  const listWrapper = slider.querySelector('.swiper-wrapper');

  if (listWrapper) {
    listWrapper.removeAttribute('aria-live');
    listWrapper.removeAttribute('role');
    if (listWrapper.querySelectorAll('.swiper-slide').length > 0) {
      listWrapper.setAttribute('fs-list-element', 'list');
    }
  }

  // Find navigation buttons
  const wrapper = slider.closest('.cotality-swiper--container');
  const prevBtn = wrapper.querySelector(".swiper-prev");
  const nextBtn = wrapper.querySelector(".swiper-next");

  // Swiper configuration
  const swiper = new Swiper(slider, {
    spaceBetween: 20,
    slidesPerView: 1,
    loop: false,
    speed: 700,
    allowTouchMove: true,
    navigation: {
      nextEl: nextBtn,
      prevEl: prevBtn,
    },
    watchOverflow: false,
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1024: { 
        slidesPerView: slidesPerViewLg,
      },
    },
    on: {
      init(swiperInstance) {
        updateButtonState(swiperInstance, prevBtn, nextBtn);
      },
      slideChange(swiperInstance) {
        updateButtonState(swiperInstance, prevBtn, nextBtn);
      },
      resize(swiperInstance) {
        updateButtonState(swiperInstance, prevBtn, nextBtn);
      },
    }
  });
}

// Function to manage button states (disabled/enabled)
function updateButtonState(swiperInstance, prevBtn, nextBtn) {
  const currentIndex = swiperInstance.activeIndex;
  const totalSlides = swiperInstance.slides.length;
  let slidesPerView = swiperInstance.passedParams.slidesPerView; 
  const lastVisibleIndex = totalSlides - slidesPerView;

  // Disable 'prev' at the beginning
  if (currentIndex === 0) {
    prevBtn.classList.add("disabled");
  } else {
    prevBtn.classList.remove("disabled");
  }

  // Disable 'next' when the last slide is fully visible
  if (currentIndex >= lastVisibleIndex) {
    nextBtn.classList.add("disabled");
  } else {
    nextBtn.classList.remove("disabled");
  }
}

// Main initialization function
function initCotalitySwipers() {
  // Select the insight swipers (3 slidesPerView at 1024+)
  const insightSliders = document.querySelectorAll('.cotality-swiper');
  insightSliders.forEach(slider => {
    setupCotalitySwiper(slider, 3);
  });

  // Select the insight (sm) swipers (2 slidesPerView at 1024+)
  const insightSmSliders = document.querySelectorAll('.cotality-swiper--two-cards');
  insightSmSliders.forEach(slider => {
    setupCotalitySwiper(slider, 2);
  });


  // Select the resource swipers (4 slidesPerView at 1024+)
  const resourceSliders = document.querySelectorAll('.cotality-swiper--sm');
  resourceSliders.forEach(slider => {
    setupCotalitySwiper(slider, 4);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // If Finsweet lists are being combined, initialize the swipers after the combine finishes
  if (document.querySelector('[fs-list-combine]')) {
    window.FinsweetAttributes ||= [];
    window.FinsweetAttributes.push([
      'list',
      () => {
        initCotalitySwipers();
      }
    ]);
  } else {
    // Else run immediately
    initCotalitySwipers();
  }
});


// Page Header Slider (Hazard HQ)
document.addEventListener('DOMContentLoaded', function () {
    const swiper = new Swiper('.page-header-slider', {
    loop: true,
    effect: "fade",
    navigation: {
        nextEl: ".slider-right-arrow",
        prevEl: ".slider-left-arrow",
      },
      pagination: {
        el: ".page-header-slider--dot-wrapper",
        clickable: true,
      },

	})
});

/**
 * AU/NZ Form Handling
 * @description Handles the form logic for AU/NZ forms, including industry selection, product filtering, and form submission tracking.
 * @note This script is designed to work with Webflow forms and assumes specific class names and data attributes.
 */
document.addEventListener('DOMContentLoaded', function () {
  
  // Constants
  const forms = document.querySelectorAll('.form-custom');
  if (!forms.length) return;

  // ---- Form Utility Functions

  // Update parent industry select based on the selected industry
  function updateParentIndustry(form, parentIndustryValue) {
    const select = form.querySelector('.form-custom__select.parent-industry');
    if (!select) return;

    select.querySelectorAll('option[selected]').forEach(opt => opt.removeAttribute('selected'));
    const match = select.querySelector(`option[data-parent-industry="${parentIndustryValue}"]`);
    if (match) match.setAttribute('selected', 'selected');
  }

  // Filter product options based on the selected industry
  function filterProductOptions(form, industryValue) {
    const productSelect = form.querySelector('.form-custom__select.edit-product');
    if (!productSelect) return;

    productSelect.selectedIndex = 0;

    productSelect.querySelectorAll('option').forEach((opt, i) => {
      opt.style.display = (i === 0 || opt.dataset.industry?.includes(industryValue)) ? '' : 'none';
    });
  }

  // Reveal the product solution wrapper when an industry is selected
  function revealProductWrapper(form) {
    const wrapper = form.querySelector('.product-solution');
    if (wrapper) wrapper.style.display = 'block';
  }

  // Populate page meta information in hidden fields
  function populatePageMeta() {
    const title = document.title;
    const url = window.location.origin + window.location.pathname;
    const titleField = document.getElementById("Form_Name__c");
    const urlField = document.getElementById("Page_Url__c");
    if (titleField) titleField.value = title;
    if (urlField) urlField.value = url;
  }

  // Update industry-related fields when the industry select changes
  // This function is called when the industry select dropdown changes
  function updateIndustryRelatedFields(industrySelect) {
    const form = industrySelect.closest('form');
    const selectedOption = industrySelect.selectedOptions[0];
    if (!form || !selectedOption) return;

    const { parentIndustry, industry } = selectedOption.dataset;
    updateParentIndustry(form, parentIndustry);
    filterProductOptions(form, industry);
    revealProductWrapper(form);
    populatePageMeta();
  }

  // Track form submission in Google Tag Manager
  function trackFormSubmission(form, values) {
    const formId = form.getAttribute('id') || '';
    const formNameField = form.querySelector('input[data-field-name="form-name"]');
    const formType = formNameField?.value || '';

    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'formSubmission',
        formType,
        formSubmit: {
          form: { id: formId, formName: formType },
          values
        }
      });
    }
  }

  // Floating Label Visibility Setup
  forms.forEach(form => {
    form.querySelectorAll('label[for]').forEach(label => {
      const input = form.querySelector(`#${label.getAttribute('for')}`);
      if (!input) return;

      const toggleLabel = () => {
        label.classList.toggle('visible', input.value.trim() !== '');
      };

      input.addEventListener('input', toggleLabel);
      toggleLabel(); // Initial check
    });
  });

  // Industry Dropdown Change Listener
  document.addEventListener('change', function (e) {
    if (e.target.matches('.form-custom__select.edit-industry')) {
      updateIndustryRelatedFields(e.target);
    }
  });

  // Form Submission Logic
  document.querySelectorAll('.form-custom').forEach(form => {
    form.addEventListener('submit', function (event) {
      const disabledSubmit = form.querySelector('input.disabled[type="submit"]');
      if (disabledSubmit) {
        event.preventDefault();
        return;
      }

      const values = {};
      form.querySelectorAll('[data-field-name]').forEach(field => {
        if (
          field.name &&
          !field.disabled &&
          !['submit', 'button'].includes(field.type) &&
          (field.type !== 'checkbox' || field.checked)
        ) {
          values[field.dataset.fieldName] = field.value;
        }
      });

      trackFormSubmission(form, values);
    });
  });
});

/**
 * CMS Driven Accordion with Images
 */
document.addEventListener("DOMContentLoaded", function () {
    const items = document.querySelectorAll(".cms-accordion__images-item");

    items.forEach(item => {
      const toggle = item.querySelector(".cms-accordion__images-item--toggle");

      toggle.addEventListener("click", () => {
        if (item.classList.contains("is-active")) return; // prevent redundant click

        // Remove active state from all
        items.forEach(i => i.classList.remove("is-active"));

        // Add active to clicked one
        item.classList.add("is-active");
      });
    });
});

/**
 * CMS Driven Locations Map Tab Functionality
 */

	document.addEventListener('DOMContentLoaded', () => {
    let isInitialized = false;
    const tabList = document.querySelector('.map-tabs-menu--tabs-list');
    const panelList = document.querySelector('.map-tabs-content--list');
    const tabButtons = document.querySelectorAll('.map-tabs-menu--tab');
    const tabContents = document.querySelectorAll('.map-tabs-content--panel');
    const countries = document.querySelectorAll('.map-tabs-menu--country');

    function activate() {
        if (!tabList || !panelList) return;
        // Add active class to the first tab and country if none is active
        const activeTab = tabList.querySelector('.map-tabs-menu--tab__active');
        if (!activeTab && tabList.firstElementChild) {
            tabList.firstElementChild.classList.add('map-tabs-menu--tab__active');
            countries[0].classList.add('active');
            const newActive = tabList.firstElementChild;
            const targetPanel = newActive.getAttribute('data-tab');
        document.querySelector(`.map-tabs-content--panel[data-tab="${targetPanel}"]`).classList.add('map-tabs-content--panel__active');;
        }
        isInitialized = true;
    }
    
    tabButtons.forEach(button => {
      button.addEventListener('click', function () {
        const targetTab = this.getAttribute('data-tab');

        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('map-tabs-menu--tab__active'));
        tabContents.forEach(content => content.classList.remove('map-tabs-content--panel__active'));

        // Add active class to clicked button
        this.classList.add('map-tabs-menu--tab__active');
        
        // Remove 'active' from all country wrappers
    		countries.forEach(country => country.classList.remove('active'));
        
         // Add active class to parent .map-tabs-menu--country
        const parentCountry = this.closest('.map-tabs-menu--country');
        if (parentCountry) {
          parentCountry.classList.add('active');
        }

        // Find and activate the matching content
        const targetContent = document.querySelector(`.map-tabs-content--panel[data-tab="${targetTab}"]`);
        if (targetContent) {
          targetContent.classList.add('map-tabs-content--panel__active');
        }
      });
    });
    activate();
});

/**
 * Multiple Lightbox Modals in same page
 * @description Assign unique attributes for modals when more than one is used in the same page
 */

document.addEventListener('DOMContentLoaded', function () {
    const videos = document.querySelectorAll('.lightbox-opener');
    if (videos.length > 1) {
      videos.forEach((video, index) => {
        const suffix = `-${index + 1}`;
        const elements = video.querySelectorAll('[fs-modal-element], [fs-modal-display]');

        elements.forEach(el => {
          Array.from(el.attributes).forEach(attr => {
            if (attr.name.startsWith('fs-')) {
              const currentVal = attr.value;
              const newVal = `${currentVal}${suffix}`;
              el.setAttribute(attr.name, newVal);
            }
          });
        });
      });
    }
})

/**
 * Standard List Accordion Functionality
 * @description Handles the accordion functionality for the CMS driven accordions.
 * @note This is a custom script to handle the accordion behavior without relying on Webflow interactions, due to the limitation of targeting the first item.
 */
document.addEventListener("DOMContentLoaded", function () {

  const accordionContainers = document.querySelectorAll('.list-accordion-wrapper');

  accordionContainers.forEach(container => {
    const accordionItems = container.querySelectorAll('.list-accordion-item');

    const firstItem = accordionItems[0];
    firstItem.classList.add('active');
    firstItem.querySelector('.list-accordion-title').setAttribute('aria-expanded', 'true');

    accordionItems.forEach(item => {
      const title = item.querySelector('.list-accordion-title');
      const content = item.querySelector('.list-accordion-content');

      title.addEventListener('click', () => {

        if (item.classList.contains('active')) return; // prevent redundant click

        accordionItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        title.setAttribute('aria-expanded', 'true');

      });
    });
    
  });

  // The script below is for the new SPT component accordions
  const accordions = document.querySelectorAll('.accor-wrapper, .accor-wrapper__multi-image');
  
  accordions.forEach(accordion =>{
    const items = accordion.querySelectorAll('.accor-item-wrapper, .accor-item');
    const first = items[0];
    
    const firstTitleWrapper = first.querySelector('.accor-title-wrapper');
    const firstContentWrapper = first.querySelector('.accor-content-wrapper');
    const firstLine = first.querySelector('.accor-line');
    const firstBorder = first.querySelector('.accor-item-2');
    
    firstContentWrapper.classList.add('w--open');
    firstTitleWrapper.setAttribute('aria-expanded', 'true');
    if(firstLine){
      firstLine.style.opacity = '1';
    }
    else if(firstBorder){
      firstBorder.style.borderColor = '#000000';
    };
    

    items.forEach(item => {
        item.addEventListener('click', () => {
            const clickedContentWrapper = item.querySelector('.accor-content-wrapper');
            const allContentWrappers = document.querySelectorAll('.accor-content-wrapper');
            allContentWrappers.forEach(content => {
                if (content !== clickedContentWrapper && content.classList.contains('w--open')) {
                    content.classList.remove('w--open');
                    let line = content.querySelector('.accor-line');
                    const border = content.closest('.accor-item-2'); 
                    if(line){
                      line.style.opacity = '0';
                    }
                    else if(border){
                       border.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                    }
                }
            });
        });
    });

    

  })

});

/**
 * Interactive Cards
 * Maps the data-variant attribute value to the corresponding card variant.
 */

document.addEventListener("DOMContentLoaded", function () {
  const variantMap = new Map([
      ["Standard", "w-variant-e8e1dfc1-c41d-1a50-e8f5-b7ddb6abf59f"],
      ["Full-Bleed Image", "w-variant-95cead34-cd3f-c208-876a-ab6e2b940a1f"]
  ]);

  // Find all elements with class .interactive-card--item-wrapper
  const cardWrappers = document.querySelectorAll('.interactive-card--item-wrapper');

  cardWrappers.forEach(wrapper => {
      // Grab the value from its data attribute "data-variant"
      const dataVariant = wrapper.getAttribute('data-variant');
      
      // Create the new variable variantClass and assign it based on the data-variant value
      let variantClass = variantMap.get(dataVariant);
      if (variantClass) {
          // Get all descendants of the current wrapper
          const descendants = wrapper.querySelectorAll('*');

          // Include the wrapper itself in the elements to modify
          const elementsToModify = [wrapper, ...Array.from(descendants)];
          
          // Iterate over all elements within interactive-card--item-wrapper
          elementsToModify.forEach(element => {
              // Remove any instance of a class that begins with "w-variant"
              const classesToRemove = Array.from(element.classList).filter(className => 
                  className.startsWith('w-variant')
              );

              classesToRemove.forEach(className => {
                  element.classList.remove(className);
              });
              // Add that variantClass as a class to all elements
              element.classList.add(variantClass);
          });
      }
  });
})


/**
 * Handle Webflow Optimize tracking
 */
  wf.ready(() => {

    function setTracking(isAllowed) {
      const current = wf.getUserTrackingChoice && wf.getUserTrackingChoice();
      if (isAllowed && current !== "allow") {
        wf.allowUserTracking({ activate: true });
      } else if (!isAllowed && current !== "deny") {
        wf.denyUserTracking({});
      }
    }

    function getOneTrustGroups() {
      try {
        const otCookie = document.cookie
          .split("; ")
          .find(val => val.startsWith("OptanonConsent="));
        if (!otCookie) return null;
        const groupsPart = otCookie
          .replace("OptanonConsent=", "")
          .split("&")
          .find(part => part.startsWith("groups="));
        if (!groupsPart) return null;
        return decodeURIComponent(groupsPart.replace("groups=", ""));
      } catch (e) {
        return null;
      }
    }

    function applyOneTrustConsent() {
      const groups = getOneTrustGroups();

      // Opt-in model: only allow tracking if the user has explicitly accepted
      // the Functional consent category in OneTrust.
      //
      // This snippet uses the OneTrust default numeric group ID for Functional: "3:1"
      // (where 1 = necessary, 2 = performance, 3 = functional, 4 = targeting/advertising).
      //
      // If your OneTrust instance uses custom category IDs (e.g. "C0003:1"), replace
      // "3:1" below with your actual functional group ID. Your OneTrust admin can confirm.
      const FUNCTIONAL_CONSENT = "2:1";
      const hasOptedIn = groups && groups.indexOf(FUNCTIONAL_CONSENT) !== -1;

      setTracking(!!hasOptedIn);
    }

    function attachOneTrustListener() {
      if (typeof OneTrust !== "undefined" && OneTrust.OnConsentChanged) {
        OneTrust.OnConsentChanged(() => {
          try { applyOneTrustConsent(); } catch (e) {}
        });
        return true;
      }
      return false;
    }

    // Initial sync on page load based on existing consent cookie
    applyOneTrustConsent();

    // Attach OneTrust change listener; poll briefly if OneTrust not yet initialized
    if (!attachOneTrustListener()) {
      const start = Date.now();
      (function waitForOneTrust() {
        if (attachOneTrustListener()) return;
        if (Date.now() - start < 5000) setTimeout(waitForOneTrust, 100);
      })();
    }

  });


/**
 * Temp script: Header interactions for transparent on homepage for climate week
 */
document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector("header.w-variant-056a3cad-106f-5e66-bb11-b092b146dca7");
  if (!header) return;

  // Scroll behavior
  window.addEventListener("scroll", function () {
    if (window.scrollY > 0) {
      header.classList.add("header-scrolled");
    } else {
      header.classList.remove("header-scrolled");
    }
  });

  // Utility to check device width
  function isMobile() {
    return window.innerWidth < 992;
  }

  // Desktop: toggle .bg-black on .nav-dropdown click
  document.querySelectorAll(".nav-dropdown").forEach(dropdown => {
    dropdown.addEventListener("click", function () {
      if (!isMobile()) {
        header.classList.toggle("bg-black");
      }
    });
  });

  // Mobile: toggle .bg-black on .mobile-nav--hamburger click
  const mobileHamburger = document.querySelector(".mobile-nav--hamburger");
  if (mobileHamburger) {
    mobileHamburger.addEventListener("click", function () {
      if (isMobile()) {
        header.classList.toggle("bg-black");
      }
    });
  }
});

/**
 * Mega Menu Version 2.0
 */

// Tab switching
document.addEventListener('DOMContentLoaded', () => {
    const megaMenus = document.querySelectorAll('.mega-menu-v2--container');

    megaMenus.forEach((menu) => {
        const tabList = menu.querySelector('.mega-menu-v2--tab-container');
        if (!tabList) return;

        let isMobileState = window.innerWidth <= 991;

        // Set first tab active 
        function setInitialActiveTab() {
            const activeTab = tabList.querySelector('.mega-menu-v2--tab__active');
            if (!activeTab && tabList.firstElementChild) {
                const firstTab = tabList.querySelector('.mega-menu-v2--tab');
                if (firstTab) firstTab.classList.add('mega-menu-v2--tab__active');
            }
        }

        // Click handler
        function clickHandler(event) {
            const toggle = event.target.closest('.mega-menu-v2--tab__toggle');
            if (!toggle) return;

            const parentTab = toggle.closest('.mega-menu-v2--tab');
            const isMobile = window.innerWidth <= 991;

            if (isMobile) {
                if (!parentTab) return;
                const wasActive = parentTab.classList.contains('mega-menu-v2--tab__active');

                 // Mobile toggle behavior
                tabList.querySelectorAll('.mega-menu-v2--tab').forEach(item => {
                    item.classList.remove('mega-menu-v2--tab__active');
                });

                if (!wasActive) {
                    parentTab.classList.add('mega-menu-v2--tab__active');
                }
                
            } else {
                // Desktop standard tab switch
                tabList.querySelectorAll('.mega-menu-v2--tab').forEach(item => {
                    item.classList.remove('mega-menu-v2--tab__active');
                });
                parentTab.classList.add('mega-menu-v2--tab__active');
            }
        }

        // Resize watcher
        function handleResize() {
            const currentlyMobile = window.innerWidth <= 991;
            if (isMobileState !== currentlyMobile) {
                isMobileState = currentlyMobile;

                if (!currentlyMobile) {
                    // Reset to desktop - ensure one tab is always open
                    setInitialActiveTab();
                } else {
                    // Reset tabs on mobile: 
                    tabList.querySelectorAll('.mega-menu-v2--tab').forEach(t => t.classList.remove('mega-menu-v2--tab__active'));
                }
            }
        }

        // Initialization ---
        tabList.addEventListener('click', clickHandler);
        window.addEventListener('resize', handleResize);

        if (!isMobileState) {
            setInitialActiveTab();
        }
    });
});

// Sliding line indicator on tab switch
const allTabContainers = document.querySelectorAll('.mega-menu-v2--container');

allTabContainers.forEach((container) => {
  const indicator = container.querySelector('.mega-menu-v2--indicator');
  const tabs = container.querySelectorAll('.mega-menu-v2--tab');

  if(!indicator) return;

  const updateIndicator = (activeTab) => {
    const tabTop = activeTab.offsetTop;
    const tabHeight = activeTab.offsetHeight;
    indicator.style.transform = `translateY(${tabTop}px)`;
    indicator.style.height = `${tabHeight}px`;
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      updateIndicator(tab);
    });
  });
});

const syncHeights = () => {
  const parents = document.querySelectorAll('.mega-menu.mega-menu--sticky');

  parents.forEach(parent => {
    const allPanels = parent.querySelectorAll('.mega-menu-v2--tab-content-panel, .mega-menu-v2--tab-content-panel--static');
    
    let maxHeight = 0;
    parent.style.minHeight = '0px';

    allPanels.forEach(panel => {
      if (panel.offsetHeight > maxHeight) {
        maxHeight = panel.offsetHeight;
      }
    });

    if (maxHeight > 0) {
      parent.style.minHeight = `${maxHeight + 80}px`;
    }
  });
};

window.addEventListener('load', syncHeights);
window.addEventListener('resize', syncHeights);

const menuElements = document.querySelectorAll('.nav-dropdown, .mega-menu-v2--tab');

menuElements.forEach(el => {
  el.addEventListener('click', () => {
    setTimeout(syncHeights, 10);
  });
});

/**
 * Cotality Global Environment & Metadata Resolver
 * Combines Region, Locale, and Segment Ownership into a single payload.
 */

document.addEventListener('DOMContentLoaded', () => {
  (function() {
    window.dataLayer = window.dataLayer || [];

    const resolveEnvironment = () => {
      // Region & Locale via URL
      const path = window.location.pathname.toLowerCase();
      const segments = path.split('/');
      const firstSegment = segments[1];

      const regionMapping = {
        'uk':    { region: 'UK', locale: 'en-gb', segment: null, intent: null },
        'au':    { region: 'AU', locale: 'en-au', segment: null, intent: null },
        'nz':    { region: 'NZ', locale: 'en-nz', segment: null, intent: null },
        'en-ca': { region: 'CA', locale: 'en-ca', segment: null, intent: null },
        'fr-ca': { region: 'CA', locale: 'fr-ca', segment: null, intent: null }
      };

      const env = regionMapping[firstSegment] || { region: 'US', locale: 'en-us', segment: null, intent: null };


      // Segment Ownership (CMS or Static)
      const cmsData = window.cotalityPageMetadata || {};

      let segment = env.segment; 
      let intent = env.intent;

      if (cmsData.segment_ownership && cmsData.segment_ownership.trim() !== "") {
        segment = cmsData.segment_ownership;
      }

      if (cmsData.intent) {
        intent = cmsData.intent;
      }

      // Return unified object
      return {
        region: env.region,
        locale: env.locale,
        page_segment: segment ? segment.replace(/\//g, '-') : null,
        page_type: cmsData.page_type || null,
        intent: intent
      };
    };

    const data = resolveEnvironment();

    // Source of Truth for GTM
    window.dataLayer.push({
      'event': 'env_resolved',
      'attributes': {
        'region': data.region,
        'locale': data.locale,
        'page_segment': data.page_segment,
        'page_type': data.page_type,
        'intent': data.intent,
        'platform': 'Webflow'
      }
    });
  })();
})


/**
 * Use Cases tab component
 */

document.addEventListener("DOMContentLoaded", () => {
  const tabLinks = document.querySelectorAll('.icon-tab');
  const tabPanes = document.querySelectorAll('.icon-tab--pane');

  if (tabLinks.length === 0 || tabPanes.length === 0) return;

  tabLinks[0].classList.add('is-active');
  tabPanes[0].classList.add('is-active');

  tabLinks.forEach((clickedLink, index) => {
    clickedLink.addEventListener('click', (e) => {
      e.preventDefault();

      if (clickedLink.classList.contains('is-active')) return;

      tabLinks.forEach(link => link.classList.remove('is-active'));
      clickedLink.classList.add('is-active');

      tabPanes.forEach(pane => pane.classList.remove('is-active'));

      setTimeout(() => {
        if (tabPanes[index]) {
          tabPanes[index].classList.add('is-active');
        }
      }, 150);
    });
  });
});