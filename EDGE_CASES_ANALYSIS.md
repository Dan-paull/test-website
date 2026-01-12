# Edge Cases & Scraping Challenges Analysis

## Current Coverage Status

### ✅ Currently Tested
- Basic HTML elements (headings, paragraphs, lists)
- Complex tables (rowspan, colspan, nested)
- Interactive elements (accordions, tabs, modals)
- Forms (all input types, validation)
- Hidden content (collapsed/expandable)
- Nested structures (4+ levels)
- Code blocks
- Dynamic JavaScript content

### ❌ MISSING Critical Edge Cases

## High Priority Additions Needed

### 1. **iframes** ⚠️ CRITICAL
**Why**: Classic scraping blocker, content isolated in separate document
**Challenge**: Requires following iframe src and scraping nested content
**Add to**: services.html - embedded demo video, contact.html - map iframe

### 2. **Shadow DOM / Web Components** ⚠️ CRITICAL
**Why**: Modern web standard, content hidden in shadow root
**Challenge**: Not accessible via normal DOM queries
**Add to**: index.html - custom web components with shadow DOM

### 3. **Content in CSS ::before/::after** ⚠️ HIGH
**Why**: Content generated via CSS, not in HTML
**Challenge**: Not in DOM text nodes, requires computed styles
**Add to**: All pages - icons, decorative text, labels

### 4. **JSON-LD / Structured Data** ⚠️ HIGH
**Why**: SEO/schema markup, important business data
**Challenge**: Inside script tags, requires JSON parsing
**Add to**: All pages - Organization, Article, Product schemas

### 5. **SVG with Text Content** ⚠️ HIGH
**Why**: Text embedded in graphics
**Challenge**: Requires parsing SVG nodes, text in tspan elements
**Add to**: index.html - logo, about.html - infographics

### 6. **Lazy-loaded Images (data-src)** ⚠️ HIGH
**Why**: Modern pattern, src populated by JavaScript
**Challenge**: Initial HTML has placeholder, requires JS execution
**Add to**: blog.html - article images, about.html - team photos

### 7. **ARIA Labels & Accessibility Content** ⚠️ MEDIUM
**Why**: Screen reader content, semantic meaning
**Challenge**: Content in aria-label, aria-describedby attributes
**Add to**: All forms, navigation elements

### 8. **HTML Comments with Important Info** ⚠️ MEDIUM
**Why**: Sometimes contains debug info, version numbers, notes
**Challenge**: Ignored by parsers, but may contain useful data
**Add to**: All pages - version comments, section markers

### 9. **noscript Content** ⚠️ MEDIUM
**Why**: Fallback content for non-JS browsers
**Challenge**: Usually hidden, but semantically important
**Add to**: All pages with dynamic content

### 10. **Special Characters & Entities** ⚠️ MEDIUM
**Why**: Encoding issues, entity resolution
**Challenge**: Mixed entity types, Unicode, zero-width characters
**Add to**: All pages - various entity types

### 11. **Infinite Scroll Pattern** ⚠️ MEDIUM
**Why**: Modern pagination alternative
**Challenge**: Content loads on scroll event, not in initial HTML
**Add to**: blog.html - simulated infinite scroll

### 12. **Breadcrumb Navigation** ⚠️ LOW
**Why**: Hierarchical navigation structure
**Challenge**: Semantic relationships, structured data
**Add to**: services.html, about.html

### 13. **Schema.org Microdata** ⚠️ LOW
**Why**: Inline structured data attributes
**Challenge**: itemscope, itemprop, itemtype parsing
**Add to**: contact.html - LocalBusiness schema

### 14. **Meta Refresh Redirects** ⚠️ LOW
**Why**: HTML-based redirects
**Challenge**: Requires following meta refresh
**Add to**: Create redirect-test.html

### 15. **Canvas Elements** ⚠️ LOW
**Why**: Dynamic graphics, sometimes contains text
**Challenge**: Rendered content not in DOM
**Add to**: about.html - data visualization

### 16. **Audio/Video with Captions** ⚠️ LOW
**Why**: Multimedia with transcript data
**Challenge**: Track elements, VTT files
**Add to**: blog.html - video tutorial

### 17. **Data Attributes with Semantic Content** ⚠️ LOW
**Why**: Custom data stored in attributes
**Challenge**: Not in text content, requires attribute parsing
**Already present**: data-testid, but add more semantic ones

### 18. **Empty Elements with Meaning** ⚠️ LOW
**Why**: Self-closing tags with semantic value
**Challenge**: No text content but important (br, hr, img alt)
**Add to**: Various locations

### 19. **Inline Styles with visibility:hidden** ⚠️ MEDIUM
**Why**: Content hidden via inline styles
**Challenge**: Not display:none, requires style parsing
**Add to**: index.html - hidden content test

### 20. **Picture Element with Multiple Sources** ⚠️ LOW
**Why**: Responsive images with multiple sources
**Challenge**: Multiple source elements, srcset attribute
**Add to**: index.html - hero images

## Advanced Edge Cases

### 21. **Circular References in Navigation**
**Why**: Links that create loops
**Challenge**: Crawler can get stuck
**Add to**: Navigation - self-referential links

### 22. **Content Duplication Across Pages**
**Why**: Same content in multiple locations
**Challenge**: Deduplication logic
**Already present**: Footer on all pages

### 23. **Unicode Edge Cases**
**Why**: Complex character handling
**Challenge**: Emojis, RTL text, combining characters
**Add to**: All pages - various Unicode

### 24. **Obfuscated Email/Phone**
**Why**: Anti-scraping protection
**Challenge**: Email encoded, phone formatted differently
**Add to**: contact.html - obfuscated contact info

### 25. **Footnotes and References**
**Why**: Cross-references within document
**Challenge**: Maintaining reference relationships
**Add to**: blog.html - article footnotes

### 26. **Definition Lists (dl/dt/dd)**
**Why**: Key-value pairs, glossary terms
**Challenge**: Relationship between term and definition
**Add to**: about.html - company values

### 27. **Abbreviations and Acronyms**
**Why**: abbr with title attribute
**Challenge**: Full meaning in attribute
**Add to**: blog.html - technical terms

### 28. **Content in title Attributes**
**Why**: Tooltip text not visible
**Challenge**: Semantic info in attributes
**Add to**: All pages - link titles, image titles

### 29. **Base64 Encoded Images**
**Why**: Inline image data
**Challenge**: data: URLs
**Add to**: index.html - small icons

### 30. **Fake Content / Honeypots**
**Why**: Bot detection
**Challenge**: Hidden fields that should be ignored
**Add to**: contact.html - honeypot fields

## Implementation Priority

### Phase 1: CRITICAL (Do Now)
1. iframes (video, maps)
2. Shadow DOM / Web Components
3. CSS ::before/::after content
4. JSON-LD structured data
5. SVG with text

### Phase 2: HIGH (Next)
6. Lazy-loaded images
7. ARIA labels and accessibility
8. HTML comments
9. noscript content
10. Special characters/entities
11. Infinite scroll

### Phase 3: MEDIUM (If Time)
12. Breadcrumbs
13. Schema.org microdata
14. Inline style visibility
15. Obfuscated contact info
16. Footnotes/references
17. Definition lists

### Phase 4: NICE-TO-HAVE
18. Canvas elements
19. Audio/video captions
20. Meta refresh
21. Picture elements
22. Abbreviations
23. Base64 images
24. Honeypot fields

## Expected Scraper Failures

A basic scraper will fail on:
- ❌ iframe content (won't follow)
- ❌ Shadow DOM (can't access)
- ❌ CSS-generated content (not in HTML)
- ❌ JSON-LD data (skips script tags)
- ❌ SVG text (treats as non-text)
- ❌ Lazy-loaded images (gets placeholder)
- ❌ ARIA labels (ignores attributes)
- ❌ Infinite scroll (gets only initial load)

A robust scraper must:
- ✅ Follow and scrape iframe sources
- ✅ Access shadow DOM roots
- ✅ Parse computed CSS content
- ✅ Extract and parse JSON-LD
- ✅ Parse SVG text elements
- ✅ Execute JavaScript for dynamic content
- ✅ Read ARIA attributes
- ✅ Detect and handle infinite scroll
- ✅ Parse all entity types
- ✅ Handle multiple character encodings

---

**Next Steps**: Implement Phase 1 & 2 additions to make this a truly comprehensive test site.
