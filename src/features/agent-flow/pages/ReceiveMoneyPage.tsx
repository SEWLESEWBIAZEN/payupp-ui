import { ReceiveMoneyFlow } from '../components/ReceiveMoneyFlow';

export default function ReceiveMoneyPage() {
  return <ReceiveMoneyFlow 
    transfer={{
      id: 'TXN-12345',
      fromCountry: 'United States',
      toCountry: 'Kenya',
      fromFlag: '🇺🇸',
      toFlag: '🇰🇪',
      fromCurrency: 'USD',
      toCurrency: 'KES',
      senderName: 'Sarah Johnson',
      recipientPaymentMethod: 'M-Pesa',
      recipientAccountDetails: '+254712345678',
      sendAmount: '500.00',
      receiveAmount: '65,000.00',
      exchangeRate: 130,
      fee: '$25.00',
      deliveryTime: '5-15 minutes',
    }}
  />
}
