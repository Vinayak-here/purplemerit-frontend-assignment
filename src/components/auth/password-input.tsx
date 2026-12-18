import { Eye, EyeOff } from 'lucide-react'
import { useState, type ComponentProps } from 'react'
import { Input } from '@/components/ui/input'

export function PasswordInput(props: Omit<ComponentProps<typeof Input>, 'type' | 'className'>) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye

  return (
    <div className="relative">
      <Input type={visible ? 'text' : 'password'} className="pr-13" {...props} />
      <button
        type="button"
        aria-label={visible ? 'Hide password' : 'Show password'}
        // Keep focus in the input, so toggling doesn't count as leaving the field.
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => setVisible(!visible)}
        className="absolute inset-y-0 right-2 my-auto flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Icon aria-hidden className="size-5" />
      </button>
    </div>
  )
}
