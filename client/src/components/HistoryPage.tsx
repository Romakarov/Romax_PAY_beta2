import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Zap, Clock, Check, X, AlertCircle, FileCheck, Download } from "lucide-react";
import type { Transaction } from "@/App";

interface HistoryPageProps {
  transactions: Transaction[];
  onGoHome: () => void;
  onViewRequest: (requestId: string) => void;
}

const downloadBase64File = (base64Data: string, fileName: string, mimeType: string) => {
  const dataUrl = base64Data.startsWith('data:') ? base64Data : `data:${mimeType};base64,${base64Data}`;
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const statusColors = {
  submitted: 'bg-primary text-foreground',
  processing: 'bg-secondary text-foreground',
  paid: 'bg-success text-foreground',
  rejected: 'bg-destructive text-foreground',
  cancelled: 'bg-muted text-foreground',
};

const statusLabels = {
  submitted: 'ОТПРАВЛЕНА',
  processing: 'В ОБРАБОТКЕ',
  paid: 'ОПЛАЧЕНО',
  rejected: 'ОТКЛОНЕНО',
  cancelled: 'ОТМЕНЕНО',
};

const statusIcons = {
  submitted: AlertCircle,
  processing: Clock,
  paid: Check,
  rejected: X,
  cancelled: X,
};

export default function HistoryPage({ transactions, onGoHome, onViewRequest }: HistoryPageProps) {
  const activeTransactions = transactions.filter(tx => 
    tx.status === 'submitted' || tx.status === 'processing'
  );
  
  const historyTransactions = transactions.filter(tx => 
    tx.status === 'paid' || tx.status === 'rejected' || tx.status === 'cancelled'
  );

  const renderTransactionCard = (tx: Transaction) => (
    <Card 
      key={tx.id} 
      className="p-6 bg-card shadow-soft cursor-pointer hover-lift transition-soft" 
      onClick={() => onViewRequest(tx.id)}
      data-testid={`card-transaction-${tx.id}`}
    >
      <div className="flex justify-between items-start mb-5">
        <div>
          <p className="text-xs font-semibold uppercase mb-2 text-muted-foreground">Сумма</p>
          <p className="text-4xl font-bold tabular-nums" data-testid={`text-amount-rub-${tx.id}`}>
            {tx.amountRub.toLocaleString('ru-RU')} ₽
          </p>
        </div>
        <Badge 
          className={`${statusColors[tx.status]} rounded-full text-xs font-semibold px-3 py-2 shadow-soft-sm flex items-center gap-2`}
          data-testid={`badge-status-${tx.id}`}
        >
          {(() => {
            const StatusIcon = statusIcons[tx.status];
            return <StatusIcon className="w-4 h-4" />;
          })()}
          {statusLabels[tx.status]}
        </Badge>
      </div>

      <div className="space-y-3 text-sm font-medium border-t border-border pt-4">
        <p data-testid={`text-amount-usdt-${tx.id}`}>
          {tx.usdtFrozen.toFixed(2)} USDT • {tx.urgency === 'urgent' ? 'Срочно' : 'Стандартно'}
        </p>
        <div data-testid={`text-date-${tx.id}`}>
          {new Date(tx.createdAt).toLocaleString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
          {' • '}
          {tx.frozenRate.toFixed(2)} ₽
        </div>
        {tx.receipt && (
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-2 text-green-600 hover:text-green-700 h-auto p-0 font-semibold"
            onClick={(e) => {
              e.stopPropagation();
              downloadBase64File(tx.receipt!.value, tx.receipt!.name, tx.receipt!.mimeType);
            }}
          >
            <Download className="w-4 h-4" />
            <span className="text-xs">Скачать чек</span>
          </Button>
        )}
      </div>
    </Card>
  );

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] px-6 pt-8 pb-28 bg-background">
      <div className="max-w-md w-full mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-foreground">История транзакций</h1>

        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Card className="p-12 text-center bg-card shadow-soft">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Пусто</h2>
                <p className="text-base font-medium">Заявок нет</p>
                <Button onClick={onGoHome} size="lg" className="mt-6">
                  Главная
                </Button>
              </div>
            </Card>
          </div>
        ) : (
          <Tabs defaultValue="active" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-card shadow-soft-sm rounded-[18px] p-1 mb-6">
              <TabsTrigger 
                value="active" 
                className="rounded-[14px] data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-soft-sm font-semibold transition-soft"
              >
                Активные платежи
              </TabsTrigger>
              <TabsTrigger 
                value="history" 
                className="rounded-[14px] data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-soft-sm font-semibold transition-soft"
              >
                История
              </TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-5 animate-fade-in">
              {activeTransactions.length === 0 ? (
                <Card className="p-12 text-center bg-card shadow-soft">
                  <div className="space-y-4">
                    <Clock className="w-12 h-12 mx-auto text-muted-foreground" />
                    <p className="text-base font-medium text-muted-foreground">Нет активных платежей</p>
                  </div>
                </Card>
              ) : (
                activeTransactions.map(renderTransactionCard)
              )}
            </TabsContent>

            <TabsContent value="history" className="space-y-5 animate-fade-in">
              {historyTransactions.length === 0 ? (
                <Card className="p-12 text-center bg-card shadow-soft">
                  <div className="space-y-4">
                    <FileCheck className="w-12 h-12 mx-auto text-muted-foreground" />
                    <p className="text-base font-medium text-muted-foreground">История пуста</p>
                  </div>
                </Card>
              ) : (
                historyTransactions.map(renderTransactionCard)
              )}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}
