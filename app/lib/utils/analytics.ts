import posthog from 'posthog-js'

/**
 * Initialize PostHog with user data
 */
export const initializePostHog = (userId: string, userData?: any) => {
  if (typeof window !== 'undefined') {
    posthog.identify(userId, {
      email: userData?.email,
      name: userData?.name,
      role: userData?.role,
      ...userData,
    })
  }
}

/**
 * Track traveller events
 */
export const trackTrekClicked = (trekId: string, trekTitle: string) => {
  if (typeof window !== 'undefined') {
    posthog.capture('trek_clicked', {
      trek_id: trekId,
      trek_title: trekTitle,
    })
  }
}

export const trackTrekViewed = (trekId: string, trekTitle: string) => {
  if (typeof window !== 'undefined') {
    posthog.capture('trek_viewed', {
      trek_id: trekId,
      trek_title: trekTitle,
    })
  }
}

export const trackTrekListingViewed = () => {
  if (typeof window !== 'undefined') {
    posthog.capture('trek_listing_viewed')
  }
}

export const trackOperatorClicked = (operatorId: string, operatorName: string) => {
  if (typeof window !== 'undefined') {
    posthog.capture('operator_clicked', {
      operator_id: operatorId,
      operator_name: operatorName,
    })
  }
}

export const trackOperatorViewed = (operatorId: string, operatorName: string) => {
  if (typeof window !== 'undefined') {
    posthog.capture('operator_viewed', {
      operator_id: operatorId,
      operator_name: operatorName,
    })
  }
}

export const trackOperatorListingViewed = () => {
  if (typeof window !== 'undefined') {
    posthog.capture('operator_listing_viewed')
  }
}

export const trackOfferingViewed = (
  offeringId: string,
  offeringTitle: string,
  trekId: string,
) => {
  if (typeof window !== 'undefined') {
    posthog.capture('offering_viewed', {
      offering_id: offeringId,
      offering_title: offeringTitle,
      trek_id: trekId,
    })
  }
}

export const trackInquiryClicked = (
  offeringId: string,
  trekId: string,
  offeringTitle: string,
) => {
  if (typeof window !== 'undefined') {
    posthog.capture('inquiry_clicked', {
      offering_id: offeringId,
      trek_id: trekId,
      offering_title: offeringTitle,
    })
  }
}

export const trackLoginAttempted = (email: string) => {
  if (typeof window !== 'undefined') {
    posthog.capture('login_attempted', {
      email,
    })
  }
}

export const trackLoginSuccess = (userId: string, email: string) => {
  if (typeof window !== 'undefined') {
    posthog.capture('login_success', {
      user_id: userId,
      email,
    })
  }
}

export const trackSignupAttempted = (email: string) => {
  if (typeof window !== 'undefined') {
    posthog.capture('signup_attempted', {
      email,
    })
  }
}

export const trackSignupSuccess = (userId: string, email: string) => {
  if (typeof window !== 'undefined') {
    posthog.capture('signup_success', {
      user_id: userId,
      email,
    })
  }
}

export const trackProfileViewed = () => {
  if (typeof window !== 'undefined') {
    posthog.capture('profile_viewed')
  }
}

export const trackProfileUpdated = () => {
  if (typeof window !== 'undefined') {
    posthog.capture('profile_updated')
  }
}

/**
 * Track operator events
 */
export const trackDashboardViewed = () => {
  if (typeof window !== 'undefined') {
    posthog.capture('dashboard_viewed')
  }
}

export const trackTrekManagementViewed = () => {
  if (typeof window !== 'undefined') {
    posthog.capture('trek_management_viewed')
  }
}

export const trackTrekCreated = (trekId: string, trekTitle: string) => {
  if (typeof window !== 'undefined') {
    posthog.capture('trek_created', {
      trek_id: trekId,
      trek_title: trekTitle,
    })
  }
}

export const trackLeadsViewed = () => {
  if (typeof window !== 'undefined') {
    posthog.capture('leads_viewed')
  }
}

export const trackLeadStatusUpdated = (
  leadId: string,
  newStatus: string,
) => {
  if (typeof window !== 'undefined') {
    posthog.capture('lead_status_updated', {
      lead_id: leadId,
      new_status: newStatus,
    })
  }
}

export const trackBookingsViewed = () => {
  if (typeof window !== 'undefined') {
    posthog.capture('bookings_viewed')
  }
}

export const trackBookingStatusUpdated = (
  bookingId: string,
  newStatus: string,
) => {
  if (typeof window !== 'undefined') {
    posthog.capture('booking_status_updated', {
      booking_id: bookingId,
      new_status: newStatus,
    })
  }
}

export const trackUpcomingDeparturesViewed = () => {
  if (typeof window !== 'undefined') {
    posthog.capture('upcoming_departures_viewed')
  }
}

export const trackDepartureUpdated = (
  departureId: string,
  trekId: string,
) => {
  if (typeof window !== 'undefined') {
    posthog.capture('departure_updated', {
      departure_id: departureId,
      trek_id: trekId,
    })
  }
}

export const trackOnboardingStarted = () => {
  if (typeof window !== 'undefined') {
    posthog.capture('onboarding_started')
  }
}

export const trackOnboardingCompleted = (operatorId: string) => {
  if (typeof window !== 'undefined') {
    posthog.capture('onboarding_completed', {
      operator_id: operatorId,
    })
  }
}

/**
 * Clear user identity on logout
 */
export const clearPostHogUser = () => {
  if (typeof window !== 'undefined') {
    posthog.reset()
  }
}
