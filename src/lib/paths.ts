export const paths = {
  signIn: '/login',
  emailExisting: '/login/password',
  phone: '/login/phone',
  otp: '/login/verify',
  resetPassword: '/reset-password',
  checkInbox: '/reset-password/sent',
  emailNew: '/signup/password',
  profile: '/signup/profile',
  website: '/signup/website',
  calls: '/bookings',
  bookingsIntro: '/bookings/intro',
  availability: '/bookings/availability',
} as const
