# Project Mission & Core Objective
The primary mission of this website is to establish Olivia Turner's  digital headquarters. It must transcend a simple student portfolio and present her as a "creative strategist who uses the principles of design to tell stories and create compelling products and experiences". The site's ultimate goal is to attract the attention of recruiters and creative leaders at elite companies like Disney, LEGO, Formula 1, and DreamWorks by showcasing not just finished work, but a sophisticated, strategic design process.

## Core Principles
- Narrative First: Every element of the site, from the homepage headline to project descriptions, must reinforce Olivia's brand narrative as a creative strategist and storyteller.
- Process as Proof: The portfolio must showcase the intellectual journey behind each project—research, ideation, and technical development are as important as the final image.
- Visual & Clean: The design should be minimalist, modern, and image-forward, allowing Olivia's work to be the hero. We need a clean, professional aesthetic that feels at home alongside the brands she's targeting.
- Strategic Targeting: The content must be implicitly and explicitly tailored to her target industries, demonstrating her understanding of their unique creative needs.

## Inspiration & References
Please review these websites to understand the desired aesthetic: clean layouts, strong typography, grid systems, and a focus on high-quality visuals.

- Student Portfolios (Layout & Grid): https://nycxdesign.org/student-graduate-portfolio-showcase/#/projects

- Editorial Style (Cleanliness & Typography): https://1granary.com/tag/portfolio/

- Institutional Standard (Professionalism): https://portfolio.arts.ac.uk/

## Website Sitemap
A simple, intuitive structure is key.

/ (Homepage): A dynamic, visual introduction.

/portfolio (Portfolio Grid): A filterable gallery of all projects.

/portfolio/{project-slug} (Project Detail Page): A detailed case study for each project.

/about (About & Contact): Olivia's brand narrative, bio, and contact information.

## Page-by-Page Design & Content Brief
- Homepage (/)
- Header: Clean navigation (Portfolio, About). Olivia's name/logo top-left.
- Hero Section: A powerful, full-width hero image or video from her strongest project. Overlaid with a bold headline that immediately establishes her brand, such as:

"Olivia Turner: Creative Strategist. Storytelling through Design."
"Designing Compelling Products & Experiences."

- Featured Projects: A curated grid of 3-4 key projects. One of these must be the "Spec Project" and should be visually distinct (e.g., larger tile, special badge). Each tile should have a hover state revealing the project title and a category tag (e.g., #BrandCollaboration, #CharacterDesign, #SpecProject).

- Footer: Links to LinkedIn, Behance/Instagram, and a contact email.

## Portfolio Grid Page (/portfolio)
- Layout: A clean, responsive grid of project thumbnails (e.g., 2 or 3 columns on desktop).
- Filtering: Implement a simple filtering system at the top of the page. Olivia will categorize her projects with tags like: "#SpecProject","#Disney","#LEGO","#F1","#DreamWorks","#CostumeDesign","#ProductDevelopment","#BrandStorytelling"

##Content: Each thumbnail should be a compelling image from the project. On hover, display the project title and its primary tag.

## Project Detail Page (/portfolio/{project-slug})
This is the most critical page template. It must follow the case study structure outlined in the strategic blueprint.

- Header: A full-width banner image of the final, polished project.
- Project Overview:
- Project Title: Large and clear.
- Tags: Display the relevant project tags.
- The Brief: A one-sentence summary of the project goal.
- Case Study Sections: Create distinct, scrollable sections for each stage of the process. Each section should support a mix of text, images (single, grids, carousels), and embedded video/3D models if available.
- Research & Mood Board: Visuals and text explaining inspiration and market research.     2.  
- Ideation & Sketches: Early-stage drawings showing concept evolution.
- Technical Development: Showcase proficiency with technical flats, 3D renders (CLO 3D, Blender), or pattern details.
- Final Product / Mockup: High-quality photos or digital mockups of the final design in context.
-Navigation: A "Next Project" link at the bottom to encourage further exploration.

## About Page (/about)
- Layout: A two-column layout might work well.
- Left Column (or top section): A professional, yet approachable, photo of Olivia.
- Right Column (or bottom section):
- Headline: "I'm a creative strategist specializing in character-driven product and brand storytelling." 


## Bio: A 200-250 word narrative connecting her fashion design education to her broader ambitions in storytelling and product development for entertainment and lifestyle brands. This is where we articulate her "T-shaped" value.
## Links: Prominent buttons/links to:
- Download CV (PDF)
- LinkedIn Profile
- Contact Email

## Asset Handling
/images folder: All project imagery will be located in this folder. I will organize it by project slug for you. For example:

/images/lego-spec-project/moodboard.jpg

/images/lego-spec-project/sketches/sketch-01.jpg

/images/f1-racesuit-concept/final-render-front.png

/context folder: You will find additional instructional files here.

/context/design-principles.md: Detailed rules on spacing, layout, and hierarchy.

/context/style-guide.md: Specifics on fonts, colors, and button styles.

/context/site-copy.md: All written content for the site will be provided here.

## Quick Visual Check & Testing Protocol
IMMEDIATELY after implementing any front-end change:
- Identify what changed – Review the modified components/pages.
- Navigate to affected pages – Use mcp_playwright_browser_navigate to visit each changed view.
- Verify design compliance – Compare against /context/design-principles.md and /context/style-guide.md.
- Validate feature implementation – Ensure the change fulfils the user's specific request.
- Check acceptance criteria – Review any provided context files or requirements.
- Capture evidence – Take a full-page screenshot at a desktop viewport (1440px) of each changed view.
- Check for errors – Run mcp_playwright_browser_console_messages.