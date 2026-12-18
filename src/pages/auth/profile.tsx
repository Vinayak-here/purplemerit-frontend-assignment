import { Placeholder } from '@/components/placeholder'
import { AuthSection } from '@/layouts/auth-layout'
import { paths } from '@/lib/paths'

export function ProfilePage() {
  return (
    <AuthSection>
      <Placeholder
        title="Complete your profile"
        description="Placeholder for the profile and photo screen."
        links={[
          { to: paths.website, label: 'Continue' },
        ]}
      />
    </AuthSection>
  )
}
