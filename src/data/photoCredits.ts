export type CreditLink = {
  name: string;
  href: string;
};

export type PhotoCredit = {
  subject: string;
  source: CreditLink;
  author?: CreditLink;
  licence?: string;
};

export const mtTaranakiCredit: PhotoCredit = {
  subject: 'Mt Taranaki',
  author: { name: 'Sophie Turner', href: 'https://unsplash.com/@sophie_turner' },
  source: {
    name: 'Unsplash',
    href: 'https://unsplash.com/photos/mount-taranaki-reflection-in-pouaki-tarns-LZVmvKlchM0',
  },
};

export const teRewaRewaBridgeCredit: PhotoCredit = {
  subject: 'Te Rewa Rewa Bridge',
  licence: 'public domain (CC0)',
  source: {
    name: 'Hippopx',
    href: 'https://www.hippopx.com/en/taranaki-bridge-mountain-new-zealand-nature-landscape-blue-407565',
  },
};
