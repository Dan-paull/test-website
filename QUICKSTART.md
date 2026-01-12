# Quick Start Guide

## What is This?

This is a comprehensive test website built to evaluate content extraction capabilities. It appears as **Velocity Digital Solutions**, a realistic technology consulting company, but its purpose is to systematically test various HTML structures and content patterns.

## How to Use

### 1. Open in Browser

Simply open any HTML file in a web browser:

```bash
# From the test-website directory
open index.html
# or
open services.html
# etc.
```

Or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Then visit http://localhost:8000
```

### 2. Test Your Extraction System

Point your content extraction system at these pages:

- **index.html** - Home page with nested content, cards, dynamic elements
- **services.html** - Complex tables, accordions, tabs
- **contact.html** - Forms with all input types and validation
- **about.html** - Timeline, team cards, modals
- **blog.html** - Filtered content, pagination, code blocks

### 3. Key Testing Areas

#### Test Interactive Elements
- **Click accordion headers** - Expand all panels to see nested content
- **Switch between tabs** - Multiple tab groups with different content
- **Open modals** - Click "View Full Bio" buttons and other modal triggers
- **Use filters** - Test blog post filtering by category
- **Expand hidden content** - Click "Show More" buttons

#### Test Complex Structures
- **Tables with merged cells** - services.html has complex pricing tables
- **Nested lists** - Up to 4 levels deep in various sections
- **Deeply nested HTML** - index.html has 4+ level nesting examples
- **Code blocks** - blog.html has multiple code examples

#### Test Form Extraction
- **All input types** - text, email, tel, select, radio, checkbox, file
- **Validation attributes** - required fields, patterns, min/max
- **Field groupings** - related fields grouped semantically

## What Should Be Extracted?

Your extraction system should capture:

✅ **All text content** (even if hidden/collapsed)
✅ **All accordion panels** (not just the open one)
✅ **All tab panels** (not just the active one)
✅ **All modal content**
✅ **Table structures** (including merged cells)
✅ **Form fields** (with types, labels, validation)
✅ **Code blocks** (with formatting preserved)
✅ **Contact information** (emails, phones, addresses)
✅ **Metadata** (authors, dates, categories)
✅ **Heading hierarchy** (h1-h6 levels)
✅ **List nesting** (preserve structure)

❌ **Should NOT extract:**
- CSS/styling
- JavaScript code (except content in code blocks)
- Duplicate navigation/footer text
- UI control text (unless contextually relevant)

## Expected Challenges

This website specifically tests:

1. **Hidden Content** - Content in collapsed accordions, inactive tabs, closed modals
2. **Complex Tables** - Rowspan, colspan, nested tables
3. **Deep Nesting** - 4+ levels of HTML nesting with mixed elements
4. **Dynamic Content** - JavaScript-loaded content areas
5. **Form Structures** - All input types with validation attributes
6. **Interactive Components** - Content that requires interaction to reveal
7. **Mixed Content** - Tables containing lists, accordions containing tabs, etc.
8. **Semantic Relationships** - Labels→inputs, headers→data, list hierarchies

## Quick Validation

After running your extraction, check:

1. Did you get content from **all accordion panels** (not just the first/open one)?
2. Did you get content from **all tab panels** (not just the visible one)?
3. Did you extract the **complex pricing table** structure from services.html?
4. Did you extract **all form fields** with their types and labels from contact.html?
5. Did you get the **timeline content** from about.html?
6. Did you extract **code blocks** as formatted code from blog.html?
7. Did you find the **contact information** (email, phone, address)?
8. Did you preserve the **heading hierarchy** (h1-h6)?

## File Overview

```
test-website/
├── index.html          # Main page - nested content, dynamic elements
├── services.html       # Most complex - tables, accordions, tabs
├── contact.html        # Forms - all input types, validation
├── about.html          # Timeline, modals, team cards
├── blog.html           # Content filtering, pagination, code
├── styles.css          # Styling (not for extraction)
├── script.js           # Interactivity (not for extraction)
├── README.md           # Detailed test element documentation
└── QUICKSTART.md       # This file
```

## Business Context (for realistic testing)

- **Company**: Velocity Digital Solutions
- **Industry**: Enterprise Technology Consulting
- **Location**: San Francisco, CA
- **Contact**: contact@velocitydigital.com | (415) 555-8800

This context makes the site appear as a real business website, which helps test extraction systems in realistic scenarios.

## Need Help?

See **README.md** for:
- Complete list of all test elements
- Detailed explanation of each extraction challenge
- Expected outcomes and validation checklist
- Element-by-element breakdown of what to test

## Quick Test Command Example

```bash
# Example: Test with curl (gets HTML source)
curl http://localhost:8000/index.html

# Example: Test with wget (downloads file)
wget http://localhost:8000/services.html

# Example: Test with your extraction tool
your-extractor --url http://localhost:8000/index.html
```

---

**Ready to test?** Start with index.html, then move to services.html for the most complex structures.
