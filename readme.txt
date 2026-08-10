PROPERIA - PREMIUM REAL ESTATE PORTAL (VERSION 13)
DEVELOPMENT README DOCUMENT

========================================================================
1. PROJECT OVERVIEW
========================================================================

Properia is an immersive, full-screen web portal optimized for the Bangalore real estate market. The platform utilizes a luxurious Onyx Slate (dark slate grey) and Brushed Champagne Gold color palette to deliver an aesthetic that matches elite real estate brokers. 

The application is structured as a single-page interactive layout. It contains live client-side data state controls, sequential listing workflows, direct buyer-seller message simulators, expanded directories of brokers and builders with integrated inline inquiry forms, and a zero-scroll floating window system for locality searches.


========================================================================
2. KEY FEATURE SETS
========================================================================

- Immersive Full-Screen Layout: 
  The platform removes all artificial page boundaries and box-model outer frames. It expands to fit the full width and height of any viewport, using absolute heights and overflow controls to manage vertical scroll areas.

- Sotheby-Inspired Aesthetic: 
  The visual design utilizes high-contrast Onyx Slate (#111625), Brushed Champagne Gold (#c29b68), and Warm Alabaster White (#faf8f5) tones. The sidebar navigation contains custom gold borders for active states and slide hover effects.

- 20 Bangalore Properties: 
  Seeded with 20 premium properties across Bangalore (Flats, Villas, and Bungalows), including a minimum of three properties for each key locality.

- Expandable Property Grid: 
  The top properties section contains a horizontal slider that infinitely loops. Clicking "View All Properties (20)" programmatically reflows the carousel layout into a multi-row grid showing all 20 units.

- Interactive Locality Modal (Zero-Scroll): 
  Clicking any card in the Bangalore Localities section triggers an overlay modal showing properties in that locality. This allows the user to browse matches from their current viewport height without scrolling back to the top of the page.

- Expandable Partner Registries with Floating Forms: 
  Displays directories of 8 Brokers and 8 Builders. Clicking a "View More" toggle smoothly slides open the remaining partners. Clicking any partner card triggers a customized, direct-inquiry floating modal.

- Role-Based Authentication Controls: 
  Supports dynamic registration for both Buyers and Sellers. If a guest is browsing, the "Logout" sidebar link is hidden. Logging in reveals the personalized username badge and enables the Logout option.


========================================================================
3. FILE DESCRIPTIONS & TECHNICAL STACK
========================================================================

- index.html
  The semantic front-end structure. It defines all structural grids, horizontal sliders, layouts, and hidden overlay modals (Signup, Login, Property Details, Broker Inquiries, Builder Inquiries, and Locality grids).

- style-v13.css
  The style sheet driving the dark Onyx and Champagne Gold palette. It manages full-viewport flex containers, CSS Grid systems, absolute overlays, media query breakpoints at 900px and 550px, and custom scrollbars.

- app-v13.js
  The application controller logic. Built on jQuery, it manages local data state arrays (Properties, Brokers, Builders, and Localities), carousel scrolling, category filtering, modal transitions, and dynamic session UI updates.

- schema-v13.sql
  The relational MySQL database design. It contains SQL definitions for tables including "users" (with roles), "properties", "brokers", "builders", and "inquiries", seeded with matching Bangalore records.


========================================================================
4. DIRECTORY STRUCTURE
========================================================================

your-workspace-directory/
|
|-- index.html       (Main Single-Page File)
|-- style-v13.css    (CSS Layout and Palette File)
|-- app-v13.js       (Application Controller Script)
+-- schema-v13.sql   (MySQL Database Seeding Blueprint)


========================================================================
5. LOCAL INSTALLATION & EXECUTION
========================================================================

Step 1: Download files
Download "app-v13.js", "style-v13.css", and "schema-v13.sql" from your Studio panel. Place them together with your local "index.html" inside a single project folder.

Step 2: Initialize Database (Optional)
Import the "schema-v13.sql" file into your MySQL database server to set up structural relational tables and verify table indexing.

Step 3: Run the Application
Double-click "index.html" or open it using a local development server (such as Live Server in VS Code) to view the portal.


========================================================================
6. INTERACTIVE BEHAVIOR GUIDE
========================================================================

- Testing Registration:
  Click the "Sign up" button in the upper-right corner. Fill in the form fields, choose "Buyer" or "Seller" from the dropdown menu, and submit. The header UI will update immediately to display your name and role, and the "Logout" option will appear in the sidebar.

- Exploring Partner Directories:
  Scroll to the Broker or Builder grids. Click the "View More" button below either section to slide open the remaining 4 entries. Click any partner card to open a custom contact form overlay.

- Testing Locality Filtering:
  Scroll to the "Top Localities in Bangalore" section. Click any locality card (e.g., Jayanagar, Koramangala, Indiranagar, Whitefield, or Electronic City). An overlay window will pop up showing the 3 matching properties in that area. Click "Back to Previous View" to return to your previous scroll position.

- Submitting New Properties:
  Log in or register as a Seller. Click the "Sell" tab in the sidebar nav. The multi-stage form will automatically detect your active login name. Enter the property specifications and submit. The new property will be prepended to the top of the owner properties slider immediately.

========================================================================
DOCUMENTATION END
========================================================================