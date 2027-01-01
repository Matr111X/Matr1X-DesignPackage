# Apple HIG — layout
Official source reviewed 2027-01-01: https://developer.apple.com/design/human-interface-guidelines/layout
User-provided Markdown entry (try; exact endpoint not independently validated): https://developer.apple.com/design/human-interface-guidelines/layout.md

## Official guidance, paraphrased
- Rank content by importance and reveal complexity progressively.
- Adapt to available horizontal/vertical size classes, resized windows, safe regions, localization and Dynamic Type rather than assuming device names determine layout.
- Respect system margins/guides to avoid hardware and system chrome obscuring controls.
- Keep core capabilities available as dimensions change. Preview extreme layouts and text sizes.

## Package application
Use SwiftUI/Auto Layout and native adaptation in Apple-native projects; a web interpretation uses flexible layout and safe-area insets where supported. Test long labels and larger text; don't assign universal numeric Apple tokens. Prefer familiar navigation, not a replica of another app.
