import { useConfig } from 'vike-react/useConfig'

export async function data() {
  const config = useConfig()
  // Known only in the browser
  config({ title: `No SSR (${navigator.language})` })
}
