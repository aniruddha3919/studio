# **App Name**: Suravi Caterer

## Core Features:

- Config-Driven Content Management: All textual and structural content (business name, tagline, contact details, services) is loaded dynamically from a centralized '/config/siteConfig.ts' file, ensuring reusability and easy updates.
- Responsive Navigation System: A sticky, fully responsive navigation bar that adapts for mobile and desktop views, providing seamless site navigation across all pages.
- Dynamic Service Showcase: Display catering services on a dedicated page using a responsive grid of styled cards with hover animations and appropriate icons (from lucide-react), with an overview on the homepage.
- Configurable Contact & Booking: A contact section featuring clickable contact information (phone, email, Instagram) and a frontend-only contact form, plus a floating WhatsApp button, all pulling data from the config file.
- Elegant Informational Pages: Dedicated About and Contact pages to present business information (description, mission, why choose us) and an embedded Google Maps placeholder, all with a clean and professional layout.
- SEO Optimization Essentials: Implementation of proper semantic HTML, dynamic meta tags (title, description) from the config file, and meaningful alt tags for images to enhance search engine visibility.

## Style Guidelines:

- Color scheme follows a light theme. Primary elements use a 'Deep Royal Blue' (#1E4E9E) for a premium, trustworthy feel. This aligns with the provided brand color.
- The background color is a subtle 'Light Background Gray' (#F8FAFC), chosen for its closeness in hue to the primary blue and high brightness, creating a clean canvas that harmonizes with the brand palette.
- Accent colors and gradient details are provided by 'Bright Blue' (#1FA2D6). Its higher saturation and brightness relative to the primary ensure good contrast and emphasize interactive elements or calls to action while maintaining an analogous harmony.
- Headlines utilize 'Belleza' (humanist sans-serif) for its elegant, fashion-forward appeal, reflecting the premium design style.
- Body text uses 'Alegreya' (humanist serif), providing excellent readability and a sophisticated, intellectual touch suitable for detailed service descriptions and narrative content.
- Use icons from 'lucide-react' throughout the application, especially for service cards and contact sections, to ensure a modern, clean, and consistent visual language.
- Layout emphasizes full responsiveness with a mobile-first approach. Content is contained within a max-width wrapper (max-w-7xl mx-auto px-6) for optimal readability and a polished look on larger screens. Sections stack logically on mobile.
- Elements such as cards will feature 'rounded-xl' corners and 'shadow-lg' for a soft, modern depth, contributing to the premium aesthetic.
- Implement subtle hover animations on service cards for elevation and visual feedback, smooth transitions for buttons, and a smooth scroll behavior for improved user experience and interaction fluidity.