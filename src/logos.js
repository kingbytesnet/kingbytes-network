import imagotipo from './assets/logos/imagotipo.webp'
import imagotipoWhite from './assets/logos/imagotipo-white.webp'
import isotipo from './assets/logos/isotipo.webp'
import isotipoWhite from './assets/logos/isotipo-white.webp'

const sets = {
  light: { imagotipo, isotipo },
  dark: { imagotipo: imagotipoWhite, isotipo: isotipoWhite },
}

export function logosForTheme(resolved) {
  return resolved === 'dark' ? sets.dark : sets.light
}
