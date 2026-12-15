# Design System & Aesthetic Rules (`ΛΛROHΛN` · Race Prep)

## Color Palette & Surface System
- **Preserve the Vivid Pine design system tokens across all components; never invent ad-hoc palettes.** <!-- 2026-12-15: "Don't change the colors and everything, just change the logos and the content text as hyrox event" / "Use our existing design system for all colours, type, spacing, cards, buttons and other components. Do not create new styles." -->
  Why: Maintaining unified canvas (`#ECEEF2`), glass/solid card surfaces, ink hierarchy (`#15161A`, `#45474D`, `#555860`), and dark footer (`#1E1E20`) preserves visual coherence.
- **Keep card action buttons dark primary (`#15161A`) or clean white secondary outlined pills; never fill card buttons with red.** <!-- 2026-12-15: "Remove the red color from the button all card" -->
  Why: Red (`#D0342C`) belongs strictly to geographic map pins and map indicators rather than competing with primary dark CTAs (*inferred*).
- **Use light design-system cards (`.ds-card`) for Races and Gyms instead of dark inverse cards.** <!-- 2026-12-15: "chnage the card of races and gym go with design system card for that - dont used the dark card" -->
  Why: Keeps all three discovery sections visually consistent on the light canvas without heavy dark blocks competing with the hero (*inferred*).

## Typography & Card Hierarchy
- **Lead each session card with a prominent title above the venue and media, and keep price text secondary and tabular below.** <!-- 2026-12-15: "remove found on things , DO as this card , remeber title is big text size then price text" -->
  Why: Athletes scan event titles and venues first before checking cost and booking links (*inferred*).
- **Never render source attribution lines ("Found on ...") inside listing cards, never display `"Booking open"` on Gym cards, and omit any empty optional fields cleanly.** <!-- 2026-12-15: "remove found on things" / "Hide any empty field. Never invent values." / "Gym cards never show 'Booking open'." -->
  Why: Keeps cards uncluttered, avoids invented fallback text, and keeps attribution grouped in the footer (*inferred*).
- **Keep external booking and venue links opening in a new tab (`target="_blank" rel="noopener noreferrer"`).** <!-- 2026-12-15: "Booking and visit links open in a new tab." -->
  Why: Race Prep aggregates external listings so visitors return cleanly to their filtered search (*inferred*).

## Hero & Carousel
- **Use a full-bleed dark-scrim photography hero with a centered display headline, narrow centered search bar (`event` + `location`), and bottom-right dot indicators with a pause button.** <!-- 2026-12-15: "Can u increase the font size 84 or 80 px and add image carosal on that ... IS possible if I used full image in hero section not container" / "reduce width of search in hero section , increase the height of hero section add more top padding and bottom padding in hero context 2. add small dots of carosal in bottom right section with pause button" -->
  Why: Creates a calm atmospheric focal point while keeping event search central and user-controllable (*inferred*).
- **Hide hero summary stat tiles on mobile (`<= 640px`) and soften center backdrop contrast behind hero text.** <!-- 2026-12-15: "in mobile remove the 3 cards and add more image on craosal also add some blur in cneter for better text view" -->
  Why: Keeps mobile viewports focused on the headline and search controls above the fold without stat clutter (*inferred*).

## Layout, Spacing & Mobile Behaviour
- **Keep List view as vertical cards and Map view as horizontal cards paired with the sticky map (`24px` gutter on desktop, `List / Map` toggle on mobile).** <!-- 2026-12-15: "like Mobile we also need a section to list and map in web. In the list you show the vertical cards and in the map section show the horizontal card and the map." -->
  Why: Horizontal cards maximize vertical scan density alongside the map while multi-column vertical cards fit full-width browsing (*inferred*).
- **Enforce consistent spacing tokens: `16px` (`--spacing-4`) card gaps on mobile and `24px` (`--spacing-6`) on desktop across both List and Map views, `20px–24px` inner card padding, and `48px–64px` section gaps with more breathing room above section headings than below.** <!-- 2026-12-15: "Card gap: 16px on mobile, 24px on desktop, the same in list and map view. Card inner padding: 20 to 24px, with clear space between title, details and the price and button row. Section gaps: 48 to 64px, with more space above a heading than below it." -->
  Why: Prevents cramped cards on mobile and clarifies which heading owns which group of cards (*inferred*).
- **Preserve native scrolling, restrict `overscroll-behavior: none` to the map canvas and bottom sheet, and support subtle once-only below-fold reveals without hiding initial above-fold or filter-updated content.** <!-- 2026-12-15: "Limit overscroll-behavior: none to the map and bottom sheet, so pull to refresh works on the page." / "Use native scrolling. Do not add a smooth-scroll library or hijack the scroll... Reveal on scroll... Play it once per element... Do not animate cards that are already on screen at load, or cards that appear after changing a city filter." -->
  Why: Native scroll, pull-to-refresh, and instant filter switches feel responsive on phones (*inferred*).
