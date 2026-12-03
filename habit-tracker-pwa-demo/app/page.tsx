'use client';

import { useState, useEffect } from 'react';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { MonthPicker } from '@/components/dashboard/MonthPicker';
import { MutabaahGrid } from '@/components/dashboard/MutabaahGrid';
import { DashboardFooter } from '@/components/dashboard/DashboardFooter';
import { useMutabaahMonth } from '@/hooks/useMutabaah';
import { migrateLegacyDb } from '@/lib/db';

export default function Home() {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Run one-time IndexedDB migration from the legacy database name
  useEffect(() => {
    migrateLegacyDb().catch(() => {});
  }, []);

  const { logs, setStatus } = useMutabaahMonth(
    currentDate.getFullYear(),
    currentDate.getMonth()
  );

  return (
    <div className="flex-1 flex flex-col min-h-screen" style={{ background: 'var(--bg-surface)' }}>
      <DashboardHeader onMenuClick={() => {}} />
      <MonthPicker currentDate={currentDate} onDateChange={setCurrentDate} />
      <div className="flex-1">
        <MutabaahGrid currentDate={currentDate} logs={logs || []} onSetStatus={setStatus} />
      </div>
      <DashboardFooter />
    </div>
  );
}
