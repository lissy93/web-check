import net from 'net';
import middleware from './_common/middleware.js';
import { httpGet, APP_UA } from './_common/http.js';
import { parseTarget, baseDomain } from './_common/parse-target.js';
import { upstreamError } from './_common/upstream.js';

const HUDSON_ROCK_URL = 'https://cavalier.hudsonrock.com/api/json/v2/osint-tools/search-by-domain';

// Gets the most common named stealers used for a given company
const topFamilies = (families = {}) => {
  const amountToShow = 8;
  const skip = ['total', 'UNKNOWN', 'Generic Stealer'];
  const named = Object.entries(families).filter(([name]) => !skip.includes(name));
  named.sort((a, b) => b[1] - a[1]);
  return named.slice(0, amountToShow).map(([name]) => name);
};

// Count the infostealer infections that took logins for the registrable domain
const infostealersHandler = async (url) => {
  const { hostname } = parseTarget(url);
  if (net.isIP(hostname)) {
    return { skipped: 'Infostealer lookups apply to domains, not IP addresses' };
  }
  const domain = baseDomain(hostname);
  try {
    const { data } = await httpGet(HUDSON_ROCK_URL, {
      params: { domain },
      timeout: 20000,
      headers: { 'user-agent': APP_UA },
    });
    if (typeof data?.total !== 'number') {
      throw new Error('Unexpected response');
    }
    return {
      domain,
      employees: data.employees,
      users: data.users,
      thirdParties: data.third_parties,
      lastEmployee: data.employees ? data.last_employee_compromised : null,
      lastUser: data.users ? data.last_user_compromised : null,
      families: topFamilies(data.stealerFamilies),
    };
  } catch (error) {
    if (error.response?.status === 400) {
      return { skipped: 'No results for this domain (yet)' };
    }
    return upstreamError(error, 'Hudson Rock');
  }
};

export const handler = middleware(infostealersHandler);
export default handler;
