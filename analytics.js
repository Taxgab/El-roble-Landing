const viewedSectionIds = new Set();

function trackGaEvent(eventName, eventParams) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, eventParams);
}

function findWhatsAppLink(target) {
  if (!(target instanceof Element)) return null;
  return target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com"], a[href*="whatsapp.com/send"]');
}

function handleWhatsAppClick(event) {
  if (event.elRobleWhatsAppTracked) return;

  const whatsappLink = findWhatsAppLink(event.target);
  if (!whatsappLink) return;

  const ctaLocation = whatsappLink.dataset.ctaLocation;
  if (!ctaLocation) return;

  event.elRobleWhatsAppTracked = true;
  trackGaEvent('whatsapp_click', { cta_location: ctaLocation });
}

function isSectionVisibleEnough(entry) {
  if (!entry.isIntersecting) return false;

  const viewportHeight = window.innerHeight || 1;
  const visibleViewportRatio = entry.intersectionRect.height / viewportHeight;
  return entry.intersectionRatio >= 0.2 || visibleViewportRatio >= 0.35;
}

function markSectionViewed(section, sectionObserver) {
  const sectionId = section.dataset.sectionId;
  if (!sectionId || viewedSectionIds.has(sectionId)) return;

  viewedSectionIds.add(sectionId);
  trackGaEvent('section_view', { section_id: sectionId });
  sectionObserver?.unobserve(section);
}

function trackVisibleSectionsWithoutObserver(sections) {
  sections.forEach((section) => {
    const bounds = section.getBoundingClientRect();
    const isOnScreen = bounds.top < window.innerHeight && bounds.bottom > 0;
    if (isOnScreen) markSectionViewed(section);
  });
}

function observeSectionViews() {
  const sections = document.querySelectorAll('[data-section-id]');
  if (!sections.length) return;

  if (!('IntersectionObserver' in window)) {
    trackVisibleSectionsWithoutObserver(sections);
    return;
  }

  let sectionObserver = null;
  try {
    sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!isSectionVisibleEnough(entry)) return;
        markSectionViewed(entry.target, sectionObserver);
      });
    }, { threshold: [0, 0.2, 0.35] });
  } catch (error) {
    trackVisibleSectionsWithoutObserver(sections);
    return;
  }

  sections.forEach((section) => sectionObserver.observe(section));
}

if (!window.elRobleAnalyticsBound) {
  window.elRobleAnalyticsBound = true;
  document.addEventListener('click', handleWhatsAppClick);
  observeSectionViews();
}
