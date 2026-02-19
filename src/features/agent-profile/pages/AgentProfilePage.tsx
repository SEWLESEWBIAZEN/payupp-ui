import { useNavigate } from 'react-router-dom';
import AgentProfilePageComponent from '../components/AgentProfilePage';

export default function AgentProfilePage() {
  const navigate = useNavigate();

  const mockAgentData = {
    name: 'Jane Smith',
    email: 'jane.smith@agent.com',
    phone: '+254 712 345 678',
    location: 'Nairobi, Kenya',
    joinedDate: 'November 2023',
    avatar: undefined,
    agentId: 'AGT-2024-001'
  };

  return (
    <AgentProfilePageComponent
      agentData={mockAgentData}
      onBack={() => navigate(-1)}
    />
  );
}
