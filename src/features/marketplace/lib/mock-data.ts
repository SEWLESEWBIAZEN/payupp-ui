import { Agent, Currency } from "./types";

// ---  Font Options ---
export const FONT_OPTIONS = [
  { name: 'Inter', value: 'Inter, sans-serif' },
  { name: 'Ubuntu', value: 'Ubuntu, sans-serif' },
  { name: 'Poppins', value: 'Poppins, sans-serif' },
  { name: 'Oxygen', value: 'Oxygen, sans-serif' },
  { name: 'Roboto', value: 'Roboto, sans-serif' },
  { name: 'Arial', value: 'Arial, sans-serif' },
  { name: 'Helvetica', value: 'Helvetica, sans-serif' },
  { name: 'Times New Roman', value: '"Times New Roman", serif' },
  { name: 'Georgia', value: 'Georgia, serif' }
];

export const SENDING_CURRENCIES: Currency[] = [
{
  name: 'Nigerian Naira',
  code: 'NGN',
  flag: '🇳🇬',
  countryName: 'Nigeria'
}, {
  name: 'Ghanaian Cedi',
  code: 'GHS',
  flag: '🇬🇭',
  countryName: 'Ghana'
}, {
  name: 'Kenyan Shilling',
  code: 'KES',
  flag: '🇰🇪',
  countryName: 'Kenya'
}, {
  name: 'South African Rand',
  code: 'ZAR',
  flag: '🇿🇦',
  countryName: 'South Africa'
}, {
  name: 'US Dollar',
  code: 'USD',
  flag: '🇺🇸',
  countryName: 'United States'
}, {
  name: 'Euro',
  code: 'EUR',
  flag: '🇪🇺',
  countryName: 'European Union'
}, {
  name: 'British Pound',
  code: 'GBP',
  flag: '🇬🇧',
  countryName: 'United Kingdom'
},
// Additional African currencies
{
  name: 'Ugandan Shilling',
  code: 'UGX',
  flag: '🇺🇬',
  countryName: 'Uganda'
}, {
  name: 'Tanzanian Shilling',
  code: 'TZS',
  flag: '🇹🇿',
  countryName: 'Tanzania'
}, {
  name: 'Rwandan Franc',
  code: 'RWF',
  flag: '🇷🇼',
  countryName: 'Rwanda'
}, {
  name: 'West African CFA',
  code: 'XOF',
  flag: '🌍',
  countryName: 'West Africa'
}, {
  name: 'Central African CFA',
  code: 'XAF',
  flag: '🌍',
  countryName: 'Central Africa'
}, {
  name: 'Egyptian Pound',
  code: 'EGP',
  flag: '🇪🇬',
  countryName: 'Egypt'
}, {
  name: 'Moroccan Dirham',
  code: 'MAD',
  flag: '🇲🇦',
  countryName: 'Morocco'
}, {
  name: 'Ethiopian Birr',
  code: 'ETB',
  flag: '🇪🇹',
  countryName: 'Ethiopia'
}];

export const RECEIVING_CURRENCIES: Currency[] = [{
  name: 'US Dollar',
  code: 'USD',
  flag: '🇺🇸',
  countryName: 'United States'
}, {
  name: 'Euro',
  code: 'EUR',
  flag: '🇪🇺',
  countryName: 'European Union'
}, {
  name: 'British Pound',
  code: 'GBP',
  flag: '🇬🇧',
  countryName: 'United Kingdom'
}, {
  name: 'Japanese Yen',
  code: 'JPY',
  flag: '🇯🇵',
  countryName: 'Japan'
}, {
  name: 'Chinese Yuan',
  code: 'CNY',
  flag: '🇨🇳',
  countryName: 'China'
}, {
  name: 'Canadian Dollar',
  code: 'CAD',
  flag: '🇨🇦',
  countryName: 'Canada'
}, {
  name: 'Australian Dollar',
  code: 'AUD',
  flag: '🇦🇺',
  countryName: 'Australia'
}, {
  name: 'Swiss Franc',
  code: 'CHF',
  flag: '🇨🇭',
  countryName: 'Switzerland'
}, {
  name: 'Mauritian Rupee',
  code: 'MUR',
  flag: '🇲🇺',
  countryName: 'Mauritius'
}, {
  name: 'Rwandan Franc',
  code: 'RWF',
  flag: '🇷🇼',
  countryName: 'Rwanda'
}];

/** All currencies (send + receive), deduplicated by code, sorted by code */
const _allByCode = new Map<string, Currency>();
[...SENDING_CURRENCIES, ...RECEIVING_CURRENCIES].forEach((c) => _allByCode.set(c.code, c));
export const ALL_CURRENCIES: Currency[] = Array.from(_allByCode.values()).sort((a, b) => a.code.localeCompare(b.code));

// Popular currencies for both send and receive dropdowns
export const POPULAR_CURRENCIES: Currency[] = (() => {
  const byCode = (code: string) => ALL_CURRENCIES.find((c) => c.code === code);
  return [
    byCode('USD'),
    byCode('EUR'),
    byCode('GBP'),
    byCode('GHS'),
    byCode('NGN'),
    byCode('KES'),
    byCode('JPY'),
    byCode('CNY'),
  ].filter(Boolean) as Currency[];
})();

// Popular sending currencies (first 7) – kept for backward compatibility
export const POPULAR_SENDING = SENDING_CURRENCIES.slice(0, 7);

// --- Location Options for Agent Signup ---

export const LOCATION_OPTIONS = {
  worldwide: [{
    id: 'worldwide',
    label: 'Worldwide',
    type: 'worldwide'
  }],
  continents: [{
    id: 'africa',
    label: 'Africa',
    type: 'continent'
  }, {
    id: 'europe',
    label: 'Europe',
    type: 'continent'
  }, {
    id: 'americas',
    label: 'Americas',
    type: 'continent'
  }, {
    id: 'asia',
    label: 'Asia',
    type: 'continent'
  }, {
    id: 'oceania',
    label: 'Oceania',
    type: 'continent'
  }],
  regions: [{
    id: 'west-africa',
    label: 'West Africa',
    type: 'region'
  }, {
    id: 'east-africa',
    label: 'East Africa',
    type: 'region'
  }, {
    id: 'southern-africa',
    label: 'Southern Africa',
    type: 'region'
  }, {
    id: 'north-africa',
    label: 'North Africa',
    type: 'region'
  }, {
    id: 'western-europe',
    label: 'Western Europe',
    type: 'region'
  }, {
    id: 'eastern-europe',
    label: 'Eastern Europe',
    type: 'region'
  }, {
    id: 'south-america',
    label: 'South America',
    type: 'region'
  }, {
    id: 'central-america',
    label: 'Central America',
    type: 'region'
  }, {
    id: 'north-america',
    label: 'North America',
    type: 'region'
  }, {
    id: 'southeast-asia',
    label: 'Southeast Asia',
    type: 'region'
  }, {
    id: 'middle-east',
    label: 'Middle East',
    type: 'region'
  }],
  countries: [{
    id: 'australia',
    label: 'Australia',
    type: 'country',
    flag: '🇦🇺'
  }, {
    id: 'brazil',
    label: 'Brazil',
    type: 'country',
    flag: '🇧🇷'
  }, {
    id: 'canada',
    label: 'Canada',
    type: 'country',
    flag: '🇨🇦'
  }, {
    id: 'china',
    label: 'China',
    type: 'country',
    flag: '🇨🇳'
  }, {
    id: 'egypt',
    label: 'Egypt',
    type: 'country',
    flag: '🇪🇬'
  }, {
    id: 'ethiopia',
    label: 'Ethiopia',
    type: 'country',
    flag: '🇪🇹'
  }, {
    id: 'france',
    label: 'France',
    type: 'country',
    flag: '🇫🇷'
  }, {
    id: 'germany',
    label: 'Germany',
    type: 'country',
    flag: '🇩🇪'
  }, {
    id: 'ghana',
    label: 'Ghana',
    type: 'country',
    flag: '🇬🇭'
  }, {
    id: 'india',
    label: 'India',
    type: 'country',
    flag: '🇮🇳'
  }, {
    id: 'italy',
    label: 'Italy',
    type: 'country',
    flag: '🇮🇹'
  }, {
    id: 'japan',
    label: 'Japan',
    type: 'country',
    flag: '🇯🇵'
  }, {
    id: 'kenya',
    label: 'Kenya',
    type: 'country',
    flag: '🇰🇪'
  }, {
    id: 'mexico',
    label: 'Mexico',
    type: 'country',
    flag: '🇲🇽'
  }, {
    id: 'morocco',
    label: 'Morocco',
    type: 'country',
    flag: '🇲🇦'
  }, {
    id: 'nigeria',
    label: 'Nigeria',
    type: 'country',
    flag: '🇳🇬'
  }, {
    id: 'south-africa',
    label: 'South Africa',
    type: 'country',
    flag: '🇿🇦'
  }, {
    id: 'spain',
    label: 'Spain',
    type: 'country',
    flag: '🇪🇸'
  }, {
    id: 'tanzania',
    label: 'Tanzania',
    type: 'country',
    flag: '🇹🇿'
  }, {
    id: 'uganda',
    label: 'Uganda',
    type: 'country',
    flag: '🇺🇬'
  }, {
    id: 'uk',
    label: 'United Kingdom',
    type: 'country',
    flag: '🇬🇧'
  }, {
    id: 'usa',
    label: 'United States',
    type: 'country',
    flag: '🇺🇸'
  }]
};
export const TRADE_VOLUME_OPTIONS = [{
  value: '<1000',
  label: '<$1,000'
}, {
  value: '1000-10000',
  label: '$1,000 - $10,000'
}, {
  value: '10000-100000',
  label: '$10,000 - $100,000'
}, {
  value: '100000-1000000',
  label: '$100,000 - $1M'
}, {
  value: '>1000000',
  label: '>$1M'
}] as any[];

// --- Mock Data ---

export const AGENTS: Agent[] = [{
  id: 'a1',
  name: 'Global Express Ltd.',
  rating: 4.9,
  reviewsCount: 1240,
  deliveryTime: '15-30 mins',
  exchangeRate: 0.095,
  fee: 1.50,
  verificationStatus: 'premium',
  availableMethods: ['cash_pickup', 'bank_transfer', 'mobile_money'],
  location: 'Ghana → USA',
  responseTime: 'Under 5 mins',
  type: 'all-in-one',
  sendingCountry: 'Ghana',
  receivingCountry: 'USA'
}, {
  id: 'a2',
  name: 'SwiftPay Connect',
  rating: 4.7,
  reviewsCount: 856,
  deliveryTime: '1-2 hours',
  exchangeRate: 0.093,
  fee: 0.99,
  verificationStatus: 'verified',
  availableMethods: ['bank_transfer', 'mobile_money'],
  location: 'Ghana → USA',
  responseTime: '10 mins',
  type: 'all-in-one',
  sendingCountry: 'Ghana',
  receivingCountry: 'USA'
}, {
  id: 'a3',
  name: 'Ghana Quick Collect',
  rating: 4.8,
  reviewsCount: 542,
  deliveryTime: 'Same day',
  exchangeRate: 0,
  fee: 2.00,
  verificationStatus: 'verified',
  availableMethods: ['cash_pickup', 'bank_transfer'],
  location: 'Accra, Ghana',
  responseTime: '5 mins',
  type: 'sending',
  sendingCountry: 'Ghana'
}, {
  id: 'a4',
  name: 'USA Direct Payout',
  rating: 4.9,
  reviewsCount: 1105,
  deliveryTime: 'Instant',
  exchangeRate: 0.096,
  fee: 0,
  verificationStatus: 'premium',
  availableMethods: ['cash_pickup', 'mobile_money'],
  location: 'New York, USA',
  responseTime: 'Instant',
  type: 'receiving',
  receivingCountry: 'USA'
}];