# Damn Good Burger

[View live demo](https://victoreboji.github.io/damn-good-burger/) · [View source](https://github.com/victoreboji/damn-good-burger)

A fictional restaurant website I am building to practice HTML, CSS, and frontend development. The design uses green, purple, and cream accents with matching food photography.

## Project status

Work in progress. The homepage, food menu, sides, shakes, reservation panel, Reviews empty state, and footer are built with HTML and CSS. The `js/script.js` file is linked to the page and contains console-based meal-budget practice. The script will evolve as interactive features are added. There is no visitor-facing calculator or reservation submission handler yet.

The live demo serves the latest published version of `main`; local practice changes appear there after they are committed and pushed.

## Features so far

- Sticky header with a restaurant logo and navigation links.
- Storefront hero image with a green gradient overlay, responsive uppercase heading, location line, and View Menu and Reserve a Table links.
- Full-width Our Menu heading, centered menu introduction, and left-aligned category links to Burgers, Sides, and Shakes.
- Menu cards with food images, prices, and expandable descriptions using native HTML `details` and `summary` elements.
- Flexbox layouts with wrapping and evenly distributed menu cards.
- Footer with opening hours, a clickable phone number, social media icons, and a fictional restaurant portfolio notice.
- Image alternative text, accessible social link labels, and visible keyboard focus styling on menu summaries, reservation inputs, and the reservation button.
- Page title, description, and viewport metadata.

## Core Updates

- Centralized repeated colors and spacing in CSS custom properties, including the shared `--brand-green` value.
- Added hover effects to menu cards so visitors get visual feedback as they browse.
- Built a responsive reservation request form and linked it from **Reserve** in the header. The form is ready for a future submission handler so the restaurant can receive requests and confirm availability.
- Updated the restaurant logo to link to `#home`, so clicking it returns visitors to the top of the homepage.

## Built with

- HTML — page structure, content, links, and expandable menu details.
- CSS — layout, colors, spacing, typography, hover effects, and focus styling.
- JavaScript — console-based meal calculations, budget comparisons, functions, parameters, arguments, return values, and a default parameter.
- Git and GitHub — version control and project storage.
- VS Code — code editing and local preview with Live Server.

The expandable menu descriptions work without JavaScript because `details` and `summary` provide that behavior in the browser.

## Project structure

```text
damn-good-burger/
├── index.html       # Website structure and content
├── README.md        # Project documentation
├── css/
│   └── styles.css   # Website styling
├── images/         # Food photography, logo, and hero image
├── logos/          # Social media SVG icons
└── js/
    └── script.js   # Meal-budget and function practice; linked in the page
```

## View locally

1. Open the project folder in VS Code.
2. With the Live Server extension installed, right-click `index.html` and choose **Open with Live Server**.
3. View the website in your browser.

You can also open `index.html` directly in a browser; no build step or package installation is required.

## What I am practicing

- Semantic HTML elements and parent/child relationships.
- Classes, IDs, and CSS selectors.
- The box model: width, padding, borders, and margins.
- Flexbox alignment, wrapping, gaps, and spacing.
- Relative units such as `rem`, `vh`, and `vw`, plus fluid heading sizing with `clamp()`.
- CSS Grid columns, spanning, media queries, and targeted overrides through specificity.
- Image sizing and background images.
- Basic accessibility and keyboard interaction.
- Saving and sharing progress with Git and GitHub.

## Redesign and implementation decisions

I developed this project with AI assistance for visual exploration, coaching, implementation support, and debugging. I selected layout and styling ideas, applied them to the HTML/CSS project, and documented the decisions as I learned.

- **Header and navigation.** Reduced vertical navigation padding and used uppercase links. Flexbox separates the logo and links across the available header width, with wrapping for smaller screens. The header navigation rules are scoped to `header nav`, allowing the separate menu category navigation to have its own layout.
- **Hero readability.** A green gradient is layered over the existing storefront photograph. The content is vertically centered, with a purple accent border, responsive horizontal padding, and a heading sized with `clamp()`.
- **Targeted selectors.** `.hero-content p` provides shared paragraph styles. `.hero-content .hero-eyebrow` has higher specificity and overrides the font size and weight for the location line. Similarly, `.hero-actions .btn` customizes the hero links within their container, and `.hero-actions .btn-secondary` supplies the outlined appearance.
- **Menu spacing and headings.** A local `--menu-padding` custom property controls section padding. Negative inline margins using that same value extend the Our Menu heading through the horizontal padding. Burgers, Sides, and Shakes use matching `h3` headings that can share one category-heading rule. The introduction has a thin bottom border and the category links use wrapping Flexbox.
- **Existing menu interactions.** The original food images, prices, and native `details` and `summary` descriptions remain part of the design.
- **Reservation layout.** The `.reservation-intro` wrapper groups the heading and description. The panel starts with a stacked layout and uses `1fr 1.2fr` columns at 800px and wider. A nested form grid pairs fields using `repeat(2, minmax(0, 1fr))`. The name fieldset and submit button span both columns with `grid-column: 1 / -1`.
- **Form styling.** Transparent inputs with bottom borders, uppercase labels, and a cream submit button reflect the prototype. `color-scheme: dark` helps native date and time controls suit the dark panel.

## JavaScript practice

[`js/script.js`](js/script.js) contains exercises for the browser console:

- Stores burger and fries prices, quantity, and budget in variables.
- Uses `calculateMealCost(mealQuantity = 1)` to return a subtotal for a supplied quantity, or one meal when the argument is omitted.
- Calculates the remaining budget and uses a comparison to produce a within-budget boolean.
- Logs results using string concatenation and calls the function with different arguments.

These are learning exercises. They do not update the displayed menu or form. Open `index.html` with Live Server and use Chrome’s Console (**Command + Option + J**) to inspect the output. Save `js/script.js` and refresh the page to run it again.

## Manual checks

The learner reported passing these browser checks during the redesign on November 21, 2026.

- Resized between wide and narrow layouts and checked the header, hero, menu cards, reservation section, and footer for readable content, fitting controls, and horizontal overflow.
- Checked the reservation breakpoint, including the introduction and form switching between stacked and side-by-side layouts and paired fields adapting to available space.
- Used Tab to navigate links, menu summaries, reservation fields, and the submit button and confirmed visible keyboard focus.
- Confirmed the full-width Our Menu bar and matching category heading appearance in the preview.

These checks record the manual review completed so far. Additional browser, physical-device, and screen-reader checks remain follow-through work. Selected color pairs were measured in the follow-up below.

## Accessibility and maintainability follow-up

Updated on November 26, 2026.

- Centralized the color palette and repeated spacing values in CSS custom properties. The menu padding remains a section-scoped value.
- Added intentional focus-visible outlines for the main navigation, including the home logo link, and a shared link focus style. Hero and reservation controls use cream outlines against dark backgrounds.
- Added a reduced-motion media query that disables navigation movement and navigation/button transitions when that preference is enabled.
- Added a Reviews destination with an explicit empty state for this fictional restaurant. No customer testimonials have been collected.
- Strengthened the hero overlay from a minimum opacity of 0.45 to 0.72 after checking the text contrast over a worst-case white photo pixel.

### Calculated contrast checks

Ratios were calculated from the stylesheet's sRGB values using relative luminance. Text checks use a 4.5:1 target; non-text focus indicators and field boundaries use 3:1. The hero value is a conservative compositing estimate over white at the overlay's lightest end.

| Pair | Calculated ratio | Target |
| --- | --- | --- |
| Header navigation text | 11.66:1 | 4.5:1 |
| Header hover | 5.11:1 | 4.5:1 |
| Header focus outline | 9.42:1 | 3:1 |
| Menu heading text | 6.95:1 | 4.5:1 |
| Menu category links | 6.41:1 | 4.5:1 |
| Menu summary focus | 9.42:1 | 3:1 |
| Reservation text / focus | 12.22:1 | 4.5:1 |
| Reservation placeholder | 7.70:1 | 4.5:1 |
| Input bottom border | 5.21:1 | 3:1 |
| Footer heading | 6.26:1 | 4.5:1 |
| Review heading | 6.45:1 | 4.5:1 |
| Hero cream text / focus, conservative estimate | 5.60:1 | 4.5:1 |

These calculations cover the listed pairs. Browser rendering, autofill, native control details, and all interactive states still need visual review. Chrome headless exited before loading the page in this environment, so no new browser rendering or reduced-motion emulation result is claimed. Multiple-browser and physical-device tests remain pending, alongside a screen-reader check.

## Still to do

- Connect the reservation form to a submission handler so the restaurant can receive requests and confirm availability.
- Add real reviews if the project is adapted for a real restaurant; the current Reviews section explicitly states that none have been collected.
- Replace social media homepage placeholders with actual restaurant profile URLs.
- Confirm restaurant contact information, hours, menu prices, ingredient claims, and allergen information before public use.
- Continue checking the layout as new content is added and extend testing to additional browsers and physical devices.
- Continue accessibility checks and add JavaScript only when a feature needs it.

## Assets and content

The project includes AI-generated food and storefront imagery created for this learning project. Restaurant details and menu content are project content and should be verified before use for a real business.

### Social media icon credits

The Instagram, X (Twitter), and Facebook SVG icons in `logos/` are from [Font Awesome Free 7.3.1](https://fontawesome.com/), by Fonticons, Inc. Copyright 2026 Fonticons, Inc.

- SVG icons are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).
- See the [Font Awesome Free license and attribution requirements](https://fontawesome.com/license/free).
- The original attribution and license comments are preserved inside the SVG files and should remain intact.
- Brand logos are trademarks of their respective owners. They are used to represent their social platforms and do not imply endorsement.

This README will be updated as the website grows.
