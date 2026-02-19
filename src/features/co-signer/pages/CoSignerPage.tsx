import { useNavigate } from 'react-router-dom';
import CoSignerApplication from '../components/CoSignerApplication';

export default function CoSignerPage() {
  const navigate = useNavigate();

  return (
    <CoSignerApplication
      agentName="John Doe"
      onComplete={() => console.log('Co-signer application completed')}
      onBack={() => navigate(-1)}
    />
  );
}
