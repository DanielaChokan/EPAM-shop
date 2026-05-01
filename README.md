# Suitcase E-Shop

A fully responsive, multi-page e-commerce website built with HTML, SASS, and TypeScript (no frameworks).

## Prerequisites

- Node.js 18+ and npm

## Setup & Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Compile and launch the project:
   ```bash
   npm run dev
   ```

## SASS Compilation

- The `npm run dev` script compiles all `.scss` files from `src/scss` into `src/dist/css` and starts the dev server.

## TypeScript Config Changes

Compared to the original `tsconfig.json` from the template, the following updates were made:

- `outDir` changed to `./src/dist/js` to keep compiled JS inside the `src` tree.
- `include` expanded to `src/ts/**/*.ts` so all TypeScript modules are compiled.
- `lib` set to `ES2016` and `DOM` to match browser APIs used in the project.

## Project Checklist
 
### Stage 1: Setting up the project
- [✓] 1. Compiled CSS files are placed in dist folder
- [✓] 2. README.md file contains information about project setup and run instructions
- [✓] 3. Project runs using only npm install and npm run dev commands

### Stage 2: Implementing the layout (HTML + CSS)
- [✓] 4. The design matches Figma template for typography, spacing, colors, etc.
- [✓] 5. Semantic HTML markup is used
- [✓] 6. Styles are implemented using SASS, utilizing mixins, variables, partials, etc.
- [✓] 7. Header is sticky and fixed at top while scrolling
- [✓] 8. Flexbox and / or CSS Grid are used as advanced CSS layouts

### Stage 3: Responsive Design
- [✓] 9. The app is cross-browser compatible (Chrome and Firefox)
- [✓] 10. Layouts work in portrait and landscape
- [✓] 11. The following breakpoints: 768px, 1024px, 1440px are used
- [✓] 12. There is no horizontal scrolling at any resolution
- [✓] 13. Images and videos are responsive and maintain aspect ratio
- [✓] 14. Navigation adapts for mobile (hamburger menu)

### Stage 4: Interactivity & Functionality

#### General features
- [✓] 15. Header and Footer are displayed on every page
- [✓] 16. In Header: Best Shop logo navigates to homepage
- [✓] 17. In Header: clicking a menu item navigates to the corresponding page.
- [✓] 18. Hovering over a menu item changes the text color to #B92770.
- [✓] 19. In Footer: clicking About Us or Contact Us navigates to their respective pages.
- [✓] 20. Account icon opens Log In modal and closes on success completion
- [✓] 21. In Log In modal: email is validated by RegEx, password is required
- [✓] 22. In Log In modal: show/hide password toggle is implemented
- [✓] 23. Cart icon opens the Cart page in the same window
- [✓] 24. Cart counter updates in real-time when items are added or removed.

#### Homepage
- [✓] 25. Travel Suitcases block includes image slider with hover effects (zoom and shadow)
- [✓] 26. Selected Products and New Products Arrival are loaded from JSON
- [✓] 27. Clicking Add to Cart button updates counter and saves the item to LocalStorage
- [✓] 28. Selecting Product card opens Product Details page

#### Catalog Page
- [✓] 29. Filtering works with local JSON data
- [✓] 30. Filters include category, color, size, salesStatus
- [✓] 31. Reset button returns all settings to their default values.
- [✓] 32. Filters are displayed as dropdown menus on hover
- [✓] 33. Chosen filter is visually highlighted
- [✓] 34. Sorting is available by price, popularity, and rating
- [✓] 35. Searches are conducted within local JSON data only
- [✓] 36. Upon searching, Product Details is shown if found, else – not found pop-up is shown
- [✓] 37. Pagination: 12 products are shown per page, with prev/next buttons
- [✓] 38. Pagination: pages are loaded asynchronously (no reload).
- [✓] 39. Pagination: "Showing X–Y of Z results" is shown dynamically
- [✓] 40. Top Best Sets shows random suitcase sets

#### Product Details Page
- [✓] 41. It loads dynamically from local JSON data.
- [✓] 42. Quantity selector (+/-) is shown: minimum value is 1.
- [✓] 43. Add to Cart updates counter and LocalStorage
- [✓] 44. Review tab on form's Submit show success or error message upon submission without reloading the page.
- [✓] 45. You May Also Like shows 4 random products

#### About Us Page
- [✓] 46. Clicking See All Models opens the Catalog page.

#### Contact Us Page
- [✓] 47. Email format is validated in real time
- [✓] 48. Required fields filling is ensured
- [✓] 49. On form submit it shows success/error without reload

#### Cart Page
- [✓] 50. Upon adding the item, entries are merged and quantity is updated if name, size, and color match.
- [✓] 51. Upon adding the item, entries are kept separated if only the name matches.
- [✓] 52. Upon adding the item, the total price and counter are updated accordingly.
- [✓] 53. Upon item updating, quantity +/- panel updates immediately.
- [✓] 54. Upon item updating, the total price is recalculated instantly.
- [✓] 55. Upon removing item, remove button deletes product and updates totals
- [✓] 56. Upon removing item, the total price and counter are updated accordingly.
- [✓] 57. Clear cart deletes all items and shows empty message
- [✓] 58. By clearing cart, the cart counter in the Header Cart icon becomes not visible.
- [✓] 59. Checkout clears cart and shows thank you message
- [✓] 60. Upon checkout, the cart counter in the Header Cart icon becomes not visible.
- [✓] 61. Prices are fetched from JSON
- [✓] 62. The discount rules are applied correctly: the discount is 10% if total exceeds $3000
- [✓] 63. All cart data are stored in LocalStorage

### Project verification
- [✓] 64. lint script is added to package.json to check both .ts and .scss files for issues.

Completed: 64 out of 64
