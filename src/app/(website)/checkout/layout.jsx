import { requireUserSession } from '../../../lib/dal';

export default async function CheckoutLayout({ children }) {
  await requireUserSession('/checkout');
  return children;
}
