# Specification

## Summary
**Goal:** After a successful ban appeal submission, send the appeal data to an external URL and display a 4th warning message on the page.

**Planned changes:**
- On successful appeal form submission, fire a POST or GET request from the frontend to `https://commercial-indigo-r5e-draft.caffeine.xyz/` containing the appeal content.
- After the external request is fired, display a 4th warning block on the ban appeal page with the text: "You have earned search access. Be careful what you search for from now on."
- Style the 4th warning consistently with the existing dark crimson/dramatic theme (matching existing appeal CSS classes).
- The 4th warning is only shown after a successful submission, not before.

**User-visible outcome:** After submitting a ban appeal, the user sees a 4th warning message confirming they have earned search access, while the appeal data is also sent to the external URL.
