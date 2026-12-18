import { toast } from 'sonner'

/** For buttons in the design that lead to parts outside this project. */
export function showNotBuilt(label: string) {
  toast.info(`${label} isn't part of this demo.`)
}
