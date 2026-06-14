(function () {
  'use strict';

  const crewData = [
    {
      name: 'MD Rokonuzzaman',
      role: 'Owner & CEO',
      desc: 'Founder & Driving force behind scaling local businesses globally',
      img:  'assets/agency/1.jpeg',
      socials: { linkedin: '#', twitter: '#' }
    },
    {
      name: 'MD Mobasher',
      role: 'Operations Manager',
      desc: 'Optimizing workflows and leading teams to deliver exceptional client results',
     img:  'assets/agency/2.jpeg',
      socials: { linkedin: '#', twitter: '#' }
    },
    {
      name: 'MD Munna',
      role: 'Senior Digital Marketer',
      desc: 'Mentoring the team while ensuring top-tier execution for every client',
      img:  'assets/agency/3.jpeg',
      socials: { linkedin: '#', github: '#' }
    },
    {
      name: 'MD Saikot',
      role: 'Reputation Specialist',
     desc: 'Executing daily operations with speed, accuracy, and maximum efficiency',
      img:  'assets/agency/4.jpeg',
      socials: { linkedin: '#', github: '#' }
    },
    {
      name: 'MD Mominur',
      role: 'SEO Executive',
      desc: 'Focused on delivering consistent quality and meeting client expectations every day',
      img:  'assets/agency/5.jpeg',
      socials: { linkedin: '#', twitter:'#' }
    },
    {
      name: 'MD Alamin',
      role: 'Junior Analyst',
      desc: 'Turning tasks into results through dedicated hard work and team collaboration',
      img:  'assets/agency/6.jpeg',
      socials: { linkedin: '#', twitter: '#' }
    }
  ];

  /* ─── 2. SVG ICONS ─────────────────────────────────────────── */
  const icons = {
    linkedin: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.79C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    twitter:  `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    github: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.83.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`
  };

  /* ─── 3. BUILD SOCIAL LINKS ──────────────────────────────────── */
  function buildSocials(socials) {
    return Object.entries(socials)
      .map(([platform, href]) => {
        return `<a href="${href}" class="node-social-btn" aria-label="${platform}" target="_blank" rel="noopener noreferrer">
          ${icons[platform] || ''}
        </a>`;
      })
      .join('');
  }

  /* ─── 4. BUILD A SINGLE CARD ────────────────────────────────── */
  function buildCard(member) {
    return `
      <article class="staff-node" role="listitem">
        <div class="node-frame">
          <img
            class="node-frame__img"
            src="${member.img}"
            alt="Photo of ${member.name}"
            loading="lazy"
            decoding="async"
          />
         <span class="node-badge">${member.role}</span>
        </div>
        <div class="node-meta">
          <p class="node-meta__name">${member.name}</p>
          <p class="node-meta__desc">${member.desc}</p>
          <div class="node-socials" aria-label="Social links for ${member.name}">
            ${buildSocials(member.socials)}
          </div>
        </div>
      </article>`;
  }

  /* ─── 5. RENDER GRID ────────────────────────────────────────── */
  function renderCrew() {
    const grid = document.getElementById('crwGrid');
    if (!grid) return;
    grid.innerHTML = crewData.map(buildCard).join('');
  }

  /* ─── 6. INIT ───────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderCrew);
  } else {
    renderCrew();
  }

})();