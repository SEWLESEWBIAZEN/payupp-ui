import { createBrowserRouter, useNavigate } from 'react-router-dom';
import RootLayout from '@/layouts/RootLayout';
import MarketplacePage from '@/features/marketplace/pages/MarketplacePage';
import AgentProfilePage from '@/features/agent-profile/pages/AgentProfilePage';
import CoSignerPage from '@/features/co-signer/pages/CoSignerPage';
import DisputePage from '@/features/dispute/pages/DisputePage';
import GuarantorPage from '@/features/guarantor/pages/GuarantorPage';
import NoAgentPage from '@/features/no-agent/pages/NoAgentPage';
import AdminDashboardPage from '@/features/admin/pages/AdminDashboardPage';
import PlatformFeesPage from '@/features/admin/pages/PlatformFeesPage';
import ReceiveMoneyPage from '@/features/agent-flow/pages/ReceiveMoneyPage';
import BecomeAgentApplication from '@/features/marketplace/components/BecomeAgentApplication';
import { BrowseOffers } from '@/features/marketplace/components/BrowseOffers';
import AgentsListPage from '@/features/marketplace/pages/AgentsListPage';
import { LoginPage } from '@/features/marketplace/components/LoginPage';
import { SignupPage } from '@/features/marketplace/components/SignupPage';

function LoginRoute() {
  const navigate = useNavigate();
  return <LoginPage onSignUp={() => navigate('/signup')} />;
}
function SignupRoute() {
  const navigate = useNavigate();
  return <SignupPage onLogin={() => navigate('/login')} />;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <MarketplacePage />,
      },
      {
        path: 'agents',
        element: <AgentsListPage />,
      },
      {
        path: 'browse-offers',
        element: <BrowseOffers />,
      },
      {
        path: 'how-it-works',
        element: <MarketplacePage />,
      },
      {
        path: 'agent-profile',
        element: <BecomeAgentApplication />,
      },
      {
        path: 'login',
        element: <LoginRoute />,
      },
      {
        path: 'signup',
        element: <SignupRoute />,
      },
      {
        path: 'co-signer',
        element: <CoSignerPage />,
      },
      {
        path: 'dispute',
        element: <DisputePage />,
      },
      {
        path: 'guarantor',
        element: <GuarantorPage />,
      },
      {
        path: 'no-agent',
        element: <NoAgentPage />,
      },
      {
        path: 'admin',
        element: <AdminDashboardPage />,
      },
      {
        path: 'admin/platform-fees',
        element: <PlatformFeesPage />,
      },
      {
        path: 'agent-flow/receive-money',
        element: <ReceiveMoneyPage />,
      },
    ],
  },
]);
