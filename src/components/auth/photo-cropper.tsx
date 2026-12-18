import { Image, TriangleAlert } from 'lucide-react'
import { Dialog as DialogPrimitive, Slider } from 'radix-ui'
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogPortal } from '@/components/ui/dialog'
import { uploadPhoto } from '@/lib/profile'

type PhotoCropperProps = {
  /** Object URL of the picked file. */
  src: string
  fileName: string
  onSave: (photo: string) => void
  onCancel: () => void
  /** The browser could not read the file as an image. */
  onUnreadable: () => void
}

// Positions and sizes are measured in crop circles: 1 is the width of the circle.
const ringShare = 280 / 376 // circle width compared with the preview width
const minZoom = 1 // the photo just covers the circle
const maxZoom = 3.4
const startZoom = 460 / 280
const outputSize = 320

const arrowSteps: Record<string, [number, number]> = {
  ArrowLeft: [-0.03, 0],
  ArrowRight: [0.03, 0],
  ArrowUp: [0, -0.03],
  ArrowDown: [0, 0.03],
}

const clamp = (value: number, limit: number) => Math.min(limit, Math.max(-limit, value))

/** Pop-up to move and zoom a photo inside a circle, then upload it. */
export function PhotoCropper({ src, fileName, onSave, onCancel, onUnreadable }: PhotoCropperProps) {
  const imageRef = useRef<HTMLImageElement>(null)
  const attempts = useRef(0)
  const cancelled = useRef(false)
  const [aspect, setAspect] = useState<number | null>(null)
  const [zoom, setZoom] = useState(startZoom)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [status, setStatus] = useState<'editing' | 'saving' | 'failed' | 'retrying'>('editing')

  const failed = status === 'failed' || status === 'retrying'
  const busy = status === 'saving' || status === 'retrying'

  const width = Math.max(aspect ?? 1, 1) * zoom
  const height = Math.max(1 / (aspect ?? 1), 1) * zoom
  // Keep the circle filled, also after zooming out.
  const x = clamp(offset.x, (width - 1) / 2)
  const y = clamp(offset.y, (height - 1) / 2)

  const handleDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (busy || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    const ring = event.currentTarget.clientWidth * ringShare
    setOffset({ x: x + event.movementX / ring, y: y + event.movementY / ring })
  }

  const handleArrowKeys = (event: KeyboardEvent) => {
    const step = arrowSteps[event.key]
    if (!step || busy) return
    event.preventDefault()
    setOffset({ x: x + step[0], y: y + step[1] })
  }

  // Move the photo along with the zoom, so the middle of the circle stays in place.
  const changeZoom = (value: number) => {
    setZoom(value)
    setOffset({ x: (x * value) / zoom, y: (y * value) / zoom })
  }

  const crop = () => {
    const image = imageRef.current!
    const side = image.naturalWidth / width
    const left = image.naturalWidth / 2 - (x + 0.5) * side
    const top = image.naturalHeight / 2 - (y + 0.5) * side
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = outputSize
    const context = canvas.getContext('2d')!
    // JPEG has no transparency, so see-through PNGs get a white background.
    context.fillStyle = '#fff'
    context.fillRect(0, 0, outputSize, outputSize)
    context.drawImage(image, left, top, side, side, 0, 0, outputSize, outputSize)
    return canvas.toDataURL('image/jpeg', 0.9)
  }

  const save = async () => {
    setStatus(failed ? 'retrying' : 'saving')
    const photo = crop()
    attempts.current += 1
    const uploaded = await uploadPhoto(fileName, attempts.current)
    if (cancelled.current) return
    if (uploaded) onSave(photo)
    else setStatus('failed')
  }

  const cancel = () => {
    cancelled.current = true
    onCancel()
  }

  return (
    <Dialog open onOpenChange={cancel}>
      <DialogPortal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 overflow-y-auto bg-white/[0.17]">
          <div className="flex min-h-full items-center justify-center px-4 py-10">
            <DialogPrimitive.Content
              onInteractOutside={(event) => event.preventDefault()}
              className="flex w-full max-w-[440px] flex-col gap-5 rounded-[20px] bg-card p-6 font-inter shadow-[0_12px_40px_0_#00000040] outline-none sm:p-8"
            >
              <DialogPrimitive.Title className="text-center text-[22px]/[27px] font-bold">
                {failed ? 'Upload failed' : 'Crop your photo'}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="text-center text-[13px]/4 text-muted-foreground">
                {failed
                  ? 'Check your connection and try again.'
                  : 'For best results, use a PNG or JPG image at least 300 × 300px.'}
              </DialogPrimitive.Description>

              {failed && (
                <div
                  role="alert"
                  className="flex aspect-square flex-col items-center justify-center gap-3.5 rounded-xl bg-background"
                >
                  <span className="flex size-14 items-center justify-center rounded-full bg-card">
                    <TriangleAlert aria-hidden className="size-7" />
                  </span>
                  <p className="text-sm/[17px] font-medium">Upload failed</p>
                </div>
              )}

              {/* Only hidden when the upload fails, so Try Again still has the same crop. */}
              <div className={failed ? 'hidden' : 'contents'}>
                <div
                  role="group"
                  aria-label="Photo position. Drag, or use the arrow keys."
                  tabIndex={0}
                  onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
                  onPointerMove={handleDrag}
                  onKeyDown={handleArrowKeys}
                  className="relative aspect-square cursor-grab touch-none overflow-hidden rounded-xl bg-background outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing"
                >
                  <img
                    ref={imageRef}
                    src={src}
                    alt=""
                    draggable={false}
                    onLoad={({ currentTarget: image }) =>
                      setAspect(image.naturalWidth / image.naturalHeight)
                    }
                    onError={onUnreadable}
                    className="absolute max-w-none -translate-1/2"
                    style={{
                      width: `${width * ringShare * 100}%`,
                      left: `${50 + x * ringShare * 100}%`,
                      top: `${50 + y * ringShare * 100}%`,
                      visibility: aspect ? 'visible' : 'hidden',
                    }}
                  />
                  <span
                    className="pointer-events-none absolute top-1/2 left-1/2 aspect-square -translate-1/2 rounded-full border-2 border-white shadow-[0_0_0_2000px_#0000004d]"
                    style={{ width: `${ringShare * 100}%` }}
                  />
                </div>

                <div className="flex items-center gap-3.5">
                  <Image aria-hidden className="size-4 shrink-0" />
                  <Slider.Root
                    min={minZoom}
                    max={maxZoom}
                    step={0.01}
                    value={[zoom]}
                    onValueChange={([value]) => changeZoom(value)}
                    disabled={busy}
                    className="relative flex h-5 flex-1 touch-none items-center"
                  >
                    <Slider.Track className="h-1 w-full rounded-full bg-border" />
                    <Slider.Thumb
                      aria-label="Zoom"
                      className="block size-[18px] cursor-pointer rounded-full border border-primary bg-card shadow-[0_1px_3px_0_#00000026] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    />
                  </Slider.Root>
                  <Image aria-hidden className="size-5 shrink-0" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="xl"
                  onClick={cancel}
                  className="flex-[158] px-2 text-sm font-medium text-muted-foreground"
                >
                  Cancel
                </Button>
                <Button
                  size="xl"
                  onClick={save}
                  disabled={!aspect || busy}
                  className="flex-[206] px-2 font-medium"
                >
                  {busy ? 'Saving…' : failed ? 'Try Again' : 'Save Photo'}
                </Button>
              </div>
            </DialogPrimitive.Content>
          </div>
        </DialogPrimitive.Overlay>
      </DialogPortal>
    </Dialog>
  )
}
