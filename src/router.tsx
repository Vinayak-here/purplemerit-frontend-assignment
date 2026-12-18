import { createBrowserRouter } from 'react-router'
import { AuthLayout } from '@/layouts/auth-layout'
import { BookingsLayout } from '@/layouts/bookings-layout'
import { paths } from '@/lib/paths'
import { CheckInboxPage } from '@/pages/auth/check-inbox'
import { EmailExistingPage } from '@/pages/auth/email-existing'
import { EmailNewPage } from '@/pages/auth/email-new'
import { OtpPage } from '@/pages/auth/otp'
import { PhonePage } from '@/pages/auth/phone'
import { ProfilePage } from '@/pages/auth/profile'
import { ResetPasswordPage } from '@/pages/auth/reset-password'
import { SignInPage } from '@/pages/auth/sign-in'
import { WebsitePage } from '@/pages/auth/website'
import { AvailabilityPage } from '@/pages/bookings/availability'
import { CallsPage } from '@/pages/bookings/calls'
import { BookingsIntroPage } from '@/pages/bookings/intro'
import { LandingPage } from '@/pages/landing'
import { NotFoundPage } from '@/pages/not-found'

export const router = createBrowserRouter([
  {
    path: paths.landing,
    Component: LandingPage,
    children: [
      {
        Component: AuthLayout,
        children: [
          { path: paths.signIn, Component: SignInPage },
          { path: paths.emailExisting, Component: EmailExistingPage },
          { path: paths.emailNew, Component: EmailNewPage },
          { path: paths.phone, Component: PhonePage },
          { path: paths.otp, Component: OtpPage },
          { path: paths.resetPassword, Component: ResetPasswordPage },
          { path: paths.checkInbox, Component: CheckInboxPage },
          { path: paths.profile, Component: ProfilePage },
          { path: paths.website, Component: WebsitePage },
          { path: '*', Component: NotFoundPage },
        ],
      },
    ],
  },
  {
    Component: BookingsLayout,
    children: [
      { path: paths.calls, Component: CallsPage },
      { path: paths.bookingsIntro, Component: BookingsIntroPage },
      { path: paths.availability, Component: AvailabilityPage },
    ],
  },
])
