# Velocity Digital Solutions - Test Website

## Overview

This is a comprehensive test website designed to evaluate content extraction capabilities. While branded as "Velocity Digital Solutions" (a realistic technology consulting firm), the primary purpose is to test various HTML structures, content patterns, and interactive elements that extraction systems may encounter.

## Business Context

**Company**: Velocity Digital Solutions
**Industry**: Enterprise Technology Consulting
**Services**: Web Development, Mobile Apps, Data Analytics, Technology Consulting
**Location**: 1425 Market Street, Suite 2200, San Francisco, CA 94103
**Contact**: contact@velocitydigital.com | (415) 555-8800

## Website Structure

```
/test-website/
├── index.html          # Home page with features, nested content, and dynamic elements
├── services.html       # Services page with tables, accordions, and tabs
├── contact.html        # Contact page with comprehensive forms and validation
├── about.html          # About page with timeline, team cards, and modals
├── blog.html           # Blog page with filters, pagination, and code blocks
├── styles.css          # Comprehensive CSS with modern design patterns
├── script.js           # JavaScript for interactive elements
└── README.md           # This file
```

## Content Extraction Test Elements

This website systematically tests extraction of the following HTML/content patterns:

### 1. Basic Text Elements ✓

- **Headings** (h1-h6): All heading levels used throughout
- **Paragraphs**: Standard paragraph text with various formatting
- **Emphasis**: `<strong>`, `<em>`, `<mark>`, `<code>` inline elements
- **Blockquotes**: Quote formatting with attribution
- **Line breaks**: Natural text flow and explicit breaks

**Test Files**: All pages
**Example**: See hero sections, article content

### 2. List Structures ✓

- **Unordered Lists**: Simple and nested `<ul>` elements
- **Ordered Lists**: Sequential `<ol>` with numbering
- **Nested Lists**: Multi-level list hierarchies (up to 4 levels deep)
- **Description Lists**: `<dl>`, `<dt>`, `<dd>` structures
- **Mixed Lists**: Lists containing other elements (links, code, tooltips)

**Test Files**: All pages
**Example**: index.html (nested content section), services.html (service features)

### 3. Table Elements ✓

#### Simple Tables
- Basic table structure with thead, tbody, tfoot
- Column headers and data cells
- Caption elements

**Test Files**: services.html, about.html, blog.html
**Example**: services.html - "Mobile Development Comparison"

#### Complex Tables
- **Merged Cells**: `rowspan` and `colspan` attributes
- **Nested Tables**: Tables within table cells
- **Multi-tier Headers**: Complex header structures
- **Expandable Rows**: JavaScript-controlled nested content
- **Styled Tables**: Hover effects, alternating rows

**Test Files**: services.html (detailed pricing table), about.html (awards table)
**Example**: services.html - "Detailed Service Pricing Breakdown" with rowspan/colspan

### 4. Form Elements ✓

#### Input Types
- Text, email, tel, password inputs
- Textarea elements
- Select dropdowns
- Radio buttons
- Checkboxes
- File uploads
- Date/time inputs

**Test Files**: contact.html (primary), services.html (modal forms)

#### Form Features
- **Validation Attributes**: `required`, `pattern`, `minlength`, `maxlength`
- **Placeholder Text**: All inputs have placeholders
- **Labels**: Proper label associations with `for` attribute
- **Field Groups**: Related fields grouped with semantic HTML
- **Error Messages**: Dynamic validation error display
- **Multi-step Forms**: Quote request form with sections

**Test Files**: contact.html
**Example**: Main contact form, quote request form, support ticket form

### 5. Links & Navigation ✓

- **Internal Links**: Navigation between pages
- **Anchor Links**: Jump links within pages (`#section`)
- **External Links**: Links to external resources
- **Email Links**: `mailto:` links
- **Phone Links**: `tel:` links
- **Button Links**: Styled as buttons but using `<a>` tags

**Test Files**: All pages (navigation, footer, content links)

### 6. Interactive Elements ✓

#### Accordions
- Single-open accordion pattern
- Nested accordions (accordions within accordions)
- Mixed content (text, tables, code blocks, images)

**Test Files**: services.html, about.html, contact.html
**Example**: services.html - "Detailed Service Information" section

#### Tabs
- Tab navigation with JavaScript switching
- Multiple tab groups on same page
- Nested tabs (tabs within accordions)
- Mixed content in tab panels

**Test Files**: services.html, blog.html
**Example**: services.html - "Service Categories" tabs

#### Modals/Dialogs
- Click-triggered modal overlays
- Modal with complex content (tables, forms, lists)
- Multiple modals per page
- Close functionality

**Test Files**: index.html, services.html, about.html
**Example**: about.html - Team member bio modals

#### Collapsible Content
- `<details>`/`<summary>` elements
- JavaScript-powered show/more less
- Collapsible lists with state management
- Hidden content revealed on interaction

**Test Files**: All pages
**Example**: index.html - Hero "Show More", blog.html - expandable articles

### 7. Semantic HTML5 Elements ✓

- `<article>`: Blog posts, feature cards
- `<section>`: Page sections with clear boundaries
- `<nav>`: Primary navigation
- `<header>`: Page and section headers
- `<footer>`: Site footer with multiple columns
- `<aside>`: Supplementary content (tooltips)
- `<main>`: Primary page content
- `<figure>`/`<figcaption>`: Would contain images
- `<address>`: Contact information
- `<time>`: Dates in blog posts, timeline

**Test Files**: All pages

### 8. Data Attributes ✓

- `data-testid`: Testing identifiers on major sections
- `data-modal`: Modal trigger identifiers
- `data-tab`: Tab switching identifiers
- `data-filter`: Content filtering identifiers
- `data-category`: Blog post categorization
- `data-target`: Show/hide target identifiers
- `data-load-content`: Dynamic content loading

**Test Files**: All pages
**Usage**: JavaScript interactions, testing hooks

### 9. Structured Content Patterns ✓

#### Timeline
- Sequential event display
- Alternating left/right layout
- Markers and connecting lines
- Mixed content (text, lists, tables, code)

**Test Files**: about.html
**Example**: "Our Journey" company timeline

#### Card Grids
- Responsive grid layouts
- Uniform card structures
- Hover effects
- Call-to-action buttons

**Test Files**: All pages
**Example**: index.html - Features section, about.html - Team cards

#### Pricing Tables
- Multi-tier pricing display
- Feature comparison
- Highlighted/featured plans
- Call-to-action buttons

**Test Files**: index.html, services.html
**Example**: index.html - Pricing Plans section

### 10. Code Blocks ✓

- Syntax-highlighted code displays
- Multiple programming languages (JavaScript, Python, SQL)
- Inline code: `<code>` within text
- Block code: Pre-formatted code sections
- Code within accordion/tab content

**Test Files**: blog.html, about.html
**Example**: blog.html - All technical articles contain code samples

### 11. Metadata Elements ✓

#### HTML Head Meta
- Page title
- Meta description
- Viewport settings
- Character encoding

**Test Files**: All pages

#### Content Metadata
- Blog post metadata (author, date, read time)
- Table captions
- Image alt text (placeholders for images)
- ARIA labels and roles (accessibility)

**Test Files**: blog.html (post metadata), all pages (semantic structure)

### 12. Navigation Patterns ✓

#### Primary Navigation
- Multi-page site navigation
- Active page indication
- Hover states
- Logo/branding element

**Test Files**: All pages - Top navigation bar

#### Footer Navigation
- Multi-column footer
- Categorized link groups
- Contact information
- Social links (placeholders)

**Test Files**: All pages - Footer section

#### Breadcrumbs
- Implemented via anchor links in services
- Hierarchical navigation paths

**Test Files**: services.html (anchor links to sections)

### 13. Dynamic Content ✓

#### JavaScript-Loaded Content
- Button-triggered content loading
- Simulated AJAX-style content insertion
- Timestamp on load
- Dynamic HTML generation

**Test Files**: index.html
**Example**: "Dynamic Content Loading" section with load button

#### Filtered Content
- Category-based filtering
- Show/hide based on data attributes
- Active filter indication

**Test Files**: blog.html
**Example**: Blog post filtering by topic

#### Pagination
- Multi-page content navigation
- Active page indication
- Previous/next navigation

**Test Files**: blog.html
**Example**: Blog pagination controls

### 14. Tooltip Elements ✓

- Hover-triggered tooltips
- Position-aware tooltip display
- Tooltips within complex structures

**Test Files**: index.html, services.html
**Example**: index.html - Feature cards with hover tooltips

### 15. Complex Nested Structures ✓

#### Deep Nesting
- 4+ levels of nested HTML
- Mixed element types at each level
- Maintains semantic meaning
- Lists within lists within sections

**Test Files**: index.html
**Example**: "Nested Content Structures" section

#### Tabs within Accordions
- Interactive elements nested inside interactive elements
- State management for nested components
- Independent operation of nested elements

**Test Files**: services.html
**Example**: "Technology Consulting Services" accordion with nested tabs

#### Tables with Expandable Rows
- Click to expand hidden row content
- Nested content within table cells
- JavaScript state management

**Test Files**: services.html, blog.html
**Example**: Data analytics tools table with expandable details

## Extraction Challenges

This website specifically tests these challenging extraction scenarios:

### 1. **Hidden Content**
- Content initially hidden via CSS (`display: none`)
- Content revealed via JavaScript interaction
- Should be extracted even if not initially visible

### 2. **Dynamic Content**
- Content loaded after page load via JavaScript
- Simulated AJAX patterns
- Content that appears conditionally

### 3. **Complex Table Structures**
- Multi-tier headers with rowspan/colspan
- Nested tables (tables within cells)
- Tables mixed with other content types
- Expandable table rows with hidden details

### 4. **Deeply Nested HTML**
- 4+ levels of element nesting
- Mixed content types at each level
- Semantic relationships preserved
- Extraction should maintain hierarchy

### 5. **Interactive Component Content**
- Content inside collapsed accordions (all panels)
- Content in non-active tabs (all tabs)
- Content in closed modals (all modals)
- Should extract ALL panels, not just visible ones

### 6. **Mixed Content Types**
- Tables containing code blocks
- Lists containing tables
- Accordions containing tabs
- Forms within modals
- Maintaining context across types

### 7. **Validation Attributes**
- Form field requirements
- Input patterns and constraints
- Error messages and help text
- Field relationships (radio groups, checkbox groups)

### 8. **Semantic Relationships**
- Labels associated with form inputs
- List item hierarchy
- Table headers associated with data
- Navigation structure

### 9. **Pagination & Filtering**
- Multiple pages of content
- Filtered/hidden content
- Should extract all content, not just visible page

### 10. **Metadata Extraction**
- Author information
- Publication dates
- Categories and tags
- Contact information
- Business hours and structured data

## Testing Recommendations

### Extraction System Should Capture:

1. **All Text Content**
   - Visible and hidden (collapsed) text
   - Text within all accordion panels (open and closed)
   - Text within all tab panels (active and inactive)
   - Text within modal dialogs
   - Code block content
   - Table cell content including nested tables
   - Form labels, placeholders, and options

2. **Structural Information**
   - Heading hierarchy (h1-h6 levels)
   - List types and nesting depth
   - Table structure (headers, cells, merged cells)
   - Navigation structure
   - Section relationships

3. **Semantic Meaning**
   - Form field purposes (via labels, names, types)
   - Contact information (email, phone, address)
   - Business hours
   - Author and date information
   - Links and their destinations

4. **Interactive Elements**
   - ALL accordion panels (not just open ones)
   - ALL tab panels (not just active ones)
   - ALL modal content
   - Collapsed/hidden content areas
   - Filterable content in all states

5. **Metadata**
   - Page titles and descriptions
   - Data attributes
   - ARIA labels
   - Table captions
   - Form validation rules

### What Should NOT Be Extracted:

- CSS styling information
- JavaScript code (except code blocks meant as content)
- Navigation breadcrumb text if redundant
- Duplicate footer content across pages
- Hidden tracking or analytics elements
- Button and UI control text unless contextually relevant

## Contact Information Test Data

The site includes realistic contact information for testing extraction of:

- **Company Name**: Velocity Digital Solutions
- **Address**: 1425 Market Street, Suite 2200, San Francisco, CA 94103
- **Phone**: (415) 555-8800
- **Email**: contact@velocitydigital.com
- **Department Emails**: sales@, support@
- **Business Hours**: Multiple formats and structures

## Usage for Testing

1. **Run extraction on all 5 pages**
2. **Verify all interactive content is captured** (expand accordions, switch tabs, open modals)
3. **Check table structure preservation** (especially complex tables with merged cells)
4. **Validate form field extraction** (types, labels, validation rules)
5. **Confirm hidden content is extracted** (not just visible content)
6. **Test contact information extraction** (multiple formats and locations)
7. **Verify code block preservation** (formatted code should be extracted as-is)
8. **Check nested structure maintenance** (hierarchy should be preserved)

## Files to Test

- **index.html**: Basic structures, nested content, dynamic loading, pricing
- **services.html**: Complex tables, accordions, tabs, nested interactive elements
- **contact.html**: Forms (all input types), validation, multiple form patterns
- **about.html**: Timeline, cards, modals, complex nested modals with tables
- **blog.html**: Filters, pagination, code blocks, metadata extraction

## Expected Outcomes

A robust extraction system should:

- Extract content from ALL accordion panels (not just the open one)
- Extract content from ALL tab panels (not just the active one)
- Extract content from ALL modals
- Preserve table structure including merged cells
- Maintain list hierarchy and nesting
- Extract form structures with field types and validation
- Capture code blocks with formatting preserved
- Extract contact information in standardized format
- Maintain heading hierarchy and document structure
- Handle deeply nested HTML without losing context

## Validation Checklist

- [ ] All headings extracted with correct hierarchy
- [ ] All list items extracted with nesting preserved
- [ ] All table data extracted including complex tables
- [ ] All form fields extracted with types and labels
- [ ] All accordion panel content extracted (not just open)
- [ ] All tab panel content extracted (not just active)
- [ ] All modal content extracted
- [ ] Code blocks extracted with formatting
- [ ] Contact information extracted and normalized
- [ ] Metadata extracted (authors, dates, categories)
- [ ] Hidden/collapsed content extracted
- [ ] Dynamic content areas identified
- [ ] Navigation structure preserved
- [ ] Semantic relationships maintained

---

**Created for**: Content extraction system testing
**Last Updated**: January 2026
**Maintained by**: Test Infrastructure Team
