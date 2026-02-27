import React, { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import DateNavigator from '@/components/DateNavigator';
import DailyProfitTab from '@/components/DailyProfitTab';
import MonthlyProfitTab from '@/components/MonthlyProfitTab';
import {
  formatDate,
  formatYearMonth,
  formatDisplayDate,
  formatDisplayMonth,
  addDays,
  addMonths,
} from '@/lib/utils';
import { BarChart3 } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState<string>(formatDate(today));
  const [selectedMonth, setSelectedMonth] = useState<string>(formatYearMonth(today));
  const [activeTab, setActiveTab] = useState<string>('daily');

  const todayStr = formatDate(today);
  const currentMonthStr = formatYearMonth(today);

  return (
    <div className="px-4 py-5 space-y-4 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
          <BarChart3 size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="font-display font-bold text-xl text-foreground">Profit Dashboard</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Fleet performance overview</p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full bg-secondary rounded-xl h-11 p-1">
          <TabsTrigger
            value="daily"
            className="flex-1 rounded-lg text-sm font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none transition-all"
          >
            Daily
          </TabsTrigger>
          <TabsTrigger
            value="monthly"
            className="flex-1 rounded-lg text-sm font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none transition-all"
          >
            Monthly
          </TabsTrigger>
        </TabsList>

        {/* Daily Tab */}
        <TabsContent value="daily" className="mt-4 space-y-4">
          <DateNavigator
            label={formatDisplayDate(selectedDate)}
            onPrev={() => setSelectedDate(addDays(selectedDate, -1))}
            onNext={() => setSelectedDate(addDays(selectedDate, 1))}
            disableNext={selectedDate >= todayStr}
          />
          <DailyProfitTab date={selectedDate} />
        </TabsContent>

        {/* Monthly Tab */}
        <TabsContent value="monthly" className="mt-4 space-y-4">
          <DateNavigator
            label={formatDisplayMonth(selectedMonth)}
            onPrev={() => setSelectedMonth(addMonths(selectedMonth, -1))}
            onNext={() => setSelectedMonth(addMonths(selectedMonth, 1))}
            disableNext={selectedMonth >= currentMonthStr}
          />
          <MonthlyProfitTab yearMonth={selectedMonth} />
        </TabsContent>
      </Tabs>

      {/* Footer */}
      <footer className="pt-4 pb-2 text-center">
        <p className="text-[10px] text-muted-foreground">
          Built with{' '}
          <span className="text-primary">♥</span>{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'transport-profit-calculator')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium"
          >
            caffeine.ai
          </a>
        </p>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          © {new Date().getFullYear()} FleetProfit
        </p>
      </footer>
    </div>
  );
};

export default DashboardPage;
