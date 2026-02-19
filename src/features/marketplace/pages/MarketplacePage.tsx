import { useLocation } from 'react-router-dom';
import { PayUppMarketplace } from '../components/PayUppMarketplace';

export default function MarketplacePage() {
  const { pathname } = useLocation();
  const initialPage = 
  pathname === '/browse-offers' 
  ? 'browse-offers' 
  : pathname === '/how-it-works' 
  ? 'how-it-works' 
  : 'home';
  return <PayUppMarketplace initialPage={initialPage} />;
}
