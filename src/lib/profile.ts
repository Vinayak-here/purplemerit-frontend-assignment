export type Profile = {
  firstName: string
  lastName: string
  username: string
  /** The cropped photo as a data URL. */
  photo: string
}

const maxPhotoBytes = 5 * 1024 * 1024

/** Returns the message to show, or null when the file can be used. */
export function getPhotoError(file: File) {
  if (!['image/png', 'image/jpeg'].includes(file.type)) {
    return "This file type isn't supported. Please use a PNG or JPG under 5MB."
  }
  if (file.size > maxPhotoBytes) {
    return 'This file is too large. Please use a PNG or JPG under 5MB.'
  }
  return null
}

// Mocked: there is no server. It fails while offline, and on the first try for
// a file with "fail" in its name, so the error screen can be seen.
export async function uploadPhoto(fileName: string, attempt: number) {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return navigator.onLine && !(attempt === 1 && /fail/i.test(fileName))
}

// Mocked: stands in for the "is this username free?" check.
const takenUsernames = ['aanya']

export function isUsernameTaken(username: string) {
  return takenUsernames.includes(username)
}

/** Keeps only what can go in a creators.app/username link. */
export function cleanUsername(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9._]/g, '')
    .slice(0, 30)
}

export function suggestUsernames({ firstName, lastName, username }: Omit<Profile, 'photo'>) {
  const first = cleanUsername(firstName)
  const last = cleanUsername(lastName)
  const ideas = [`its${username}`]
  if (last) ideas.unshift(`${username}_${last[0]}`)
  if (first && last) ideas.unshift(`${first}.${last}`)
  return [...new Set(ideas)].filter((idea) => !isUsernameTaken(idea))
}
