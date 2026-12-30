export const socials = {
  Telegram: 'https://t.me/kdesi_ee',
  Behance: 'https://www.behance.net/kirillpopov25',
  Dribbble: 'https://dribbble.com/letter22211',
  Fiverr: '',
};

export function publicContacts(config = socials) {
  return Object.entries(config).filter(([name, href]) => {
    if (!href) return false;
    if (name !== 'Fiverr') return true;
    return /^https:\/\/(www\.)?fiverr\.com\/(?!seller_dashboard\b|dashboard\b|users\b|login\b|inbox\b)[\w-]+\/?$/i.test(href);
  });
}
