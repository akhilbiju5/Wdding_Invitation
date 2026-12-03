# Product Requirements Document (PRD)

## Animated Marriage Invitation Website

  Field          Value
  -------------- ----------------------------------------------------
  Product        Marriage invitation / wedding announcement website
  Document       `PRD.md`
  Version        1.0
  Status         Initial source of truth
  Frontend       **React.js (mandatory)**
  Backend        Not required for the MVP
  Website type   Responsive single-page website

------------------------------------------------------------------------

## 1. Product summary

Create a small, elegant, animated marriage invitation website. The
website introduces the wedding and prominently displays a live countdown
showing how much time is left until the marriage date.

The main experience is a personal introduction to the wedding: visitors
open the link, see the couple's names and a short invitation message,
and see an animated countdown to the wedding date.

This is intentionally a focused, frontend-only project. Do not turn it
into a full wedding-management application.

## 2. Product goals

1.  Announce the marriage in a beautiful and personal way.
2.  Make the couple's names and wedding date immediately visible.
3.  Display the remaining time until the wedding with a live countdown.
4.  Use tasteful animations and transitions to create a memorable
    experience.
5.  Work well on mobile, tablet, and desktop screens.
6.  Keep the implementation simple, maintainable, and easy to customize.

## 3. Target audience

Friends, relatives, and invited guests who receive and open the wedding
invitation link. The website must be easy to understand and use,
including for visitors who are not technically experienced.

## 4. Scope

### 4.1 MVP features --- required

-   A single-page marriage invitation website.
-   Couple names / wedding title.
-   A short welcome or invitation introduction.
-   Wedding date and, if supplied, wedding time.
-   A live countdown showing:
    -   Days
    -   Hours
    -   Minutes
    -   Seconds
-   Animated presentation of the countdown and page content.
-   A short closing invitation message.
-   Responsive layout for mobile, tablet, and desktop.
-   A clear, attractive visual design suitable for a marriage
    invitation.

### 4.2 Optional features --- only implement if approved or configured

-   Wedding venue and address.
-   "View location" link to Google Maps.
-   Couple photograph or background image.
-   Decorative music toggle.
-   Additional wedding details.

Do not assume these optional features are required. Do not add them just
because they are common on wedding websites.

### 4.3 Explicitly out of scope

Unless the product owner later requests them, do not build:

-   Backend or database.
-   User accounts or authentication.
-   Admin dashboard or content-management system.
-   RSVP submission or guest management.
-   Payment, gift registry, or online booking.
-   Multiple event-management workflows.
-   Email or SMS notifications.

## 5. User experience and page structure

The MVP should be one cohesive page. The recommended content order is:

1.  **Opening / hero section**
    -   A short wedding announcement such as "We're getting married".
    -   Couple names, presented as the main visual focus.
    -   A short personal invitation line.
2.  **Wedding date**
    -   Clearly formatted date.
    -   Wedding time only when provided.
3.  **Countdown section**
    -   Heading such as "Counting down to our special day".
    -   Four clearly labelled values: Days, Hours, Minutes, Seconds.
    -   Values update automatically every second.
4.  **Closing section**
    -   A warm invitation to celebrate together.
    -   Optional venue details only if supplied.

The page may use a different visual arrangement if it improves the
experience, but all required information must remain easy to find.

## 6. Countdown requirements

The countdown is the key interactive feature.

### 6.1 Behaviour

-   Calculate the remaining time from a single configured wedding date
    and time.
-   Update the display every second.
-   Display days, hours, minutes, and seconds separately.
-   Use the visitor's browser to run the countdown; no server is needed.
-   Use one clearly defined timezone for the wedding date. Do not
    silently interpret a date in an unintended timezone.
-   Keep the target date in one central configuration location so it can
    be changed without editing multiple components.

### 6.2 When the target time is reached

-   Never show negative countdown values.
-   At zero, stop the countdown and show a completed state, for example:
    "The day is here!".
-   If the wedding date is in the past, show a completed message such as
    "We are married!" rather than a negative timer.

### 6.3 Date configuration

Use placeholder values until the product owner supplies the real
details:

-   Couple names: `[Name 1]` and `[Name 2]`
-   Wedding date: `[YYYY-MM-DD]`
-   Wedding time: `[HH:MM]`
-   Timezone: `[IANA timezone, e.g. Asia/Kolkata]`

Do not invent real names, dates, times, or venue details. Make the
placeholders easy to replace.

## 7. Animation and visual design

The site should feel elegant, romantic, and celebratory. Animation
should support the invitation, not compete with it.

Suggested animation treatments:

-   Gentle fade-in or slide-up when the hero content first appears.
-   Subtle entrance animation for the countdown blocks.
-   Smooth transitions when countdown numbers change, if implemented
    without distracting flicker.
-   Light decorative motion in the background, if it does not affect
    readability or performance.
-   Smooth scrolling if the page contains multiple sections.

Requirements:

-   Prefer CSS transitions/keyframes for simple effects.
-   Use a React-compatible animation library only if it adds clear
    value; do not add dependencies unnecessarily.
-   Respect `prefers-reduced-motion`. Visitors who request reduced
    motion must still be able to read and use the page.
-   Avoid excessive parallax, flashing, rapid movement, or animations
    that delay access to important information.
-   Do not make the countdown dependent on an animation library.

## 8. Technology requirements

### Mandatory

-   **React.js** must be used for the frontend.
-   Use JavaScript unless the product owner explicitly approves
    TypeScript.
-   Use reusable React components.
-   Use React state/effects appropriately for the live countdown.
-   Use CSS for layout, responsiveness, and styling.

### Suggested project setup

-   Vite + React.
-   Standard CSS or CSS Modules.
-   Optional icon or animation library only when justified.

### Not required for MVP

-   Node.js/Express backend.
-   MongoDB or any other database.
-   Authentication.
-   API integration.

Do not introduce a backend or database for static invitation content and
a browser-based countdown.

## 9. Suggested component structure

The exact structure may evolve, but keep components small and
understandable.

``` text
src/
  components/
    Hero.jsx
    WeddingDate.jsx
    Countdown.jsx
    ClosingMessage.jsx
  config/
    weddingDetails.js
  App.jsx
  main.jsx
  styles/
    global.css
    App.css
```

`weddingDetails.js` should be the single source for editable wedding
content, for example:

``` js
const weddingDetails = {
  partnerOne: "[Name 1]",
  partnerTwo: "[Name 2]",
  weddingDate: "[YYYY-MM-DD]",
  weddingTime: "[HH:MM]",
  timeZone: "Asia/Kolkata"
};

export default weddingDetails;
```

The implementation must use a valid date/time representation before
running the countdown. Placeholder strings must not be treated as a real
target date.

## 10. Functional requirements

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-01                   Render a single-page    Must
                          marriage invitation     

  FR-02                   Display both partner    Must
                          names                   

  FR-03                   Display the configured  Must
                          wedding date            

  FR-04                   Show days, hours,       Must
                          minutes, and seconds    
                          remaining               

  FR-05                   Update countdown once   Must
                          per second              

  FR-06                   Stop at zero and show a Must
                          completed message       

  FR-07                   Keep wedding details in Must
                          one central             
                          configuration file      

  FR-08                   Provide tasteful        Must
                          entrance / transition   
                          animations              

  FR-09                   Support mobile, tablet, Must
                          and desktop layouts     

  FR-10                   Respect reduced-motion  Must
                          preferences             

  FR-11                   Display venue and map   Optional
                          link                    

  FR-12                   Display couple image or Optional
                          decorative photography  
  -----------------------------------------------------------------------

## 11. Non-functional requirements

### Performance

-   Keep the site lightweight and fast to load.
-   Avoid unnecessary dependencies and large assets.
-   Optimize images before using them.
-   Avoid animations that cause layout shifts or poor scrolling
    performance.

### Responsive design

-   No horizontal overflow at common mobile widths.
-   Countdown values must remain readable on small screens.
-   Text, spacing, and decorative elements should adapt to screen size.

### Accessibility

-   Use semantic HTML landmarks and heading order.
-   Maintain sufficient text/background contrast.
-   Give meaningful images appropriate alternative text; mark purely
    decorative images as decorative.
-   Do not communicate countdown values through animation or colour
    alone.
-   Ensure the page remains understandable with reduced motion enabled.

### Maintainability

-   Keep wedding content separate from presentation logic.
-   Use clear component names and straightforward code.
-   Avoid duplicated wedding date values.
-   Do not add abstractions that are unnecessary for this small
    application.

## 12. Error and edge-case handling

-   If the wedding date has not been configured, show a clear
    development placeholder or hide the countdown; do not display `NaN`,
    `Infinity`, or misleading values.
-   Validate the configured date and time.
-   If the target date has passed, show the completed state.
-   Clean up the countdown interval when the React component unmounts.
-   Avoid creating multiple active intervals after React re-renders.
-   Ensure the timer remains correct if a browser tab is temporarily
    inactive; calculate remaining time from the target timestamp rather
    than decrementing a counter blindly.

## 13. Acceptance criteria

The MVP is complete when all of the following are true:

-   [ ] The project runs as a React application.
-   [ ] The invitation page displays the couple names and wedding
    introduction.
-   [ ] The wedding date is visible and comes from the central
    configuration.
-   [ ] The countdown displays days, hours, minutes, and seconds.
-   [ ] Countdown values update every second.
-   [ ] The countdown never displays negative values.
-   [ ] A completed message appears when the target date/time is reached
    or has passed.
-   [ ] Invalid or missing date configuration does not produce broken
    numeric output.
-   [ ] The timer interval is cleaned up correctly.
-   [ ] The layout works on mobile, tablet, and desktop.
-   [ ] Animations are subtle and do not obstruct content.
-   [ ] Reduced-motion preferences are respected.
-   [ ] No backend, database, login, or unrequested features have been
    added.

## 14. Instructions for the coding agent

This PRD is the product source of truth.

1.  Read this entire document before making code changes.
2.  Implement only the required MVP scope unless the product owner
    explicitly approves a change.
3.  Do not invent wedding details. Keep unknown values as clearly marked
    placeholders.
4.  React.js is mandatory. Do not replace it with plain HTML, another
    framework, or a static-site-only implementation.
5.  Keep the wedding details configurable in one place.
6.  Keep the countdown calculation accurate and independent of visual
    animation.
7.  Prefer simple, readable code over unnecessary architecture or
    dependencies.
8.  Do not add a backend, database, authentication, RSVP, or admin panel
    without explicit approval.
9.  If a requirement is genuinely ambiguous and affects implementation,
    ask the product owner instead of guessing.
10. Update this PRD when an approved product decision changes scope or
    behaviour. Do not silently contradict it.
11. Before declaring the work complete, run the available build/lint
    checks and verify the acceptance criteria. Report any checks that
    could not be run.

## 15. Open decisions

These details have not yet been provided. Keep them configurable and do
not block initial scaffolding:

-   Couple names.
-   Wedding date.
-   Wedding time.
-   Confirmed timezone (suggested default for this project:
    `Asia/Kolkata`, subject to confirmation).
-   Preferred visual theme, colours, and typography.
-   Whether to include a couple photograph.
-   Whether to include venue details and a map link.
-   Whether to include background music.

The coding agent may build the page structure and countdown using
placeholders while these decisions are pending. It must not fabricate
the missing information.

------------------------------------------------------------------------

**End of PRD**

## 16. Decisions log (product owner input)

- Names: Dr Arsha Vinod and Harun. Date: 2026-12-28 (Monday).
- Venue: "Bride’s residence" (text only, no map link).
- Wedding time: not supplied; countdown targets 00:00 on the date until provided.
- Timezone: Asia/Kolkata assumed, pending confirmation.
- Animated couple illustration requested (decorative, FR-12). Theme: deep green, gold, rose.
