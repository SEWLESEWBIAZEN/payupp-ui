import { Loader2, Search, ArrowDownUp } from 'lucide-react';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger } from '@/components/ui/select';
import { Currency } from '../lib/types';
import { ALL_CURRENCIES, POPULAR_CURRENCIES } from '../lib/mock-data';
import { getCurrencyFlagUrl } from '../lib/utils';
import { Input } from '@/components/ui/input';

export interface TransferCalculatorCardProps {
  sendAmount: string;
  onSendAmountChange: (value: string) => void;
  sendCurrency: Currency;
  onSendCurrencyChange: (currency: Currency) => void;
  receiveCurrency: Currency;
  onReceiveCurrencyChange: (currency: Currency) => void;
  receiveAmountDisplay: string;
  /** True while the calculate-rate API request is in flight */
  isRateLoading?: boolean;
  onFindAgent: () => void;
  /** Called when user clicks swap to exchange send and receive currencies */
  onSwapCurrencies?: () => void;
  /** True while the find-agents API request is in flight */
  isFindingAgent?: boolean;
}

const CurrencySelect = ({
  value,
  onChange,
  options,
  popular,
}: {
  value: Currency;
  onChange: (c: Currency) => void;
  options: Currency[];
  popular?: Currency[] | null;
}) => (


  <Select value={value.code} onValueChange={(val) => onChange(options.find((c) => c.code === val) ?? value)}>
    <SelectTrigger className="
    w-full sm:w-auto min-w-0 sm:min-w-[120px] 
    h-11 sm:h-12 border-border rounded-xl bg-background">
      <div className="flex items-center gap-2 min-w-0 text-foreground">
        <img src={getCurrencyFlagUrl(value.code) ?? ''} alt="" className="w-5 h-4 object-cover rounded-sm shrink-0" />
        <span className="font-bold truncate">{value.code}</span>
      </div>
    </SelectTrigger>
    <SelectContent
      position="popper"
      className="max-h-80 w-64 rounded-md bg-background text-foreground z-[99999] border border-border"
    >
      {popular && (
        <SelectGroup>
          <SelectLabel className="text-muted-foreground">Popular</SelectLabel>
          {popular.map((c) => (
            <SelectItem key={c.code} value={c.code} className="text-foreground hover:bg-muted">
              {c.code} - {c.name}
            </SelectItem>
          ))}
        </SelectGroup>
      )}
      <SelectGroup>
        <SelectLabel>All Currencies</SelectLabel>
        {options.map((c) => (
          <SelectItem key={c.code} value={c.code} className="text-foreground hover:bg-muted">
            {c.code} - {c.name}
          </SelectItem>
        ))}
      </SelectGroup>
    </SelectContent>
  </Select>

);

const CurrencyInput = ({
  label,
  value,
  onChange,
  currency,
  onCurrencyChange,
  options,
  popular,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  options: Currency[];
  popular?: Currency[] | null;
}) => (
  <div className="space-y-2 w-full min-w-0">
    <label className="text-sm font-semibold text-muted-foreground">{label}</label>
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0">
      <Input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
        flex-1 min-w-0 text-2xl sm:text-3xl font-bold 
        text-foreground border-none focus:ring-0 p-0 placeholder-muted-foreground w-full"
        placeholder="0.00"
      />
      <CurrencySelect
        value={currency}
        onChange={onCurrencyChange}
        options={options}
        popular={popular} />
    </div>
  </div>
);

export function TransferCalculatorCard({
  sendAmount,
  onSendAmountChange,
  sendCurrency,
  onSendCurrencyChange,
  receiveCurrency,
  onReceiveCurrencyChange,
  receiveAmountDisplay,
  isRateLoading = false,
  onFindAgent,
  onSwapCurrencies,
  isFindingAgent = false,
}: TransferCalculatorCardProps) {
  return (
    <div className="order-1 lg:order-2 w-full min-w-0">
      <div className="bg-muted/50 rounded-2xl sm:rounded-3xl shadow-none border border-border p-4 sm:p-6 md:p-8 ">
        <div className="space-y-4 sm:space-y-6 flex flex-col items-stretch w-full max-w-md mx-auto lg:max-w-none">
          <div className="w-full min-w-0">
            <CurrencyInput
              label="You send"
              value={sendAmount}
              onChange={onSendAmountChange}
              currency={sendCurrency}
              onCurrencyChange={onSendCurrencyChange}
              options={ALL_CURRENCIES}
              popular={POPULAR_CURRENCIES}
            />
          </div>

          <div className="relative h-px bg-border my-1 sm:my-2">
            <button
              type="button"
              onClick={onSwapCurrencies}
              aria-label="Swap currencies"
              className="
              absolute top-1/2 left-1/2 -translate-x-1/2 
              -translate-y-1/2 bg-background p-2 border border-primary cursor-pointer rounded-full hover:bg-gray-300 hover:border-primary hover:text-primary-foreground transition-colors disabled:opacity-50 disabled:pointer-events-none"
              disabled={!onSwapCurrencies}
            >
              <ArrowDownUp size={14} className="sm:w-4 sm:h-4 text-primary dark:text-foreground hover:text-primary-foreground " />
            </button>
          </div>

          <div className="space-y-2 w-full min-w-0">
            <label className="text-sm font-semibold text-muted-foreground">Recipient gets</label>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:justify-between sm:items-center">
              <div className="flex items-center gap-2 text-2xl sm:text-3xl font-bold text-foreground tracking-tight min-w-0 truncate">
                {isRateLoading ? (
                  <Loader2 size={24} className="animate-spin shrink-0 text-muted-foreground" />
                ) : null}
                <span className="truncate">{receiveAmountDisplay}</span>
              </div>
              <CurrencySelect
                value={receiveCurrency}
                onChange={onReceiveCurrencyChange}
                options={ALL_CURRENCIES}
                popular={POPULAR_CURRENCIES}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onFindAgent}
            disabled={!sendAmount || parseFloat(sendAmount) <= 0 || isFindingAgent}
            className="
            cursor-pointer w-auto border border-primary text-foreground
            font-bold py-3 sm:py-2 px-4 rounded-xl hover:bg-primary hover:text-primary-foreground
            transition-all disabled:opacity-50 
            flex items-center justify-center gap-2"
          >
            {isFindingAgent ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <Search size={20} />
            )}
            {isFindingAgent ? 'Finding agents…' : 'Find Agent'}
          </button>

          <p className="text-xs text-muted-foreground text-center">
            No hidden fees. No surprises. All transactions secured by escrow.
          </p>
        </div>
      </div>

    </div>
  );
}
