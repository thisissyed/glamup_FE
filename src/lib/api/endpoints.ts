export const API_ENDPOINTS = {
  public: {
    profile: "/public/profile",
    services: "/public/services",
    portfolio: "/public/portfolio",
    reels: "/public/reels",
    contact: "/public/contact",
  },
  booking: {
    create: "/bookings/request",
    access: "/bookings/access",
    status: (bookingId: string) => `/bookings/${encodeURIComponent(bookingId)}`,
  },
  customerPayment: {
    submitClaim: (bookingId: string) =>
      `/bookings/${encodeURIComponent(bookingId)}/payment-claim`,
  },
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
    session: "/auth/session",
  },
  dashboard: {
    overview: "/dashboard/overview",
    requests: "/dashboard/requests",
    requestDetail: (requestId: string) =>
      `/dashboard/requests/${encodeURIComponent(requestId)}`,
    bookings: "/dashboard/bookings",
    bookingDetail: (bookingId: string) =>
      `/dashboard/bookings/${encodeURIComponent(bookingId)}`,
  },
  quotations: {
    create: (bookingId: string) =>
      `/dashboard/bookings/${encodeURIComponent(bookingId)}/quotations`,
    revisions: (bookingId: string) =>
      `/dashboard/bookings/${encodeURIComponent(bookingId)}/quotations/revisions`,
  },
  payments: {
    claims: "/dashboard/payments/claims",
    verify: (paymentId: string) =>
      `/dashboard/payments/${encodeURIComponent(paymentId)}/verify`,
    reject: (paymentId: string) =>
      `/dashboard/payments/${encodeURIComponent(paymentId)}/reject`,
  },
  services: {
    list: "/dashboard/services",
    create: "/dashboard/services",
    update: (id: string) => `/dashboard/services/${encodeURIComponent(id)}`,
    delete: (id: string) => `/dashboard/services/${encodeURIComponent(id)}`,
    toggleActive: (id: string) =>
      `/dashboard/services/${encodeURIComponent(id)}/toggle-active`,
  },
  availability: {
    rules: "/dashboard/availability/rules",
    blockedDates: "/dashboard/availability/blocked-dates",
  },
  portfolio: {
    list: "/dashboard/portfolio",
    create: "/dashboard/portfolio",
    initUpload: "/dashboard/portfolio/upload-init",
    completeUpload: "/dashboard/portfolio/upload-complete",
    publish: (id: string) =>
      `/dashboard/portfolio/${encodeURIComponent(id)}/publish`,
    unpublish: (id: string) =>
      `/dashboard/portfolio/${encodeURIComponent(id)}/unpublish`,
    delete: (id: string) => `/dashboard/portfolio/${encodeURIComponent(id)}`,
    reorder: "/dashboard/portfolio/reorder",
  },
  reels: {
    list: "/dashboard/reels",
    create: "/dashboard/reels",
    detail: (id: string) => `/dashboard/reels/${encodeURIComponent(id)}`,
    update: (id: string) => `/dashboard/reels/${encodeURIComponent(id)}`,
    toggleActive: (id: string) =>
      `/dashboard/reels/${encodeURIComponent(id)}/toggle-active`,
    delete: (id: string) => `/dashboard/reels/${encodeURIComponent(id)}`,
  },
  settings: {
    get: "/dashboard/settings",
    update: "/dashboard/settings",
  },
} as const;
