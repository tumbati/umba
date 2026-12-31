# Umba UI — Design & Restyling Instructions

You are working on **Umba**, Tumbati's open-source, source-first UI component system.

Umba is inspired by the philosophy of **shadcn/ui** and the visual polish of **Cloudflare's Kumo UI**, combined with the refined motion and interaction principles commonly found in Apple's interfaces.

The goal is **not to copy Cloudflare/Kumo or Apple**. Use them only as visual and interaction inspiration. Umba must have its own recognizable design language.

---

## 1. Core Philosophy

Umba follows the shadcn/ui model:

- Components are copied into the user's project.
- Components remain fully editable by the developer.
- No runtime dependency on a central Umba component package.
- Components should be composable and transparent.
- Prefer small, understandable React components.
- Avoid unnecessary abstractions.
- Preserve accessibility.
- Preserve keyboard navigation.
- Preserve semantic HTML.
- Preserve the existing shadcn/Radix architecture wherever practical.

The developer should feel that they **own the source code**.

---

# 2. Starting Point

The repository already contains the shadcn/ui components.

Your task is to **restyle and refine the existing components**, not rebuild the entire component library from scratch.

Before modifying a component:

1. Understand its existing API.
2. Understand its accessibility behavior.
3. Understand its Radix dependencies.
4. Understand its variants.
5. Preserve its public API unless there is a compelling reason to improve it.
6. Preserve functionality.
7. Modify the visual system and interaction design.

Do not blindly replace working shadcn components.

---

# 3. Visual Direction

Umba should feel:

- Clean
- Premium
- Calm
- Precise
- Modern
- Technical
- Friendly
- Minimal
- Responsive
- Sophisticated

Avoid:

- Generic SaaS aesthetics
- Excessive gradients
- Excessive rounded cards
- Heavy glassmorphism
- Excessive shadows
- Neon colors
- Excessive animations
- Overly playful interfaces
- Visual clutter

The interface should feel **quiet and intentional**.

Think:

> "Everything is where it should be."

---

# 4. Inspiration

Use the following as conceptual references:

### shadcn/ui

Take inspiration from:

- Source ownership
- Composability
- Tailwind architecture
- Radix primitives
- Simple APIs
- Developer experience

### Cloudflare Kumo

Take inspiration from:

- Strong design-system consistency
- Clean typography
- Technical/product-oriented aesthetics
- Compact but comfortable controls
- Excellent spacing
- Strong hierarchy
- Professional dashboards
- Consistent component anatomy
- Subtle borders
- Restrained color usage

Do NOT reproduce Cloudflare's exact:

- Colors
- Logos
- Icons
- Component styling
- Brand identity
- Layouts
- Copy
- Illustrations

### Apple

Take inspiration from:

- Motion
- Physicality
- Responsiveness
- Spatial transitions
- Spring-like movement
- Focus states
- Layering
- Depth
- Gesture-like interactions
- Subtle feedback

Do NOT imitate Apple's branding or proprietary visual assets.

---

# 5. Umba Brand

Umba belongs to **Tumbati**.

Primary Tumbati brand color:

```text
#42C26A
```

Core dark:

```text
#0A0A0A
```

Core light:

```text
#FAFAFA
```

Use the green as an accent rather than flooding the interface with green.

The majority of the interface should remain neutral.

Green should communicate:

- Primary actions
- Success
- Active states
- Focus where appropriate
- Brand identity

Avoid making every button, border, icon, and highlight green.

---

# 6. Design Tokens

Create a centralized token system.

Tokens should cover:

- Colors
- Backgrounds
- Foregrounds
- Borders
- Muted colors
- Primary
- Secondary
- Destructive
- Success
- Warning
- Info
- Radius
- Shadows
- Typography
- Spacing
- Motion
- Focus rings

Prefer semantic tokens:

```text
--background
--foreground
--card
--card-foreground
--popover
--popover-foreground
--primary
--primary-foreground
--secondary
--secondary-foreground
--muted
--muted-foreground
--accent
--accent-foreground
--destructive
--border
--input
--ring
```

Do not hard-code colors repeatedly inside individual components.

---

# 7. Typography

Typography should be highly readable and restrained.

Prioritize:

- Clear hierarchy
- Comfortable line height
- Strong readability
- Slightly tighter headings
- Appropriate font weights
- Consistent text sizes

Avoid excessive font-weight changes.

Use typography to establish hierarchy rather than relying on cards, borders, and shadows.

---

# 8. Borders and Surfaces

Prefer subtle separation over heavy shadows.

Use:

- Thin borders
- Low-contrast separators
- Subtle surface differences
- Small elevation changes

Avoid:

```text
huge shadows
thick borders
heavy gradients
excessive floating cards
```

An Umba interface should remain visually clean even when many components are visible simultaneously.

---

# 9. Border Radius

Use a coherent radius scale.

For example:

```text
xs
sm
md
lg
xl
```

Do not make everything extremely rounded.

Buttons, inputs, cards, dialogs, and menus should have related but contextually appropriate radii.

The UI should feel **soft but not bubbly**.

---

# 10. Animation Philosophy

Animation is a major part of Umba.

Animations should feel:

- Natural
- Responsive
- Fast
- Physical
- Purposeful
- Subtle

Never animate something simply because you can.

Every animation should communicate:

- State change
- Spatial relationship
- Hierarchy
- Feedback
- Continuity

---

# 11. Apple-Inspired Motion

Use spring-like motion where appropriate.

Examples:

### Buttons

Subtle:

```text
hover → slight visual lift
press → slight scale/compression
release → spring back
```

Do not exaggerate the scale.

### Dialogs

Instead of appearing instantly:

```text
opacity: 0 → 1
scale: 0.96 → 1
translateY: small → 0
```

Use a subtle spring or ease-out.

### Dropdowns

Use:

```text
opacity
scale
translateY
```

with a short duration.

### Tabs

Use smooth movement for active indicators.

### Tooltips

Appear quickly but gracefully.

### Accordion

Animate height and opacity naturally.

### Toasts

Use spatial movement rather than simply fading.

---

# 12. Motion Timing

Create centralized motion tokens.

Example:

```css
--duration-fast: 120ms;
--duration-normal: 180ms;
--duration-slow: 280ms;
```

Use different easing curves depending on interaction.

Prefer modern easing/spring behavior rather than everything using the same linear/ease curve.

Do not make normal UI interactions feel slow.

---

# 13. Reduced Motion

Accessibility is mandatory.

Respect:

```css
prefers-reduced-motion
```

When reduced motion is enabled:

- Remove unnecessary transforms
- Reduce animation duration
- Avoid large movement
- Preserve functional state transitions

Motion must never prevent accessibility.

---

# 14. Micro-interactions

Add subtle feedback to interactive components.

Examples:

### Button

```text
hover
→ subtle background change

press
→ subtle compression

focus
→ elegant focus ring
```

### Checkbox

Use a subtle check animation.

### Switch

Use smooth thumb movement.

### Input

Use subtle focus transitions.

### Select

Use a smooth menu transition.

### Tabs

Use a smooth active indicator.

### Toast

Use entrance and exit movement.

### Progress

Use smooth progress transitions.

Micro-interactions should be **felt rather than noticed**.

---

# 15. Component Quality

Every component should be:

- Accessible
- Keyboard friendly
- Responsive
- Dark-mode compatible
- TypeScript-safe
- Composable
- Consistent with Umba tokens
- Visually polished

Avoid component-specific hacks when a reusable token or primitive would solve the problem.

---

# 16. Dark Mode

Dark mode should not simply be:

```text
background = black
text = white
```

Create a carefully balanced dark surface hierarchy.

Example conceptual layers:

```text
background
surface
elevated surface
popover
border
muted surface
```

Use subtle differences between surfaces.

Avoid pure black everywhere.

Umba dark mode should feel closer to a carefully designed professional application than a developer terminal theme.

---

# 17. Component Anatomy

Every component should have a predictable visual anatomy.

For example:

```text
Button
├── icon
├── label
└── loading state
```

```text
Card
├── header
├── content
└── footer
```

```text
Dialog
├── overlay
├── content
│   ├── header
│   ├── body
│   └── footer
```

Spacing and alignment should feel systematic.

---

# 18. Icons

Use a consistent icon system.

Icons should:

- Have consistent stroke weight
- Align optically
- Use predictable dimensions
- Never dominate text
- Have appropriate spacing

Do not mix unrelated icon styles.

---

# 19. Loading States

Prefer skeletons and meaningful transitions over abrupt loading states.

Examples:

```text
Loading
→ skeleton

Action in progress
→ button spinner + preserved label where appropriate

Data transition
→ preserve layout rather than causing layout jumps
```

Avoid unnecessary spinners everywhere.

---

# 20. Empty States

Empty states should be useful, not decorative.

Include:

- Clear explanation
- Appropriate icon/illustration
- Primary action where appropriate
- Secondary action if useful

Avoid huge illustrations that consume most of the viewport.

---

# 21. Forms

Forms should feel extremely polished.

Pay particular attention to:

- Label alignment
- Input height
- Focus states
- Validation
- Error messages
- Help text
- Disabled states
- Loading states
- Keyboard navigation

Error states should be clear without becoming visually aggressive.

---

# 22. Tables

Tables are important for Tumbati products.

Design tables for real applications containing large datasets.

Prioritize:

- Dense but readable rows
- Sticky headers where appropriate
- Hover states
- Selection
- Pagination
- Sorting
- Filtering
- Responsive behavior
- Empty states
- Loading states

Do not turn every table into a collection of oversized cards.

---

# 23. Dashboards

Umba should work particularly well for:

- Healthcare systems
- Administration systems
- Financial systems
- SaaS applications
- Data-heavy applications
- Internal tools

The design system should support both:

```text
marketing UI
```

and:

```text
complex enterprise application UI
```

without requiring a completely different design language.

---

# 24. Responsive Design

Components must work across:

```text
mobile
tablet
desktop
large desktop
```

Do not simply shrink desktop components.

Think about:

- Touch targets
- Content priority
- Layout changes
- Navigation
- Overflow
- Tables
- Dialogs
- Sidebars

---

# 25. Code Quality

Prefer:

```tsx
const Button = ...
```

over excessive abstraction.

Keep components readable.

Avoid:

- Huge component files when decomposition makes sense
- Over-engineered hooks
- Unnecessary context
- Excessive prop drilling
- Duplicate styles
- Hard-coded magic numbers

Use existing project conventions wherever possible.

---

# 26. Do Not Break Existing APIs

When restyling a shadcn component:

**Preserve existing functionality first.**

If the component currently supports:

```tsx
<Button variant="destructive" size="sm">
```

that should continue working.

Visual improvements must not accidentally remove:

- Variants
- Sizes
- Accessibility
- Keyboard behavior
- Radix behavior
- Event handling
- Ref forwarding
- TypeScript types

---

# 27. Umba Should Feel Like One System

When looking at:

```text
Button
Input
Select
Dialog
Dropdown
Tabs
Card
Table
Toast
Tooltip
```

they should obviously feel like they belong to the same design system.

They should share:

- Typography
- Radius
- Spacing
- Borders
- Focus treatment
- Motion
- Colors
- Interaction principles

Consistency is more important than making every component individually flashy.

---

# 28. Avoid Over-Design

A common mistake is adding too much visual treatment.

Do NOT automatically add:

- Gradients
- Glass effects
- Huge shadows
- Decorative backgrounds
- Excessive animations
- Floating elements
- Excessive rounded corners
- Giant typography

When uncertain:

**Choose the simpler option.**

Umba should look expensive because of **precision**, not because of decoration.

---

# 29. Component Development Process

For every component:

### Step 1

Inspect the current implementation.

### Step 2

Identify its current API and behavior.

### Step 3

Identify opportunities for visual improvement.

### Step 4

Apply Umba design tokens.

### Step 5

Add subtle interaction states.

### Step 6

Add appropriate motion.

### Step 7

Test keyboard interaction.

### Step 8

Test dark mode.

### Step 9

Test responsive behavior.

### Step 10

Check for consistency with other Umba components.

---

# 30. Documentation

Every component should have:

- Description
- Installation command
- Usage example
- Variants
- Sizes
- States
- Accessibility notes
- Animation behavior where relevant

Example:

```bash
npx umba add button
```

Usage:

```tsx
<Button>Continue</Button>
```

---

# 31. CLI Philosophy

Umba is source-first.

The expected workflow is:

```bash
npx umba init
```

then:

```bash
npx umba add button
```

or:

```bash
npx umba add button card dialog
```

The CLI should copy source code into the user's project.

The user should be able to modify the generated component freely.

---

# 32. Final Design Principle

When making a design decision, prioritize in this order:

1. Accessibility
2. Usability
3. Consistency
4. Performance
5. Responsiveness
6. Motion
7. Visual polish

Never sacrifice usability for visual effects.

---

# Umba's Personality

The final result should feel like:

**shadcn's ownership + Cloudflare's system thinking + Apple's interaction polish + Tumbati's identity.**

Not a clone of any of them.

The goal is for someone to see an Umba interface and eventually recognize:

> "That looks like Umba."

Before implementing major changes, inspect the existing project structure and establish the current styling architecture. Then implement the design system incrementally, starting with tokens and foundational components before moving to complex components.