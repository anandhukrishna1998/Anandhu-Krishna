// The public contact address, shared by the site data and the Worker's
// fallback copy, so a changed address is changed once.
export const contactEmail = 'anandhukrishna091@gmail.com'

// Validation copy shared by the page (native bubbles) and the Worker (HTTP
// errors), so the two cannot drift. `tooLarge` is only used by the Worker.
export const validationMessages = {
  en: {
    tooLarge: 'Request is too large.',
    name: 'Add your name.',
    email: 'Enter a valid email address.',
    message: 'Write a few words about the project.',
  },
  fr: {
    tooLarge: 'La demande est trop volumineuse.',
    name: 'Ajoutez votre nom.',
    email: 'Saisissez une adresse e‑mail valide.',
    message: 'Écrivez quelques mots sur le projet.',
  },
} as const
