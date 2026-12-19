import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { FieldError } from '@/components/auth/field-error'
import { PhotoPicker } from '@/components/auth/photo-picker'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AuthSection } from '@/layouts/auth-layout'
import { useAuthStore } from '@/lib/account'
import { useAuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'
import { cleanUsername, isUsernameTaken, suggestUsernames } from '@/lib/profile'
import { cn } from '@/lib/utils'

export function ProfilePage() {
  const navigate = useNavigate()
  const authState = useAuthState()
  const saveAccount = useAuthStore((state) => state.saveAccount)
  const [firstName, setFirstName] = useState(authState.profile?.firstName ?? '')
  const [lastName, setLastName] = useState(authState.profile?.lastName ?? '')
  const [username, setUsername] = useState(authState.profile?.username ?? '')
  const [photo, setPhoto] = useState(authState.profile?.photo ?? '')
  const [photoError, setPhotoError] = useState<string | null>(null)
  const [taken, setTaken] = useState(false)

  const filled = firstName.trim() !== '' && lastName.trim() !== '' && username !== ''

  const changeUsername = (value: string) => {
    setUsername(cleanUsername(value))
    setTaken(false)
  }

  const handleContinue = async () => {
    const usernameTaken = isUsernameTaken(username)
    setTaken(usernameTaken)
    if (!photo) setPhotoError('A profile photo is required')
    if (usernameTaken || !photo) return

    const profile = { firstName: firstName.trim(), lastName: lastName.trim(), username, photo }
    const state = { ...authState, profile }
    saveAccount(state)
    // Keep the answers on this step too, so the browser's Back button finds them.
    await navigate(paths.profile, { replace: true, state })
    navigate(paths.website, { state })
  }

  return (
    <AuthSection className="font-inter sm:px-10">
      <title>Complete your profile | Creators.app</title>
      <h1 className="text-center text-[28px]/[34px] font-bold">Complete your profile</h1>
      <p className="text-center text-sm/[17px] text-muted-foreground">
        This is how fans will see you.
      </p>
      <PhotoPicker
        photo={photo}
        error={photoError}
        onPhoto={(cropped) => {
          setPhoto(cropped)
          setPhotoError(null)
        }}
        onError={setPhotoError}
      />
      <form
        className="flex flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault()
          handleContinue()
        }}
      >
        <div className="grid grid-cols-2 gap-3">
          <Field
            label="First Name"
            placeholder="First name"
            autoComplete="given-name"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
          />
          <Field
            label="Last Name"
            placeholder="Last name"
            autoComplete="family-name"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
          />
        </div>
        <Field
          label="Username"
          placeholder="Choose a username"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={taken}
          aria-describedby={taken ? 'username-error' : undefined}
          value={username}
          onChange={(event) => changeUsername(event.target.value)}
        >
          {taken && (
            <>
              <FieldError id="username-error">This username is already taken.</FieldError>
              <div className="type-error flex flex-wrap items-center gap-2 text-tertiary-foreground">
                Try:
                {suggestUsernames({ firstName, lastName, username }).map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    onClick={() => changeUsername(idea)}
                    className="cursor-pointer rounded-full bg-[#f2f2f5] px-2.5 py-1 text-primary hover:bg-border"
                  >
                    {idea}
                  </button>
                ))}
              </div>
            </>
          )}
        </Field>
        <p className="text-center text-xs/[15px] wrap-anywhere text-tertiary-foreground">
          creators.app/{username || 'username'}
        </p>
        <Button
          type="submit"
          size="xl"
          disabled={!filled || (!photo && photoError !== null)}
          className={cn(
            'font-medium',
            photo && 'bg-brand-500 hover:bg-brand-500/90',
            filled && 'disabled:bg-[#8a8a94] disabled:text-white',
          )}
        >
          Continue
        </Button>
      </form>
    </AuthSection>
  )
}

type FieldProps = ComponentProps<'input'> & { label: string }

function Field({ label, children, ...props }: FieldProps & { children?: ReactNode }) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px]/4 font-medium text-muted-foreground">
        {label}
      </label>
      <Input id={id} {...props} />
      {children}
    </div>
  )
}
