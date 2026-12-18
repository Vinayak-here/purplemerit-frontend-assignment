import { Plus } from 'lucide-react'
import { useRef, useState, type ChangeEvent } from 'react'
import { FieldError } from '@/components/auth/field-error'
import { PhotoCropper } from '@/components/auth/photo-cropper'
import { getPhotoError } from '@/lib/profile'
import { cn } from '@/lib/utils'

type PhotoPickerProps = {
  photo: string
  error: string | null
  onPhoto: (photo: string) => void
  onError: (message: string | null) => void
}

/** Round photo button. Picking a file checks it, then opens the crop pop-up. */
export function PhotoPicker({ photo, error, onPhoto, onError }: PhotoPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [picked, setPicked] = useState<{ src: string; fileName: string } | null>(null)

  const closeCropper = () => {
    if (picked) URL.revokeObjectURL(picked.src)
    setPicked(null)
  }

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    const message = getPhotoError(file)
    onError(message)
    if (!message) setPicked({ src: URL.createObjectURL(file), fileName: file.name })
    // Reset, so picking the same file again still counts as a change.
    event.target.value = ''
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        aria-label="Profile photo"
        className="hidden"
        onChange={handleFile}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        aria-describedby={error ? 'photo-error' : undefined}
        className="relative flex cursor-pointer flex-col items-center gap-1.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {photo ? (
          <>
            <img
              src={photo}
              alt=""
              className={cn(
                'size-[90px] rounded-full',
                error && 'border-2 border-destructive-ring',
              )}
            />
            <span className="text-[13px]/4 font-medium text-muted-foreground underline underline-offset-2">
              Replace Photo
            </span>
          </>
        ) : (
          <>
            <span className="sr-only">Upload a profile photo</span>
            <span
              className={cn(
                'flex size-[90px] items-center justify-center rounded-full bg-[#d9d9d9] text-[#808080]',
                error && 'border-2 border-destructive-ring',
              )}
            >
              <PersonIcon />
            </span>
            <span className="absolute right-0 bottom-0 flex size-[22px] items-center justify-center rounded-full bg-foreground text-white">
              <Plus aria-hidden className="size-3" strokeWidth={3} />
            </span>
          </>
        )}
      </button>
      {error && (
        <FieldError id="photo-error" className="text-destructive-strong">
          {error}
        </FieldError>
      )}
      {picked && (
        <PhotoCropper
          {...picked}
          onSave={(cropped) => {
            onPhoto(cropped)
            closeCropper()
          }}
          onCancel={closeCropper}
          onUnreadable={() => {
            onError("We couldn't open this file. Please use another PNG or JPG.")
            closeCropper()
          }}
        />
      )}
    </div>
  )
}

function PersonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="size-[45px]"
      aria-hidden
    >
      <circle cx={12} cy={7} r={4} />
      <path d="M5 18.5A4.5 4.5 0 0 1 9.5 14h5a4.5 4.5 0 0 1 4.5 4.5v.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" />
    </svg>
  )
}
