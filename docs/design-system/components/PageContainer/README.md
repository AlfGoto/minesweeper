# PageContainer

The shell of every content page: `components/page-container.tsx`.

"Back to game" button top-right, then the content in a white card (`border`, `radius-lg`, 16px padding, 32px on md+). Widths: `narrow` 768px, `default` 896px, `wide` 1152px. The card is what keeps text readable whatever background skin the player has.

Optional slots: `breadcrumbs` (left of "Back to game", same row) and `before` (between that row and the card). Only `/blog` and articles use them. Whether /blog may carry this banner and breadcrumb is still to be confirmed by AlfGoto (see the SEO line in `docs/design-system/README.md`).
