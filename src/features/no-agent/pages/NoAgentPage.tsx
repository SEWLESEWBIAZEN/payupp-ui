import { NoAgentsFoundView } from '../components/NoAgentsFoundView';

export default function NoAgentPage() {
  return <NoAgentsFoundView 
    sendAmount="1000"
    sendCurrency="GHS"
    receiveCurrency="USD"
    sendCurrencyFlag="🇬🇭"
    receiveCurrencyFlag="🇺🇸"
    onBack={() => console.log('Back to search')}
  />
}
