import type { Analyzer, Result, Severity } from '../types';
import { formatDate, formatNumber } from 'client/utils/format';

// Returns count and details of how many users show up as infected
const checkGroup = (count: number, latest: string, who: string, severity: Severity): Result => {
  if (!count) {
    return { severity: 'pass', title: `No ${who}s known to be infected by infostealers` };
  }
  return {
    severity,
    title: `${formatNumber(count)} ${who}(s) infected by infostealers`,
    detail: latest && `Latest infection on ${formatDate(latest)}`,
  };
};

export const checkEmployees = (d: any) => {
  return checkGroup(d.employees, d.lastEmployee, 'employee', 'warning');
};

export const checkUsers = (d: any) => {
  return checkGroup(d.users, d.lastUser, 'user', 'info');
};

const infostealers: Analyzer = (d) => {
  return [checkEmployees(d), checkUsers(d)];
};

export default infostealers;
