import { requireUserSession } from '../../../lib/dal';

export default async function AccountLayout({ children }) {
  await requireUserSession('/account');
  return children;
}
