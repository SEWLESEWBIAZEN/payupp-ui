import { useNavigate } from 'react-router-dom';
import GuarantorApplication from '../components/GuarantorApplication';

export default function GuarantorPage() {
  const navigate = useNavigate();

  return (
    <GuarantorApplication
      onComplete={() => console.log('Guarantor application completed')}
      onBack={() => navigate(-1)}
    />
  );
}
