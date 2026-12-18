import { Placeholder } from '@/components/placeholder'
import { AuthSection } from '@/layouts/auth-layout'
import { paths } from '@/lib/paths'

export function EmailNewPage() {
  return (
    <AuthSection>
      <Placeholder
        title="Create a password"
        description="Placeholder for an email that is new here."
        links={[
          { to: paths.profile, label: 'Create account' },
        ]}
      />
    </AuthSection>
  )
}
