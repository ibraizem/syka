/**
 * SYKA — raccordement à votre site existant.
 * Aucune compilation. Modifier ce fichier, puis recharger la page.
 * Le numéro est repris de SYKA_Landing_ULTRA_LIGHT.html fourni précédemment.
 * Les valeurs null ne sont jamais affichées aux visiteurs.
 * Ajouter uniquement des photos et des URL de collection validées par SYKA.
 */
window.SYKA_CONFIG = {
  whatsappNumber: '212674146347',
  instagramUrl: 'https://www.instagram.com/syka.jewelry/',
  defaultMessage: 'Bonjour, je souhaite découvrir les créations SYKA.',
  // URL de votre catalogue validé, si disponible. Sinon le bouton renvoie aux collections.
  creationsUrl: null,
  // Photo réelle de la créatrice ou du travail en atelier. Aucune photo fictive par défaut.
  creatorImage: null,
  creatorImageAlt: null,
  // Les images par gamme/collection attendent une correspondance catalogue confirmée.
  destinations: {
    essential: { url: null, image: null, imageAlt: null, position: 'center' },
    signature: { url: null, image: null, imageAlt: null, position: 'center' },
    icon:      { url: null, image: null, imageAlt: null, position: 'center' },
    tumi:      { url: null, image: null, imageAlt: null, position: 'center' },
    sesa:      { url: null, image: null, imageAlt: null, position: 'center' },
    fafanto:   { url: null, image: null, imageAlt: null, position: 'center' },
    kra:       { url: null, image: null, imageAlt: null, position: 'center' }
  }
};
