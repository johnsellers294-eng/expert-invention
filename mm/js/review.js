/* ============================================================
   DATA ARCHITECTURE
   ============================================================ */
const DEFAULT_AVATAR = 'assets/reviews/default-avatar.svg';

/* Profile images: swap each userImage to a local path (e.g. assets/reviews/reviewer-1.jpg) when you add your own files */
const reviews = [
  {
    id: 1,
    userName: "Omari Zuberi",
    userMeta: "Local Guide · 13 reviews",
    userImage: "assets/reviews/review1.jpeg",
    rating: 5,
    timeAgo: "2 days ago",
    reviewText: "Apex Trust Marketing did a fantastic job helping our safari business here in Arusha. It was so hard to get our guests to leave reviews after their trips, but their system automated everything safely. Our ratings look amazing now",
    likes: 5,
  },
  {
    id: 2,
    userName: "Saidi Dotto",
    userMeta: "Top Reviewer · 25 reviews",
    userImage: "assets/reviews/review2.jpeg",
    rating: 5,
    timeAgo: "10 days ago",
    reviewText: "our travel agency in Nairobi was struggling with negative feedback from a messy booking online. these guys helped us bury those bad ratings with authentic reviews from our real tourists. highly recommend",
    likes: 22,
  },
  {
    id: 3,
    userName: "Carol Staley",
    userMeta: "Local Guide · 29 reviews",
    userImage: "assets/reviews/review5.jpeg",
    rating: 5,
    timeAgo: "3 weeks ago",
    reviewText: "fixed our bad business ratings on google within weeks for our plumbing service here in Dallas. if you need better online trust, hire these guys.",
    likes: 18,
  },
  {
    id: 4,
    userName: "Konstantinos",
    userMeta: "Local Guide · 37 reviews",
    userImage: "assets/reviews/review3.jpeg",
    rating: 5,
    timeAgo: "1 months ago",
    reviewText: "apex trust marketing optimized our google ads for our boat tour business in Santorini. cost per click dropped instantly and we are getting way more direct bookings this season. great communication too",
    likes: 27,
  },
  {
    id: 5,
    userName: "Sophie Müller",
    userMeta: "Local Guide · 12 reviews",
    userImage: "assets/reviews/review4.jpeg",
    rating: 4,
    timeAgo: "2 months ago",
    reviewText: "Apex Trust Marketing helped our roofing company in Houston set up a solid review collection system. Homeowners usually forget to leave feedback, but their custom text strategy changed everything. Got 15 new reviews this month alone",
    likes: 33,
  },
  {
    id: 6,
    userName: "Jacob Stump",
    userMeta: "Local Guide · 41 reviews",
    userImage: "assets/reviews/6.jpeg",
    rating: 5,
    timeAgo: "3 months ago",
    reviewText: "Best marketing team for tourism businesses honestly. They helped our travel agency in Milan build solid trust online. Our booking inquiries are definitely up",
    likes: 63,
  },
  {
    id: 7,
    userName: "Nikola Popović",
    userMeta: "Local Guide · 15 reviews",
    userImage: "assets/reviews/7.jpeg",
    rating: 5,
    timeAgo: "3 months ago",
    reviewText: "We run a local car rental agency for tourists in Budva. Managing our online presence and keeping up with platform filters was exhausting. Apex Trust Marketing completely took over our feedback management. They set up a clean, natural system that brings in genuine client reviews without triggering any automated spam blocks. Very reliable team",
    likes: 51,
  },
  {
    id: 8,
    userName: "Marko Ivanović",
    userMeta: "Local Guide · 21 reviews",
    userImage: "assets/reviews/8.jpeg",
    rating: 4,
    timeAgo: "4 months ago",
    reviewText: "Apex Trust Marketing delivered exactly what they promised for our luxury travel agency in Athens. Fast response time and great quality of work",
    likes: 35,
  },
  {
    id: 9,
    userName: "Chad Bennett",
    userMeta: "Local Guide · 31 reviews",
    userImage: "assets/reviews/9.jpeg",
    rating: 1,
    timeAgo: "5 months ago",
    reviewText: "The car we rented in Nice was clean and the price was fair, but the paperwork took way too long at the desk. Also, Apex Trust Marketing sent me three automated emails asking for this review before I even finished my vacation. A bit annoying with the spam, though the actual rental service was okay.",
    likes: 6,
  },
  {
    id: 10,
    userName: "Patrick Chappell",
    userMeta: "Local Guide · 23 reviews",
    userImage: "assets/reviews/10.jpeg",
    rating: 5,
    timeAgo: "5 months ago",
    reviewText: "Budget optimization on our Google Ads campaign was brilliant for our roofing setup in Phoenix. We are getting high-paying commercial leads without burning through cash like we used to with our old agency",
    likes: 36,
  },
  {
    id: 11,
    userName: "Michael Dykstra",
    userMeta: "Local Guide · 7 reviews",
    userImage: "assets/reviews/11.jpeg",
    rating: 4,
    timeAgo: "6 months ago",
    reviewText: "our sightseeing tour company in Paris was struggling with a few unfair platform ratings. these guys helped us bury that negative feedback by getting authentic reviews from our real daily tourists. highly recommend",
    likes: 65,
  },
  {
    id: 12,
    userName: "Warren Rivera",
    userMeta: "Local Guide · 16 reviews",
    userImage: "assets/reviews/12.jpeg",
    rating: 5,
    timeAgo: "7 months ago",
    reviewText: "We were dealing with fake negative reviews from a competitor that was hurting our pest control business in Los Angeles. Apex Trust Marketing stepped in and handled the situation perfectly. They helped us bury the fake feedback legally by driving a wave of genuine reviews from our actual clients. Saved our reputation",
    likes: 12,
  },
  {
    id: 13,
    userName: "Marion Amado",
    userMeta: "Local Guide · 11 reviews",
    userImage: "assets/reviews/13.jpeg",
    rating: 5,
    timeAgo: "8 months ago",
    reviewText: "We had almost no digital footprint for our new van rental setup near Lyon. Apex Trust Marketing built our profile from scratch and managed our early reviews safely. There was a slight delay setting up the automated email integration at first, but their support team fixed it quickly. Very steady results since then.",
    likes: 33,
  },
  {
    id: 14,
    userName: "Adriaan Pieterse",
    userMeta: "Local Guide · 41 reviews",
    userImage: "assets/reviews/14.jpeg",
    rating: 4,
    timeAgo: "8 months ago",
    reviewText: "apex trust marketing optimized our google ads for our Cape Town tour company. cost per click dropped instantly and we are getting way more direct safari bookings this season. great communication too",
    likes: 32,
  },
  {
    id: 15,
    userName: "Juma Mwangi",
    userMeta: "Local Guide · 24 reviews",
    userImage: "assets/reviews/15.jpeg",
    rating: 5,
    timeAgo: "9 months ago",
    reviewText: "Best marketing team for tourism businesses honestly. They helped our rental company in Dar es Salaam build solid trust online. Our vehicle bookings are up",
    likes: 48,
  },
  {
    id: 16,
    userName: "Masculine Irungu",
    userMeta: "Local Guide · 46 reviews",
    userImage: "assets/reviews/16.jpeg",
    rating: 5,
    timeAgo: "11 months ago",
    reviewText: "We had zero digital footprint for our new luxury safari camp near Mombasa. Apex Trust Marketing built our profile from scratch and managed our early reviews safely. There was a slight delay setting up the automated email system, but their support team fixed it quickly. Now we receive steady feedback from our guests every week",
    likes: 22,
  },
  {
    id: 17,
    userName: "Dave Opega",
    userMeta: "Local Guide · 9 reviews",
    userImage: "assets/reviews/17.jpeg",
    rating: 4,
    timeAgo: "1 years ago",
    reviewText: "We run a local car rental fleet for tourists in Kampala. Managing our online presence and keeping up with platform algorithms was exhausting. Apex Trust Marketing completely took over our feedback management. They set up a clean strategy that brings in genuine client reviews naturally without triggering any automated spam filters. Very reliable team",
    likes: 16,
  },
  {
    id: 18,
    userName: "Kevin Robinson",
    userMeta: "Local Guide · 25 reviews",
    userImage: "assets/reviews/18.jpeg",
    rating: 5,
    timeAgo: "1 years ago",
    reviewText: "As a local electrician in Chicago, online reviews are everything for winning jobs. Apex Trust Marketing completely turned our profile around. They gave us a strategy to highlight real customer experiences which pushed our visibility to the top of local maps. Excellent ongoing support",
    likes: 27,
  },
  {
    id: 19,
    userName: "Harvey Fuller",
    userMeta: "Local Guide · 55 reviews",
    userImage: "assets/reviews/19.jpeg",
    rating: 5,
    timeAgo: "1 years ago",
    reviewText: "it's super hard to get patients to leave reviews for a dental clinic here in New York. apex trust marketing made a custom follow-up strategy for us and it worked like a charm. our patient trust score is higher than ever",
    likes: 28,
  },
];

/* ============================================================
   UTILITIES
   ============================================================ */

/** Build a star string (filled / empty) for a given rating out of 5 */
function buildStars(rating, size = 'card') {
  const prefix = size === 'score' ? 'score-star' : 'star';
  return Array.from({ length: 5 }, (_, i) => {
    const filled = i < rating ? 'filled' : 'empty';
    return `<span class="${prefix} ${filled}" aria-hidden="true">★</span>`;
  }).join('');
}

/** Build reviewer profile image with fallback for missing or broken images */
function buildAvatar(userName, userImage) {
  const src = userImage || DEFAULT_AVATAR;
  const safeName = String(userName).replace(/"/g, '&quot;');
  return `<img class="card-avatar" src="${src}" alt="${safeName}'s avatar" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${DEFAULT_AVATAR}';" />`;
}

/** Show a toast notification */
function showToast(message, duration = 2800) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ============================================================
   RATING DASHBOARD
   ============================================================ */
function computeStats(reviewsArray) {
  const total = reviewsArray.length;
  if (total === 0) return { avg: 0, counts: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };

  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;

  reviewsArray.forEach(r => {
    const clampedRating = Math.min(5, Math.max(1, Math.round(r.rating)));
    counts[clampedRating] = (counts[clampedRating] || 0) + 1;
    sum += r.rating;
  });

  const avg = (sum / total).toFixed(1);
  return { avg, counts, total };
}

function renderDashboard() {
  const avgScoreEl = document.getElementById('avgScore');
  const avgStarsEl = document.getElementById('avgStars');
  const totalReviewsEl = document.getElementById('totalReviews');
  const breakdownEl = document.getElementById('ratingBreakdown');
  if (!avgScoreEl || !avgStarsEl || !totalReviewsEl || !breakdownEl) return;

  const { avg, counts, total } = computeStats(reviews);

  avgScoreEl.textContent = avg;

  const avgFloat = parseFloat(avg);
  const starsHTML = Array.from({ length: 5 }, (_, i) => {
    let cls = 'score-star';
    if (i < Math.floor(avgFloat)) cls += ' filled';
    else if (i < avgFloat) cls += ' half';
    else cls += ' empty';
    return `<span class="${cls}" aria-hidden="true">★</span>`;
  }).join('');
  avgStarsEl.innerHTML = starsHTML;
  avgStarsEl.setAttribute('aria-label', `Average rating: ${avg} out of 5`);

  totalReviewsEl.textContent =
    `Based on ${total} ${total === 1 ? 'review' : 'reviews'}`;

  const barRows = [5, 4, 3, 2, 1].map(star => {
    const count = counts[star] || 0;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    return `
      <div class="bar-row">
        <span class="bar-label">${star} star</span>
        <div class="bar-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${star}-star ratings: ${pct}%">
          <div class="bar-fill" data-width="${pct}" style="width:0%"></div>
        </div>
        <span class="bar-count">${count}</span>
      </div>
    `;
  }).join('');
  breakdownEl.innerHTML = barRows;

  requestAnimationFrame(() => {
    document.querySelectorAll('.bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.width + '%';
    });
  });
}

/* ============================================================
   REVIEW CARDS
   ============================================================ */
function buildCardHTML(review) {
  const avatar = buildAvatar(review.userName, review.userImage);
  const stars  = buildStars(review.rating);

  return `
    <article class="review-card" data-id="${review.id}" role="article">

      <div class="card-top">
        ${avatar}
        <div class="card-user-info">
          <div class="card-username">${escapeHTML(review.userName)}</div>
          <div class="card-meta">${escapeHTML(review.userMeta)}</div>
        </div>
        <div class="card-menu-wrapper">
          <button class="card-menu-btn" aria-label="More options for ${escapeHTML(review.userName)}'s review" aria-expanded="false" aria-haspopup="true">
            ···
          </button>
          <div class="card-dropdown hidden" role="menu">
            <button class="dropdown-item" role="menuitem" data-action="edit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
              Edit Review
            </button>
            <button class="dropdown-item danger" role="menuitem" data-action="delete">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                <path d="M10 11v6"/><path d="M14 11v6"/>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
              </svg>
              Delete Review
            </button>
            <button class="dropdown-item" role="menuitem" data-action="report">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
              Report Review
            </button>
          </div>
        </div>
      </div>

      <div class="card-rating-row">
        <div class="card-stars" aria-label="${review.rating} out of 5 stars">${stars}</div>
        <span class="card-time">${escapeHTML(review.timeAgo)}</span>
      </div>

      <p class="card-review-text">${escapeHTML(review.reviewText)}</p>

      <div class="card-footer">
        <span class="card-helpful-label">Helpful?</span>
        <button class="card-like-btn" aria-label="Like this review (${review.likes} likes)" data-likes="${review.likes}" data-liked="false">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span class="like-count">${review.likes}</span>
        </button>
      </div>

    </article>
  `;
}

/** Safely escape user content before inserting as HTML */
function escapeHTML(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(String(str)));
  return div.innerHTML;
}

function renderReviews(reviewsArray) {
  const grid = document.getElementById('reviewsGrid');
  if (!grid) return;
  grid.innerHTML = reviewsArray.map(buildCardHTML).join('');
}

/* ============================================================
   CARD INTERACTIVITY
   ============================================================ */
function initReviewInteractions() {
  const reviewsGrid = document.getElementById('reviewsGrid');
  if (!reviewsGrid) return;

  reviewsGrid.addEventListener('click', e => {
  const card = e.target.closest('.review-card');
  if (!card) return;
  const id = parseInt(card.dataset.id);

  // Like Button Logic
  const likeBtn = e.target.closest('.card-like-btn');
  if (likeBtn) {
    const liked = likeBtn.dataset.liked === 'true';
    const current = parseInt(likeBtn.dataset.likes);
    const newCount = liked ? current - 1 : current + 1;
    likeBtn.dataset.liked = String(!liked);
    likeBtn.dataset.likes = newCount;
    likeBtn.querySelector('.like-count').textContent = newCount;
    likeBtn.classList.toggle('liked', !liked);
    return;
  }

  // Menu Toggle logic
  const menuBtn = e.target.closest('.card-menu-btn');
  if (menuBtn) {
    e.stopPropagation();
    const dropdown = menuBtn.nextElementSibling;
    const isOpen = !dropdown.classList.contains('hidden');
    document.querySelectorAll('.card-dropdown').forEach(d => d.classList.add('hidden'));
    if (!isOpen) dropdown.classList.remove('hidden');
    return;
  }

  // Dropdown Actions
  const dropdownItem = e.target.closest('.dropdown-item');
  if (dropdownItem) {
    const action = dropdownItem.dataset.action;
    if (action === 'delete') {
      const idx = reviews.findIndex(r => r.id === id);
      if (idx !== -1) reviews.splice(idx, 1);
      card.remove();
      renderDashboard();
      showToast('Review deleted.');
    }
  }
  });
}

/* ============================================================
   GLOBAL CLICK — CLOSE DROPDOWNS
   ============================================================ */
document.addEventListener('click', () => {
  document.querySelectorAll('.card-dropdown').forEach(d => d.classList.add('hidden'));
  document.querySelectorAll('.card-menu-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
});

/* ============================================================
   MODAL LOGIC
   ============================================================ */
let selectedRating = 0;

function initReviewModal() {
  const modalOverlay = document.getElementById('modalOverlay');
  const openBtn      = document.getElementById('openModal');
  const closeBtn     = document.getElementById('modalClose');
  const cancelBtn    = document.getElementById('modalCancel');
  const submitBtn    = document.getElementById('modalSubmit');
  const modalStars   = document.getElementById('modalStars');
  const reviewName   = document.getElementById('reviewName');
  const reviewText   = document.getElementById('reviewText');
  const charCount    = document.getElementById('charCount');

  if (!modalOverlay || !openBtn || !closeBtn || !cancelBtn || !submitBtn || !modalStars || !reviewName || !reviewText || !charCount) {
    return;
  }

function openModal() {
  modalOverlay.classList.add('active');
  reviewName.focus();
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
  resetModal();
}

function resetModal() {
  selectedRating = 0;
  reviewName.value = '';
  reviewText.value = '';
  charCount.textContent = '0 / 600';
  document.querySelectorAll('.modal-star').forEach(s => s.classList.remove('active'));
}

openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);

// Close on overlay backdrop click
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('active')) closeModal();
});

// Star selection in modal
modalStars.querySelectorAll('.modal-star').forEach(star => {
  star.addEventListener('click', () => {
    selectedRating = parseInt(star.dataset.value);
    updateModalStars(selectedRating);
  });

  star.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectedRating = parseInt(star.dataset.value);
      updateModalStars(selectedRating);
    }
  });

  // Hover preview
  star.addEventListener('mouseenter', () => updateModalStars(parseInt(star.dataset.value)));
  star.addEventListener('mouseleave', () => updateModalStars(selectedRating));
});

function updateModalStars(hovered) {
  modalStars.querySelectorAll('.modal-star').forEach(s => {
    s.classList.toggle('active', parseInt(s.dataset.value) <= hovered);
  });
}

// Character counter
reviewText.addEventListener('input', () => {
  charCount.textContent = `${reviewText.value.length} / 600`;
});

// Submit
submitBtn.addEventListener('click', () => {
  const name = reviewName.value.trim();
  const text = reviewText.value.trim();

  if (!selectedRating) {
    showToast('⭐  Please select a star rating.');
    return;
  }
  if (!name) {
    reviewName.focus();
    showToast('✍️  Please enter your name.');
    return;
  }
  if (!text) {
    reviewText.focus();
    showToast('💬  Please write your review.');
    return;
  }

  const newReview = {
    id:        Date.now(),
    userName:  name,
    userMeta:  'New Reviewer · 1 review',
    userImage: DEFAULT_AVATAR,
    rating:    selectedRating,
    timeAgo:   'Just now',
    reviewText: text,
    likes:     0,
  };

  reviews.unshift(newReview);
  closeModal();

  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = buildCardHTML(newReview);
  const newCard = tempDiv.firstElementChild;
  newCard.style.animationDelay = '0s';

  const grid = document.getElementById('reviewsGrid');
  if (!grid) return;
  grid.prepend(newCard);

  renderDashboard();
  showToast('✅  Your review has been posted!');
});
}

/* ============================================================
   INIT
   ============================================================ */
(function init() {
  renderDashboard();
  renderReviews(reviews);
  initReviewInteractions();
  initReviewModal();
})();