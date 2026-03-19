export function trackPageView() {
  console.log(`[Analytics] Page viewed: ${window.location.pathname}`);
  try {
    const history = JSON.parse(localStorage.getItem('sp_analytics') || '[]');
    history.push({
      path: window.location.pathname,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('sp_analytics', JSON.stringify(history));
  } catch (e) {
    console.error('Analytics error', e);
  }
}

export function trackEvent(category, action, label) {
  console.log(`[Analytics] Event: [${category}] ${action} - ${label}`);
}
