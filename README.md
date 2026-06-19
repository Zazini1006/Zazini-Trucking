# Zazini Trucking Website
### WEDE5020 — Web Development 
**Student Name:** Khayalethu Zazini]  
**Student Number:** ST10520040  
**Group:** Group 2  
**Submission:** Portforlio of evidence

---

## Project Overview

This is the official website for **Zazini Trucking**, a South African transport and logistics company based in Johannesburg. The website was built as part of the WEDE5020 Portfolio of Evidence (POE).

The website consists of 5 pages:
- **Home** (Index.html) — Landing page with hero image, stats, services preview and principles
- **About Us** (About.html) — Company history, mission, vision and core values
- **Services** (Services.html) — Full list of transport services offered
- **Our Fleet** (OurFleet.html) — Fleet gallery with filter functionality
- **Contact Us** (Contact.html) — Contact details and enquiry form with validation

---

## Website Goals and Objectives

- Provide a professional online presence for Zazini Trucking
- Allow potential clients to learn about the company's services and fleet
- Make it easy for clients to get in touch or request a quote
- Ensure the website works well on desktop, tablet and mobile devices

---

## Target Audience

- Construction companies needing transport for materials and equipment
- Small and medium businesses requiring local or long-distance deliveries
- Manufacturers needing logistics support
- General public looking for affordable transport services in South Africa

---

## Features and Functionality

- Responsive navigation with hamburger menu on mobile
- Hero section with background image on homepage
- Fleet filter buttons using JavaScript (filter by Heavy, Medium, Light)
- Contact form with JavaScript validation (name, email, phone, service, message)
- Back-to-top button
- Consistent header and footer across all pages
- External CSS stylesheet linked to all pages
- Responsive layout using Flexbox and media queries

---

## File and Folder Structure

```
ZaziniTrucking/
│
├── Index.html          ← Homepage
├── About.html          ← About Us page
├── Services.html       ← Services page
├── OurFleet.html       ← Our Fleet page
├── Contact.html        ← Contact Us page
│
├── style.css           ← External stylesheet (all CSS)
├── script.js           ← JavaScript file (all JS)
│
├── HomeBackground.jpg  ← Hero background image
├── Poster.png          ← Zazini Trucking promotional poster
├── HeavyDuty.jpg       ← Heavy duty truck image
├── MediumTruck.jpg     ← Medium truck image
├── LightDuty.jpg       ← Light duty van image
│
└── README.md           ← This file
```

---

## Technical Requirements

- **Languages used:** HTML5, CSS, JavaScript
- **No frameworks** — built with plain HTML, CSS and JS only
- **Browser tested on:** Google Chrome, Microsoft Edge

## Responsive Design — Screen Size Evidence
- Desktop (1920px),<img width="955" height="474" alt="image" src="https://github.com/user-attachments/assets/b174ed1e-ff55-4815-a8d0-4ac26a8b2c4e" />

- Tablet (768px),<img width="285" height="374" alt="image" src="https://github.com/user-attachments/assets/222d0640-e4d9-4acb-87f2-2e962afc46f5" />

-  Mobile (375px)<img width="167" height="344" alt="image" src="https://github.com/user-attachments/assets/2b6f5401-8e4b-4bcc-ad14-04220bcdd661" />


---

## Sitemap

```
Home (Index.html)
├── About Us (About.html)
├── Services (Services.html)
├── Our Fleet (OurFleet.html)
└── Contact Us (Contact.html)
```

All pages are accessible from the navigation bar on every page.


## Changelog 

> This section documents all changes made to the website after Part 1.

## Part 2 — CSS Styling and Responsive Design

### Changed — All Pages (Index, About, Services, OurFleet, Contact)
- **Removed all inline styles** from every HTML file — moved all styling to external stylesheet
- **Linked external stylesheet** `style.css` to all 5 pages using `<link rel="stylesheet" href="style.css">`
- Added `class="active"` to the current page's nav link on every page so the active page is highlighted
- Added `<meta name="viewport">` tag to all pages for responsive support
- Added `<meta name="description">` tag to all pages for basic SEO
- Replaced plain text nav links with a properly styled navigation bar

### Added — style.css (New external stylesheet)
- Created `style.css` as a single external stylesheet for the entire website
- Added CSS reset using `* { box-sizing: border-box; margin: 0; padding: 0; }`
- Set base body styles: `font-family: Arial`, background colour `#f0f0f0`, text colour `#222222`
- Styled header with navy background colour `#1F3A5F` and sticky positioning
- Styled logo area with blue badge `#1A6FC4`
- Styled navigation links with hover pseudo-class (`:hover`) — background changes to blue on hover
- Added `.active` class styling to highlight the current page in the nav
- Added hamburger button styles for mobile navigation
- Added mobile nav styles with `.mobile-nav` and `.mobile-nav.open`
- Styled `.page-banner` for inner page top banners
- Styled `.hero` section with background image overlay for the homepage
- Styled `.btn`, `.btn-blue`, `.btn-white`, `.btn-red` button classes with hover states
- Styled `.section` content blocks with white background, left blue border, and border radius
- Styled `.stats-bar` with blue background and flexbox layout
- Styled `.cards-row` and `.card` using flexbox for the principles/how it works sections
- Styled `.fleet-gallery` and `.fleet-item` using flexbox for the fleet page
- Styled `.filter-bar` and `.filter-btn` for fleet category filter buttons
- Styled `.service-item` blocks for the services page
- Styled `.contact-layout` using flexbox for the two-column contact page layout
- Styled `.contact-info` dark panel and `.contact-form` white panel
- Styled form elements: `.form-group`, `label`, `input`, `select`, `textarea`
- Added `:focus` pseudo-class on all form inputs — border turns blue on focus
- Styled `.field-error` for red error messages
- Styled `.form-success` for the green success message after form submission
- Styled `.cta-strip` red call-to-action banner
- Styled footer with dark background `#1F3A5F`, four columns using flexbox
- Added `.back-to-top` fixed button
- Added `@media (max-width: 768px)` mobile breakpoint — hides desktop nav, shows hamburger, stacks layouts

### Added — script.js (New JavaScript file)
- Created `script.js` as a single external JavaScript file linked to all pages
- Added hamburger menu toggle — clicking hamburger shows/hides `.mobile-nav` using `.open` class
- Added back-to-top button — appears after scrolling 300px, smooth scrolls to top on click
- Added fleet filter buttons — clicking a category button shows only matching fleet items
- Added contact form validation:
  - Validates full name (minimum 2 characters)
  - Validates email address format using regex pattern
  - Validates phone number format if filled in (optional field)
  - Validates that a service has been selected from the dropdown
  - Validates message length (minimum 10 characters)
  - Shows red error messages under each invalid field
  - Hides form and shows green success message on valid submission

### Changed — Contact.html
- Replaced plain text inputs with a properly structured HTML form
- Added `id` attributes to all form fields for JS validation to target
- Added `<span class="field-error">` elements under each field for error messages
- Added `<div id="formSuccess">` success message div (hidden by default)
- Added `novalidate` to form tag so JS handles all validation
- Added service dropdown (`<select>`) with 7 service options

### Changed — OurFleet.html
- Added `data-category` attributes to each fleet item for JS filter to work
- Added filter buttons bar above the gallery

---

## Part 3 — JavaScript Functionality and SEO

### Changed — All Pages (Index, About, Services, OurFleet, Contact)
- **Improved `<title>` tags** on all 5 pages — added keywords relevant to each page
- **Added `<meta name="keywords">`** to all 5 pages with relevant transport and logistics keywords
- **Improved `<meta name="description">`** on all 5 pages — made descriptions longer and more keyword-rich
- **Added descriptive `alt` text** to every image on every page describing the image content for SEO and accessibility

### Changed — style.css
- Added `:active` pseudo-class to `.btn-blue`, `.btn-white`, `.btn-red`, and `.filter-btn` — buttons darken when clicked
- Added `@media (max-width: 1024px)` tablet breakpoint — cards and fleet items wrap at tablet size
- Updated `img` rule to include `height: auto` and `display: block` for fully responsive images
- Added `.accordion` and `.accordion-item` styles for the FAQ section
- Added `.accordion-btn` styles with `:hover` and `:active` states
- Added `.accordion-panel` and `.accordion-panel.open` styles — panel hidden by default, shown when open class added
- Added `.map-container` and `.map-container iframe` styles for the embedded map
- Added `.lightbox-overlay` styles — fixed full-screen dark overlay, hidden by default
- Added `.lightbox-overlay.open` to show the overlay using flexbox centering
- Added `.lightbox-close` button styles for the X close button
- Added `cursor: pointer` and `:hover` opacity on `.fleet-item img` to show images are clickable
- Added `.search-bar` input styles with `:focus` state
- Added `.no-results` hidden paragraph style for when search finds nothing

### Changed — script.js
- Added accordion FAQ logic:
  - Finds all `.accordion-btn` elements
  - On click, toggles `.open` class on the next sibling panel
  - Closes any other open panels first (only one open at a time)
  - Swaps ▼ arrow to ▲ to show open/closed state
- Added lightbox logic:
  - Finds all fleet images with `data-lightbox="true"` attribute
  - On image click, sets the lightbox image `src` to the clicked image and adds `.open` to overlay
  - Closes on X button click, clicking outside the image, or pressing Escape key
- Added live search logic:
  - Listens for `keyup` event on `#serviceSearch` input
  - Converts search text and item text to lowercase for case-insensitive matching
  - Loops through all `.service-item` elements — hides those that don't match
  - Shows `#noResults` message if no items are visible

### Changed — Services.html
- Added `<div class="search-bar">` with `<input id="serviceSearch">` above the service items
- Added `<p id="noResults">` hidden paragraph below the search bar

### Changed — OurFleet.html
- Added `data-lightbox="true"` attribute to all 3 fleet images
- Improved `alt` text on all fleet images with full descriptive sentences
- Added `<div id="lightboxOverlay">` overlay div at the bottom of main content
- Added `<button id="lightboxClose">` close button inside the overlay
- Added `<img id="lightboxImg">` inside overlay — src is set by JS when image is clicked

### Changed — Contact.html
- Added `<div class="map-container">` section with OpenStreetMap `<iframe>` embed centred on Johannesburg
- Added `<div class="accordion">` FAQ section with 5 questions and answers:
  - How do I get a quote?
  - Do you operate outside Gauteng?
  - How long will my delivery take?
  - Is my cargo safe during transport?
  - What are your working hours?
- Each FAQ item has an `.accordion-btn` button and `.accordion-panel` answer div

---

## References

All sources used in the development of this website:

1. Mozilla Developer Network (MDN). (2024). *HTML: HyperText Markup Language*. Retrieved from https://developer.mozilla.org/en-US/docs/Web/HTML

2. Mozilla Developer Network (MDN). (2024). *CSS: Cascading Style Sheets*. Retrieved from https://developer.mozilla.org/en-US/docs/Web/CSS

3. Mozilla Developer Network (MDN). (2024). *JavaScript*. Retrieved from https://developer.mozilla.org/en-US/docs/Web/JavaScript

4. W3Schools. (2024). *CSS Flexbox*. Retrieved from https://www.w3schools.com/css/css3_flexbox.asp

5. W3Schools. (2024). *HTML Forms*. Retrieved from https://www.w3schools.com/html/html_forms.asp


10. Poster.png — Original design created for Zazini Trucking

---

## Student Declaration

I declare that this submission is my own original work. All sources have been referenced appropriately.

**Student Name:** Khayalethu Zazini  
**Student Number:** ST10520040  
**Date:** 19/06/2026
