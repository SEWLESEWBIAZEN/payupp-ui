export type PayoutMethod = 'cash_pickup' | 'bank_transfer' | 'mobile_money';
export type AgentType = 'all-in-one' | 'sending' | 'receiving';

/** Agent shape returned by the /agent/search API */
export interface SearchAgent {
  alias: string;
  country: string;
  currency: string;
  kyc_level: number;
  rating: number;
  /** When present, used for payout-method filtering */
  availableMethods?: PayoutMethod[];
}

export interface Agent {
  id: string;
  name: string;
  rating: number;
  reviewsCount: number;
  deliveryTime: string;
  exchangeRate: number;
  fee: number;
  verificationStatus: 'verified' | 'premium';
  availableMethods: PayoutMethod[];
  location: string;
  responseTime: string;
  type: AgentType;
  sendingCountry?: string;
  receivingCountry?: string;
}
export interface Currency {
  name: string;
  code: string;
  flag: string;
  countryName?: string;
}


/** GET /agent/calculate-rate?from=USD&to=RWF&amount=500 */
export interface CalculateRateParams {
  from: string;
  to: string;
  amount: string;
}

/** Response payload under `data` (matches API sample) */
export interface CalculateRateData {
  officialRate: number;
  payUppRate: number;
  recipientReceives: number;
  agentProfit: number;
}

/** Full API response shape (sample):
 * { fromCache, statusCode: 200, success: true, message: "Success", data: { officialRate, payUppRate, recipientReceives, agentProfit } }
 */
export interface CalculateRateApiResponse {
  fromCache: boolean;
  statusCode: number;
  success: boolean;
  message: string;
  data: CalculateRateData;
}