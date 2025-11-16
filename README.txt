
Robuxcasino v4 - updated with modal UI and sound placeholders.
Files run from a static server (python -m http.server).

Modal system: modal.js provides showModal(title,text) and hideModal().
All previous alert() calls were replaced with showModal; if page is inside an iframe, showModal must exist on parent => index.html includes modal.js so opening pages inside iframes will still call parent.showModal.

Google OAuth (how-to quick guide):
- For real Google OAuth you need a backend. Example (Node.js + Express + passport-google-oauth20):
(omitted here, but can provide on request)

