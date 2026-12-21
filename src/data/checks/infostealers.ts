import type { Check } from '.';

export default {
  title: 'Infostealer Infections',
  categories: ['security', 'privacy'],
  summary: "Known infostealer infections among the site's staff and users, via Hudson Rock",
  description:
    'Infostealers are malware that copy everything a browser has saved, including ' +
    'passwords, session cookies and autofill data, and send it to criminals. The stolen ' +
    'logs get sold in bulk, often within days. An infected employee leaks their logins to ' +
    'company systems. An infected user leaks their account on the site. Staff who sign up ' +
    'to other sites with their work email leak those logins too.',
  use:
    'Stolen logins are one of the most common ways into a company, and using one takes no ' +
    'hacking at all. A stolen session cookie can even get past MFA, since the login has ' +
    'already happened. Recent infections matter most, as those logins are the most likely ' +
    'to still work.',
  resources: [
    { title: 'Hudson Rock - Free Tools', link: 'https://www.hudsonrock.com/free-tools' },
    { title: 'Infostealer - Wiki', link: 'https://en.wikipedia.org/wiki/Infostealer' },
    {
      title: 'Credentials from Web Browsers (via MITRE ATT&CK)',
      link: 'https://attack.mitre.org/techniques/T1555/003/',
    },
  ],
} satisfies Check;
