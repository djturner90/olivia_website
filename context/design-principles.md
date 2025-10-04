Design Principles & Style Guide: Oliva Turner Creative Portfolio
This document provides a complete set of design, style, and content specifications for the development of a creative portfolio website for the artist Oliva Turner. It should be considered the single source of truth for all front-end design and development decisions. 


I. Core Design Philosophy
This section establishes the foundational design principles that will guide all subsequent decisions. The aesthetic will be a sophisticated fusion of the structural integrity and minimalist confidence of 

buildinamsterdam.com with refined, personality-driven microinteractions. 


[x] 

Principle 1: Confidence through Clarity: The site's structure, layout, and typography will be clear, consistent, and intuitive. This sense of clarity builds user trust and conveys a high degree of professionalism, allowing the artwork to command attention without distraction. 


[x] 

Principle 2: Delight through Detail: The site's unique personality will emerge from subtle, purposeful, and performant animations and microinteractions. These details enhance usability by providing clear visual feedback and creating a sense of refined craftsmanship. 



[x] 

Principle 3: Content-First, Always: The design must serve the art. Every component and layout will be designed to optimally showcase 2D artwork, 3D sculptures, and fashion design. The website is the gallery, meticulously designed to be the perfect, unobtrusive frame for the work it contains. 



[x] Accessibility (WCAG AA+): Design for inclusivity. Ensure sufficient color contrast, keyboard navigability, screen reader compatibility, and respect for prefers-reduced-motion.

II. Design System Foundation (Tokens)
This section defines the atomic elements of the design system. These tokens are the single source of truth for all styling. 


[x] Define a Color Palette:

[x] The palette is minimalist and largely monochromatic to create a sophisticated, gallery-like environment that ensures the artwork remains the focal point. A single warm accent color provides clear affordances for interactive elements. 


[x] Palette Definition:
| Name | Role | HEX | RGB | Use Case |
| :--- | :--- | :--- | :--- | :--- |
| White | surface-primary | #FFFFFF | rgb(255, 255, 255) | Primary page background, card backgrounds.  |


| Off-White | surface-secondary | #F8F8F8 | rgb(248, 248, 248) | Subtle backgrounds for secondary sections.  |


| Light Grey | border-subtle | #EAEAEA | rgb(234, 234, 234) | Subtle borders, dividers.  |


| Medium Grey | text-secondary | #888888 | rgb(136, 136, 136) | Secondary text, captions, metadata.  |


| Near Black | text-primary | #111111 | rgb(17, 17, 17) | Primary text, headings.  |


| Accent | interactive-primary | #CDA174 | rgb(205, 161, 116) | Links, button hover effects, focus indicators.  |


| Success | system-success | #28A745 | rgb(40, 167, 69) | Form validation success state.  |


| Error | system-error | #DC3545 | rgb(220, 53, 69) | Form validation error state.  |

[x] Establish a Typographic Scale:

[x] Primary Font Family: Graphik. It is clean, geometric, and highly readable. 

[x] 

Fallback Font Family: If Graphik is unavailable, use Inter or Manrope. 

[x] 

Hierarchy: Hierarchy is achieved through variations in weight and size within the single font family. Headings use 

Semibold, body text uses Regular. 

[x] 

Modular Scale: A modular type scale (1.250 ratio) is used for harmonic sizing. All line-heights are multiples of 4px to align with the vertical rhythm. 


[x] Type Scale Definition:
| Element | Font Family | Weight | Size (rem) | Size (px) | Line Height (px) | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| h1 | Graphik | Semibold | 3.052rem | 48.83px | 56px | -1.5% |
| h2 | Graphik | Semibold | 2.441rem | 39.06px | 48px | -1% |
| h3 | Graphik | Medium | 1.953rem | 31.25px | 40px | 0% |
| h4 | Graphik | Medium | 1.563rem | 25.00px | 32px | 0% |
| p (Body) | Graphik | Regular | 1.0rem | 16.00px | 24px | +0.5% |
| small (Caption) | Graphik | Regular | 0.8rem | 12.80px | 20px | +1% |


[x] Define Spacing Units:

[x] 

Base System: A strict 8-point grid system is foundational to the layout. All margins, padding, and spatial relationships will use multiples of 8px. 


[x] 

Half Unit: A 4px half-unit is permissible for fine-tuning small elements (e.g., icon-to-text spacing). 

[x] Spacing Scale Definition:
| Token | Value (px) | Use Case |
| :--- | :--- | :--- |
| space-xxs | 4px | Spacing between an icon and its label.  |


| space-xs | 8px | Smallest component padding, small gaps.  |


| space-sm | 16px | Padding within components like buttons; gap between related elements.  |


| space-md | 24px | Gaps between list items; paragraph spacing.  |


| space-lg | 32px | Padding within larger cards; gap between distinct UI elements.  |


| space-xl | 48px | Gap between major content sections.  |


| space-xxl | 64px | Large padding for page sections; defines vertical space between major page blocks.  |

[x] Iconography:

[x] 

Style: Icons will be minimalist, line-based, with a consistent stroke weight of 1.5px. 

[x] 

Library: Source icons from a professional library like Feather Icons or Phosphor Icons. 

[x] 

Format: All icons must be implemented as SVGs. 

[x] 

Sizing: Icon dimensions must be multiples of 8 (e.g., 16x16px, 24x24px). 

III. Layout & Grid System
This section defines the responsive scaffolding for all page layouts. 

[x] Responsive Grid Definition:

[x] The website is built on a responsive 12-column grid system to ensure flexibility and structure. 

[x] 

Desktop (1440px+): 12 columns, 80px outer margins, 24px gutter. 

[x] 

Tablet (768px - 1439px): 8 columns, 40px outer margins, 24px gutter. 

[x] 

Mobile (320px - 767px): 4 columns, 24px outer margins, 16px gutter. 

[x] Page Composition:

[x] 

Homepage: An immersive, full-screen "hero" section with minimal navigation to create immediate visual impact. Curated project highlights are revealed on scroll. 


[x] 

Gallery / Work Page: A flexible, asymmetrical grid layout with generous whitespace to display project thumbnails. Will include a simple filtering mechanism by category. 


[x] 

Project Detail Page: A structured, single-column or "manuscript" layout to prioritize narrative flow and readability for project stories. 


[x] 

About / Contact Page: An elegant and simple layout featuring a professional portrait, artist bio, and a clean contact form. 

IV. Interaction & Motion Design
Animations will be subtle, purposeful, and performant to enhance the user experience. All animations must respect the 

prefers-reduced-motion accessibility setting. 

[x] Microinteractions:

[x] Button/Link Hover: Smoothly transition color to interactive-primary and translate upward by 2px. Duration: 200ms, ease-out. 

[x] 

Project Thumbnail Hover: Image scales up slightly (1.03), and a semi-transparent overlay with the project title fades in. Duration: 300ms, ease-in-out. 


[x] 

Form Input Focus: The field's bottom border color transitions to interactive-primary. 

[x] Page Transitions:

[x] A simple, elegant cross-fade transition will be used between pages. The outgoing content fades out (opacity 1 to 0) as the incoming content fades in (opacity 0 to 1). Total duration: 400ms. 



[x] Scroll-Triggered Animations:

[x] Content elements will animate into view as the user scrolls. 

[x] 

Animation: Fade in (opacity 0 to 1) and translate up (translateY(20px) to translateY(0px)). Duration: 600ms, 

cubic-bezier(0.25, 0.46, 0.45, 0.94) easing. 

V. Component Library
This section provides detailed specifications for all reusable UI components. 

[x] Buttons:

[x] Primary Button State Table:
| State | Background Color | Border | Text Color | Box Shadow |
| :--- | :--- | :--- | :--- | :--- |
| Default | text-primary (#111111) | none | surface-primary (#FFFFFF) | none |
| Hover | interactive-primary (#CDA174) | none | surface-primary (#FFFFFF) | 0 4px 8px rgba(0,0,0,0.1) |
| Pressed | interactive-primary (#CDA174) | none | surface-primary (#FFFFFF) | 0 2px 4px rgba(0,0,0,0.2) |
| Disabled | border-subtle (#EAEAEA) | none | text-secondary (#888888) | none |


[x] Navigation Elements:

[x] 

Header: Sticky to the top. Transparent on load, transitions to a solid 

surface-primary background with a subtle shadow on scroll. 

[x] 

Footer: Simple and unobtrusive, containing social links and copyright notice. 

[x] 

Mobile Menu: Collapses to a hamburger icon below 768px. Tapping it triggers a full-screen overlay menu. 


[x] Media Containers:

[x] 

Project Cards: A container holding a project thumbnail. The project title is revealed on hover. 


[x] 

Lightboxes: Clicking an image in a project opens it in a full-screen lightbox with a dark, semi-transparent overlay (rgba(17, 17, 17, 0.8)). 

[x] Form Elements:

[x] 

Style: Minimalist design with a bottom border only to reduce visual noise. 

[x] Form Field State Table:
| State | Background Color | Border Color | Label Color |
| :--- | :--- | :--- | :--- |
| Default | transparent | border-subtle | text-secondary |
| Focus | transparent | interactive-primary | interactive-primary |
| Filled | transparent | border-subtle | text-secondary |
| Error | transparent | system-error | system-error |
| Disabled | surface-secondary | border-subtle | text-secondary |


VI. Content Display Guidelines
This section provides specific instructions for presenting Oliva Turner's diverse work. The system must support distinct layout philosophies for each category. 


[x] Showcasing 2D Artwork (Paintings, Drawings):

[x] 

Image Quality: Use high-resolution, color-corrected, web-optimized images. 

[x] 

Presentation: Use a "cropped image" approach where the artwork fills the entire frame with no distracting backgrounds. 

[x] Metadata: Displayed below the image. Format: 

Title, Year, Medium, Dimensions (e.g., H x W cm). 


[x] Showcasing Sculpture & 3D Models:

[x] 

Photography: Each piece must be photographed from multiple key angles against a neutral, seamless background with diffuse lighting. At least one photo should provide a sense of scale. 



[x] 

Interactive 3D Models: For key pieces, embed an interactive 3D viewer (e.g., from Sketchfab or a Three.js implementation). The model files must be optimized for the web (glTF/GLB). 




[x] Showcasing Fashion Design:

[x] Content Mix: Present as a narrative using a mix of asset types:


Editorial Photography: Professionally styled photos of models wearing the garments. 


Product Photography: Clean, detailed shots of individual garments on a mannequin or as a flat lay. 


Process Artifacts: Images of sketches, mood boards, and fabric swatches. 

[x] 

Layout: Use a dynamic, editorial-style layout mixing full-bleed images, multi-column grids, and text blocks to create a narrative experience. 

VII. CSS & Styling Architecture
[x] Choose a Scalable CSS Methodology:

[x] Utility-First (Recommended for LLM): e.g., Tailwind CSS. Define design tokens in config, apply via utility classes.

[x] BEM with Sass: If not utility-first, use structured BEM naming with Sass variables for tokens.

[x] Integrate Design Tokens: Ensure colors, fonts, spacing, radii tokens are directly usable in the chosen CSS architecture.

[x] Maintainability & Readability: Code should be well-organized and easy to understand.

VIII. General Best Practices
[x] Iterative Design & Testing: Continuously test with users and iterate on designs.

[x] Clear Information Architecture: Organize content and navigation logically.

[x] Responsive Design: Ensure the website is fully functional and looks great on all device sizes (desktop, tablet, mobile).

[x] Documentation: Maintain clear documentation for the design system and components.