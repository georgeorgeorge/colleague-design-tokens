# @colleague/design-tokens

Design tokens for the Colleague Design System — colors, typography, and fonts.

## Installation

Install directly from the GitHub repository:

```bash
npm install @colleague/design-tokens@github:your-org/colleague-design-tokens
```

Or add to your `package.json`:

```json
{
  "dependencies": {
    "@colleague/design-tokens": "github:your-org/colleague-design-tokens"
  }
}
```

## Usage

### JavaScript / TypeScript

Import color and typography tokens directly:

```typescript
import {
  BASE_TOKENS,
  SEMANTIC_TOKENS,
  TYPE_SCALE,
  FONT_WEIGHTS,
  FONT_FAMILY,
  hexToRgba,
  hexWithAlpha,
} from '@colleague/design-tokens';

// Access a specific type scale
const headlineMd = TYPE_SCALE.Headline.Medium;
console.log(headlineMd.fontSize); // "32px"
console.log(headlineMd.lhLong);   // "40px"

// Get a font weight value
const bold = FONT_WEIGHTS.Bold; // 700

// Find a base color token
const teal150 = BASE_TOKENS.find(t => t.name === 'teal-150');
console.log(teal150?.hex); // "#005640"

// Find a semantic token
const primary = SEMANTIC_TOKENS.find(t => t.name === 'primary');
console.log(primary?.hex); // "#005640"

// Convert hex + alpha to rgba
console.log(hexToRgba('#005640', 0.5)); // "rgba(0, 86, 64, 0.5)"

// Get hex with alpha channel appended
console.log(hexWithAlpha('#005640', 0.5)); // "#00564080"
```

### CSS Custom Properties

Import the CSS file to get all tokens as custom properties:

```css
@import '@colleague/design-tokens/css';
```

Or in JavaScript:

```javascript
import '@colleague/design-tokens/css';
```

Then use the variables in your styles:

```css
.heading {
  font-family: var(--font-family);
  font-weight: var(--font-weight-bold);
  font-size: var(--type-headline-lg-font-size);
  line-height: var(--type-headline-lg-line-height-long);
  letter-spacing: var(--type-headline-lg-letter-spacing-tight);
  color: var(--color-on-surface);
}

.card {
  background: var(--color-surface-container);
  border: 1px solid var(--color-outline-variant);
}

.error-banner {
  background: var(--color-error-container);
  color: var(--color-on-error-container);
}

.button-primary {
  background: var(--color-primary);
  color: var(--color-on-primary);
}
```

### Fonts

The SLondon font family is included in the package with four weights:

| Weight   | Value | File                    |
|----------|-------|-------------------------|
| Light    | 300   | `SLondon-Light.otf`     |
| Regular  | 400   | `SLondon-Regular.otf`   |
| SemiBold | 600   | `SLondon-SemiBold.otf`  |
| Bold     | 700   | `SLondon-Bold.otf`      |

The CSS file includes `@font-face` declarations that reference these files.
If you need to reference fonts manually:

```
node_modules/@colleague/design-tokens/fonts/SLondon-Regular.otf
```

## Token Reference

### Base Colors (181 tokens)

| Group          | Count |
|----------------|-------|
| Shade          | 12    |
| Red            | 13    |
| Orange         | 12    |
| Yellow         | 12    |
| Green          | 14    |
| Teal           | 12    |
| Blue           | 12    |
| Indigo         | 12    |
| Violet         | 12    |
| Pewter         | 12    |
| M&S            | 35    |
| Opacity Shade  | 8     |
| Opacity Teal   | 4     |
| Opacity Blue   | 5     |
| Opacity Red    | 4     |
| Opacity Green  | 1     |

### Semantic Colors (90+ tokens)

| Group    | Subgroups                                        |
|----------|--------------------------------------------------|
| Surfaces | Surface, Surface Bright, Surface Dark             |
| Accents  | Primary, Secondary, Tertiary                      |
| Statuses | Error, Success, Warning, Unactioned, Disabled     |
| Roles    | Info, Link, Outline, Destructive                  |
| States   | White, Black, Teal, Blue, Red, Highlighted        |

### Typography Scale

5 styles (Display, Headline, Title, Body, Label) × 3 sizes (Small, Medium, Large) with metrics for:

- Font size
- Line height (Long / Short)
- Letter spacing (Normal / Tight / Tighter / Tightest)

## TypeScript Types

The package exports the following types:

```typescript
type BaseToken = { name: string; hex: string; alpha: number; group: string }
type SemanticToken = BaseToken & { subgroup: string; baseTokenName: string; baseTokenHex: string }
type TypeStyle = "Display" | "Headline" | "Title" | "Body" | "Label"
type TypeScale = "Small" | "Medium" | "Large"
type FontWeightName = "Light" | "Regular" | "Semibold" | "Bold"
type TypeMetrics = { fontSize, lhLong, lhShort, lsNormal, lsTight, lsTighter, lsTightest }
type BaseGroup = "All" | "Shade" | "Red" | ... | "Opacity Green"
type SemanticGroup = "Surfaces" | "Accents" | "Statuses" | "Roles" | "States"
```

## License

MIT
