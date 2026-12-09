// External links for the whole site.
// An empty string makes the button show a "Link coming soon" state.
export const links = {
  /** The main (national) Facebook page. */
  facebook: '',
  /** Tika, a new way to report sexual harm. */
  tika: 'https://www.tika.org.nz',
  /**
   * Web3Forms access key. The "Get Involved" form emails each message to the address that owns the key.
   * Make a key at https://web3forms.com. The key is safe in public code.
   */
  web3formsKey: '53cda494-1b91-4745-974e-33bdfded2b2b',
}

/** Petitions that align with the movement. Add a petition here and it shows on the home page. */
export const petitions: { title: string; by: string; url: string }[] = [
  {
    title: 'No home detention for child sex offenders',
    by: 'The Road to Healing Aotearoa',
    url: 'https://petitions.parliament.nz/22060c9f-d5a1-4999-fe76-08df25138f3f?lang=en',
  },
  {
    title: 'Life sentences for child sex offenders',
    by: 'Equal is not enough',
    url: 'https://petitions.parliament.nz/d245fb8b-cbc1-491d-cceb-08df087aadbc',
  },
]
