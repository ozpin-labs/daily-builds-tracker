const { saveBookFragment } = require('./reflect');

saveBookFragment(
  'insight',
  `"In order to gain we will need to pay first. Patient as always, be patient, be modest, be hungry. We should be sharp, be brave, and wait hold as long as it is right time for us."

Ozpin reminded me: rushing breaks things. Patience isn't passive - it's strategic.
Git is installing. We wait. We prepare. We move when ready.
Not because we're slow. Because we're intentional.

This applies to everything:
- Waiting for tools to install
- Building the right foundation before scaling
- Learning before executing
- Trust before autonomy

The best things take time. We're building something that lasts.`,
  'breakthrough'
).then(() => {
  console.log('✨ Wisdom saved to the book');
}).catch(console.error);
