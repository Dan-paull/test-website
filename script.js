// Test Website JavaScript - Interactive elements for extraction testing

document.addEventListener('DOMContentLoaded', function() {
  initializeAccordions();
  initializeTabs();
  initializeModals();
  initializeCollapsibleLists();
  initializeShowMore();
  initializeFormValidation();
  initializeDynamicContent();
});

// Accordion functionality
function initializeAccordions() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', function() {
      const item = this.parentElement;
      const isActive = item.classList.contains('active');

      // Close all accordion items
      document.querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('active');
      });

      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// Tab functionality
function initializeTabs() {
  const tabButtons = document.querySelectorAll('.tab-button');

  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const tabGroup = this.closest('.tabs');
      const targetTab = this.dataset.tab;

      // Remove active class from all buttons and contents
      tabGroup.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
      });
      tabGroup.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });

      // Add active class to clicked button and corresponding content
      this.classList.add('active');
      tabGroup.querySelector(`#${targetTab}`).classList.add('active');
    });
  });
}

// Modal functionality
function initializeModals() {
  const modalTriggers = document.querySelectorAll('[data-modal]');
  const modals = document.querySelectorAll('.modal');
  const closeButtons = document.querySelectorAll('.modal-close');

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      const modalId = this.dataset.modal;
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add('active');
      }
    });
  });

  closeButtons.forEach(button => {
    button.addEventListener('click', function() {
      this.closest('.modal').classList.remove('active');
    });
  });

  modals.forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        this.classList.remove('active');
      }
    });
  });
}

// Collapsible list functionality
function initializeCollapsibleLists() {
  const listHeaders = document.querySelectorAll('.collapsible-list .list-header');

  listHeaders.forEach(header => {
    header.addEventListener('click', function() {
      const listItem = this.parentElement;
      listItem.classList.toggle('open');

      const icon = this.querySelector('.list-icon');
      if (icon) {
        icon.textContent = listItem.classList.contains('open') ? '▼' : '▶';
      }
    });
  });
}

// Show more functionality
function initializeShowMore() {
  const showMoreButtons = document.querySelectorAll('.show-more-btn');

  showMoreButtons.forEach(button => {
    button.addEventListener('click', function() {
      const targetId = this.dataset.target;
      const targetContent = document.getElementById(targetId);

      if (targetContent) {
        if (targetContent.style.display === 'none' || !targetContent.style.display) {
          targetContent.style.display = 'block';
          this.textContent = 'Show Less ▲';
        } else {
          targetContent.style.display = 'none';
          this.textContent = 'Show More ▼';
        }
      }
    });
  });
}

// Form validation
function initializeFormValidation() {
  const forms = document.querySelectorAll('form[data-validate]');

  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      let isValid = true;
      const requiredFields = this.querySelectorAll('[required]');

      requiredFields.forEach(field => {
        const formGroup = field.closest('.form-group');
        const errorMessage = formGroup.querySelector('.error-message');

        if (!field.value.trim()) {
          formGroup.classList.add('error');
          if (errorMessage) {
            errorMessage.textContent = 'This field is required';
          }
          isValid = false;
        } else if (field.type === 'email' && !isValidEmail(field.value)) {
          formGroup.classList.add('error');
          if (errorMessage) {
            errorMessage.textContent = 'Please enter a valid email address';
          }
          isValid = false;
        } else if (field.type === 'tel' && !isValidPhone(field.value)) {
          formGroup.classList.add('error');
          if (errorMessage) {
            errorMessage.textContent = 'Please enter a valid phone number';
          }
          isValid = false;
        } else {
          formGroup.classList.remove('error');
        }
      });

      if (isValid) {
        showSuccessMessage(this);
      }
    });

    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      input.addEventListener('input', function() {
        const formGroup = this.closest('.form-group');
        if (formGroup.classList.contains('error') && this.value.trim()) {
          formGroup.classList.remove('error');
        }
      });
    });
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[\d\s\-\+\(\)]{10,}$/.test(phone);
}

function showSuccessMessage(form) {
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.style.cssText = 'background: #1BB35E; color: white; padding: 1rem; border-radius: 4px; margin-top: 1rem;';
  successDiv.textContent = 'Form submitted successfully! (This is a test - no data was actually sent)';

  form.appendChild(successDiv);

  setTimeout(() => {
    successDiv.remove();
    form.reset();
  }, 3000);
}

// Dynamic content loading
function initializeDynamicContent() {
  const loadButtons = document.querySelectorAll('[data-load-content]');

  loadButtons.forEach(button => {
    button.addEventListener('click', function() {
      const targetId = this.dataset.loadContent;
      const container = document.getElementById(targetId);

      if (container) {
        // Simulate dynamic content loading
        container.innerHTML = `
          <div class="dynamic-content">
            <h4>Dynamically Loaded Content</h4>
            <p>This content was loaded via JavaScript after page load.</p>
            <p>Loaded at: ${new Date().toLocaleString()}</p>
            <ul>
              <li>Dynamic Item 1</li>
              <li>Dynamic Item 2</li>
              <li>Dynamic Item 3</li>
            </ul>
          </div>
        `;
        this.disabled = true;
        this.textContent = 'Content Loaded';
      }
    });
  });
}

// Filter functionality for blog page
function initializeFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const blogCards = document.querySelectorAll('.blog-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const filter = this.dataset.filter;

      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');

      // Filter cards
      blogCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Initialize filters on blog page
if (document.querySelector('.filter-btn')) {
  initializeFilters();
}

// Nested table expansion
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('expand-row')) {
    e.preventDefault();
    const row = e.target.closest('tr');
    const nestedRow = row.nextElementSibling;

    if (nestedRow && nestedRow.classList.contains('nested-row')) {
      nestedRow.style.display = nestedRow.style.display === 'none' ? 'table-row' : 'none';
      e.target.textContent = nestedRow.style.display === 'none' ? '▶ Expand' : '▼ Collapse';
    }
  }
});

// Pagination functionality
function initializePagination() {
  const pageLinks = document.querySelectorAll('.page-link');

  pageLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();

      // Update active page
      pageLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');

      // In a real app, this would load different content
      console.log('Loading page:', this.textContent);
    });
  });
}

if (document.querySelector('.page-link')) {
  initializePagination();
}
