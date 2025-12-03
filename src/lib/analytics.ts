/**
 * Système d'analytics pour AFRIQUADIS
 * Tracking des événements et métriques utilisateur
 */

export type AnalyticsEvent = 
  | 'page_view'
  | 'user_identified'
  | 'diagnostic_started'
  | 'diagnostic_completed'
  | 'diagnostic_shared'
  | 'product_viewed'
  | 'product_added_to_cart'
  | 'checkout_started'
  | 'checkout_completed'
  | 'user_registered'
  | 'user_logged_in'
  | 'search_performed'
  | 'filter_applied'
  | 'social_post_created'
  | 'social_post_liked'
  | 'social_post_shared';

export interface AnalyticsProperties {
  [key: string]: string | number | boolean | null | undefined;
}

class Analytics {
  private isEnabled: boolean = true;
  private queue: Array<{ event: AnalyticsEvent; properties: AnalyticsProperties; timestamp: number }> = [];

  constructor() {
    this.init();
  }

  private init() {
    // Vérifier si analytics est désactivé en développement
    this.isEnabled = process.env.NODE_ENV === 'production' || 
                     process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true';

    // Flush la queue périodiquement
    if (this.isEnabled) {
      setInterval(() => this.flush(), 30000); // Toutes les 30 secondes
    }
  }

  /**
   * Track un événement
   */
  track(event: AnalyticsEvent, properties: AnalyticsProperties = {}) {
    if (!this.isEnabled) {
      console.log('[Analytics]', event, properties);
      return;
    }

    const analyticsData = {
      event,
      properties: {
        ...properties,
        timestamp: new Date().toISOString(),
        path: typeof window !== 'undefined' ? window.location.pathname : '',
        url: typeof window !== 'undefined' ? window.location.href : '',
        referrer: typeof document !== 'undefined' ? document.referrer : '',
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
      },
      timestamp: Date.now()
    };

    this.queue.push(analyticsData);

    // Envoyer immédiatement si la queue est pleine
    if (this.queue.length >= 10) {
      this.flush();
    }

    // Envoyer des événements critiques immédiatement
    const criticalEvents: AnalyticsEvent[] = [
      'checkout_completed',
      'user_registered',
      'diagnostic_completed'
    ];

    if (criticalEvents.includes(event)) {
      this.flush();
    }
  }

  /**
   * Envoyer les événements en queue au serveur
   */
  private async flush() {
    if (this.queue.length === 0) return;

    const events = [...this.queue];
    this.queue = [];

    try {
      await fetch('/api/analytics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ events }),
      });
    } catch (error) {
      console.error('[Analytics] Error sending events:', error);
      // Rejouer en cas d'erreur
      this.queue.unshift(...events);
    }
  }

  /**
   * Identifier un utilisateur
   */
  identify(userId: string, traits: AnalyticsProperties = {}) {
    if (!this.isEnabled) return;

    this.track('user_identified', { userId, ...traits });
  }

  /**
   * Suivre une vue de page
   */
  page(name: string, properties: AnalyticsProperties = {}) {
    this.track('page_view', { page: name, ...properties });
  }

  /**
   * Désactiver analytics
   */
  disable() {
    this.isEnabled = false;
  }

  /**
   * Réactiver analytics
   */
  enable() {
    this.isEnabled = true;
  }
}

// Instance singleton
export const analytics = new Analytics();

// Helpers pour les événements communs
export const trackDiagnostic = (step: string, properties?: AnalyticsProperties) => {
  analytics.track('diagnostic_started', { step, ...properties });
  if (step === 'completed') {
    analytics.track('diagnostic_completed', properties);
  }
};

export const trackProduct = (productId: string, action: 'viewed' | 'added_to_cart', properties?: AnalyticsProperties) => {
  if (action === 'viewed') {
    analytics.track('product_viewed', { productId, ...properties });
  } else if (action === 'added_to_cart') {
    analytics.track('product_added_to_cart', { productId, ...properties });
  }
};

export const trackCheckout = (step: string, properties?: AnalyticsProperties) => {
  if (step === 'started') {
    analytics.track('checkout_started', properties);
  } else if (step === 'completed') {
    analytics.track('checkout_completed', properties);
  }
};

export const trackSocial = (action: 'post_created' | 'post_liked' | 'post_shared', properties?: AnalyticsProperties) => {
  switch (action) {
    case 'post_created':
      analytics.track('social_post_created', properties);
      break;
    case 'post_liked':
      analytics.track('social_post_liked', properties);
      break;
    case 'post_shared':
      analytics.track('social_post_shared', properties);
      break;
  }
};

