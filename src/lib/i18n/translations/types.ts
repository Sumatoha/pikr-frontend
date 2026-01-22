export interface Translations {
  common: {
    loading: string;
    error: string;
    success: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    back: string;
    next: string;
    submit: string;
    close: string;
    search: string;
    filter: string;
    all: string;
    yes: string;
    no: string;
    or: string;
  };

  nav: {
    home: string;
    dashboard: string;
    businesses: string;
    reviews: string;
    qrCodes: string;
    settings: string;
    logout: string;
    login: string;
    register: string;
  };

  landing: {
    hero: {
      title: string;
      subtitle: string;
      cta: string;
      secondaryCta: string;
    };
    features: {
      title: string;
      subtitle: string;
      qr: {
        title: string;
        description: string;
      };
      mobile: {
        title: string;
        description: string;
      };
      analytics: {
        title: string;
        description: string;
      };
      widget: {
        title: string;
        description: string;
      };
    };
    pricing: {
      title: string;
      subtitle: string;
      free: {
        name: string;
        price: string;
        period: string;
        features: readonly string[];
        cta: string;
      };
      pro: {
        name: string;
        price: string;
        period: string;
        features: readonly string[];
        cta: string;
        popular: string;
      };
      enterprise: {
        name: string;
        price: string;
        period: string;
        features: readonly string[];
        cta: string;
      };
    };
    cta: {
      title: string;
      subtitle: string;
      button: string;
    };
    footer: {
      copyright: string;
      privacy: string;
      terms: string;
    };
  };

  auth: {
    login: {
      title: string;
      subtitle: string;
      email: string;
      emailPlaceholder: string;
      password: string;
      passwordPlaceholder: string;
      submit: string;
      forgotPassword: string;
      noAccount: string;
      register: string;
      error: string;
    };
    register: {
      title: string;
      subtitle: string;
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      password: string;
      passwordPlaceholder: string;
      confirmPassword: string;
      confirmPasswordPlaceholder: string;
      submit: string;
      hasAccount: string;
      login: string;
      terms: string;
      termsLink: string;
      and: string;
      privacyLink: string;
    };
    forgotPassword: {
      title: string;
      subtitle: string;
      email: string;
      emailPlaceholder: string;
      submit: string;
      backToLogin: string;
      success: string;
    };
  };

  review: {
    title: string;
    subtitle: string;
    rating: string;
    ratingRequired: string;
    name: string;
    namePlaceholder: string;
    nameRequired: string;
    comment: string;
    commentPlaceholder: string;
    commentRequired: string;
    submit: string;
    submitting: string;
    thankYou: {
      title: string;
      subtitle: string;
      highRating: string;
      lowRating: string;
      another: string;
    };
    wall: {
      title: string;
      empty: string;
      loadMore: string;
    };
  };

  dashboard: {
    title: string;
    welcome: string;
    stats: {
      totalReviews: string;
      averageRating: string;
      thisMonth: string;
      businesses: string;
    };
    recentReviews: string;
    noReviews: string;
    viewAll: string;
  };

  businesses: {
    title: string;
    add: string;
    empty: string;
    emptySubtitle: string;
    form: {
      name: string;
      namePlaceholder: string;
      description: string;
      descriptionPlaceholder: string;
      category: string;
      categoryPlaceholder: string;
      address: string;
      addressPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      website: string;
      websitePlaceholder: string;
      googleMaps: string;
      googleMapsPlaceholder: string;
      twoGis: string;
      twoGisPlaceholder: string;
      instagram: string;
      instagramPlaceholder: string;
      logo: string;
      submit: string;
      update: string;
    };
    categories: {
      restaurant: string;
      cafe: string;
      shop: string;
      service: string;
      beauty: string;
      health: string;
      education: string;
      entertainment: string;
      other: string;
    };
    card: {
      reviews: string;
      rating: string;
      viewQr: string;
      viewReviews: string;
      edit: string;
      delete: string;
    };
    deleteConfirm: {
      title: string;
      message: string;
      confirm: string;
      cancel: string;
    };
  };

  reviews: {
    title: string;
    filter: {
      all: string;
      pending: string;
      approved: string;
      rejected: string;
    };
    status: {
      pending: string;
      approved: string;
      rejected: string;
    };
    actions: {
      approve: string;
      reject: string;
      delete: string;
      reply: string;
    };
    empty: string;
    reply: {
      title: string;
      placeholder: string;
      submit: string;
    };
  };

  qr: {
    title: string;
    download: string;
    regenerate: string;
    regenerateConfirm: string;
    instructions: {
      title: string;
      step1: string;
      step2: string;
      step3: string;
    };
    preview: string;
    link: string;
    copy: string;
    copied: string;
  };

  settings: {
    title: string;
    profile: {
      title: string;
      name: string;
      email: string;
      phone: string;
      save: string;
    };
    password: {
      title: string;
      current: string;
      new: string;
      confirm: string;
      save: string;
    };
    notifications: {
      title: string;
      email: string;
      emailDescription: string;
      push: string;
      pushDescription: string;
    };
    language: {
      title: string;
      select: string;
    };
    danger: {
      title: string;
      deleteAccount: string;
      deleteWarning: string;
    };
  };

  errors: {
    required: string;
    invalidEmail: string;
    passwordMin: string;
    passwordMatch: string;
    networkError: string;
    somethingWrong: string;
    notFound: string;
    unauthorized: string;
  };
}
