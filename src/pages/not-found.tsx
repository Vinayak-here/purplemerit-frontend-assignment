import { Placeholder } from '@/components/placeholder'
import { AuthSection } from '@/layouts/auth-layout'
import { paths } from '@/lib/paths'

export function NotFoundPage() {
  return (
    <AuthSection>
      <Placeholder
        title="Page not found"
        description="This page doesn't exist."
        links={[{ to: paths.signIn, label: 'Back to sign in' }]}
      />
    </AuthSection>
  )
}
