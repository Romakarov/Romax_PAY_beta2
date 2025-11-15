import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface DashboardPageProps {
  availableUsdt: number;
  frozenUsdt: number;
  exchangeRate: number;
  onTopUp: () => void;
  onPay: () => void;
  hasDraft?: boolean;
}

export default function DashboardPage({ availableUsdt, frozenUsdt, exchangeRate, onTopUp, onPay, hasDraft }: DashboardPageProps) {
  const availableRub = availableUsdt * exchangeRate;

  return (
    <div className="flex flex-col min-h-[90vh] px-3 sm:px-5 pt-3 sm:pt-4 pb-4 bg-background">
      <div className="max-w-md w-full mx-auto space-y-5 sm:space-y-6 flex-1 flex flex-col">
        {/* Balance Card - Large, prominent at top */}
        <Card className="p-6 sm:p-7 bg-primary shadow-soft flex-shrink-0" data-testid="card-usdt-balance">
          <p className="text-sm font-medium mb-2 text-center">Доступный баланс</p>
          <p className="text-5xl sm:text-6xl font-bold mb-2 tabular-nums text-center" data-testid="text-usdt-amount">
            {availableUsdt.toFixed(2)}
          </p>
          <p className="text-base font-semibold uppercase text-center mb-4">USDT</p>
          
          <div className="pt-3 border-t border-border/20 flex items-center justify-center">
            <span className="text-sm">
              🔒 Заморожено: {frozenUsdt.toFixed(2)} USDT
            </span>
          </div>
        </Card>

        {/* Exchange Rate Card - Full width, below balance */}
        <Card className="p-4 sm:p-5 bg-secondary text-secondary-foreground shadow-soft flex-shrink-0" data-testid="card-exchange-rate">
          <p className="text-lg font-semibold text-center" data-testid="text-exchange-rate">
            📈 1 USDT ≈ {exchangeRate.toFixed(2)} ₽
          </p>
        </Card>

        {/* Ruble Equivalent Section - NOT in a card */}
        <div className="flex-1 flex flex-col justify-center py-4 sm:py-6">
          <p className="text-sm text-muted-foreground text-center mb-2">Эквивалент в ₽</p>
          <p className="text-4xl font-bold tabular-nums text-center text-secondary mb-3" data-testid="text-rub-amount">
            {availableRub.toLocaleString('ru-RU', { maximumFractionDigits: 0 })} ₽
          </p>
          <p className="text-sm text-gray-500 text-center">Курс фиксируется при создании заявки</p>
        </div>

        {/* Action Buttons - Two buttons side by side */}
        <div className="flex gap-3 sm:gap-4 flex-shrink-0">
          <Button 
            variant="outline"
            size="lg"
            className="flex-1 flex items-center justify-center gap-2 h-14 text-base sm:text-lg font-semibold px-4 sm:px-5 border-2 border-primary/60 text-foreground bg-transparent hover:bg-primary/10"
            onClick={onTopUp}
            data-testid="button-top-up"
          >
            <span className="text-lg">➕</span>
            <span>Пополнить</span>
          </Button>
          
          <Button 
            variant="default"
            size="lg"
            className="relative flex-1 flex items-center justify-center gap-2 h-14 text-base sm:text-lg font-semibold px-4 sm:px-5 bg-secondary text-secondary-foreground hover:bg-secondary/90 overflow-visible"
            onClick={onPay}
            data-testid="button-pay"
          >
            <span className="text-lg">💳</span>
            <span>{hasDraft ? 'Продолжить' : 'Оплатить'}</span>
            {hasDraft && (
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-destructive rounded-full shadow-soft-sm"></span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}