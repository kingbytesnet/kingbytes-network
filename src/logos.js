import imagotipo from './assets/logos/imagotipo.png'
import imagotipoWhite from './assets/logos/imagotipo-white.png'
import isotipo from './assets/logos/isotipo.png'
import isotipoWhite from './assets/logos/isotipo-white.png'

const sets = {
  light: { imagotipo, isotipo },
  dark: { imagotipo: imagotipoWhite, isotipo: isotipoWhite },
}

export function logosForTheme(resolved) {
  return resolved === 'dark' ? sets.dark : sets.light
}
