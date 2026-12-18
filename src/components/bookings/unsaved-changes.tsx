import { Dialog } from 'radix-ui'
import { useState } from 'react'
import { PopUp } from '@/components/bookings/pop-up'
import { Button } from '@/components/ui/button'

type UnsavedChangesProps = {
  open: boolean
  title: string
  message: string
  saveLabel: string
  stayLabel: string
  saving: boolean
  onSave: () => void
  onDiscard: () => void
  onStay: () => void
}

/** Asks what to do with unsaved changes before they would be lost. */
export function UnsavedChanges({ open, onStay, ...question }: UnsavedChangesProps) {
  return (
    <PopUp
      open={open}
      onOpenChange={(nowOpen) => {
        if (!nowOpen && !question.saving) onStay()
      }}
      className="max-w-[440px] sm:p-6"
    >
      <Question {...question} />
    </PopUp>
  )
}

type QuestionProps = Omit<UnsavedChangesProps, 'open' | 'onStay'>

function Question({
  title,
  message,
  saveLabel,
  stayLabel,
  saving,
  onSave,
  onDiscard,
}: QuestionProps) {
  // Saving clears the list of changes, so keep the first text while the pop-up closes.
  const [text] = useState(message)
  const button = 'h-[42px] flex-1 rounded-[10px] px-3 text-sm/[18px]'

  return (
    <div className="flex flex-col gap-3.5">
      <Dialog.Title className="text-lg/[23px] font-semibold text-primary">{title}</Dialog.Title>
      <p className="text-sm/[21px] text-muted-foreground">{text}</p>
      <div className="flex gap-2.5">
        <Button
          variant="outline"
          disabled={saving}
          onClick={onDiscard}
          className={`${button} bg-card text-primary`}
        >
          Discard
        </Button>
        <Button disabled={saving} onClick={onSave} className={button}>
          {saving ? 'Saving…' : saveLabel}
        </Button>
      </div>
      <Dialog.Close
        disabled={saving}
        className="cursor-pointer self-center rounded-sm text-[13px]/[17px] font-semibold outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
      >
        {stayLabel}
      </Dialog.Close>
    </div>
  )
}
