import '@fontsource-variable/dm-sans'
import '@fontsource-variable/figtree'
import '@fontsource-variable/urbanist'

/** The colors and fonts a creator can pick for their website. */
export const colors = [
  { name: 'Purple', value: '#592eff' },
  { name: 'Charcoal', value: '#000100' },
  { name: 'Orange', value: '#ff4d00' },
  { name: 'Red', value: '#e9281f' },
]

export const fonts = ['Geist', 'Figtree', 'DM Sans', 'Urbanist'].map((name) => ({
  name,
  family: `"${name} Variable", system-ui, sans-serif`,
}))
