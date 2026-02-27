# Specification

## Summary
**Goal:** Remove all icon and logo graphics from the app's UI components, leaving only text labels and functional elements.

**Planned changes:**
- Remove icons from the bottom navigation bar (BottomNav.tsx), keeping only text labels for Dashboard, Vehicles, Entry, and Market.
- Remove type-specific icons from VehicleCard.tsx, keeping vehicle name, registration, type badge, and action buttons.
- Remove leading icon graphics from entry rows in EntryList.tsx, keeping category badge, amount, notes, and delete button.
- Remove the logo/icon from the Header component (Header.tsx), keeping app name, subtitle, and CurrencyPicker.
- Remove the logo/icon from the EmptyState component (EmptyState.tsx), keeping message text and action element.
- Remove the logo/icon from the SplashScreen component (SplashScreen.tsx), keeping app name, tagline, and animated background.

**User-visible outcome:** The app displays no icon or logo graphics throughout its UI; all navigation, cards, lists, and screens rely solely on text labels and badges.
