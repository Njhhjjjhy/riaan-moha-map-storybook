'use client';

import { FactoryLandmark } from '@/lib/types';
import { StatCard } from './StatCard';
import { formatCurrency } from '@/lib/utils';
import { Users, CircleDollarSign, Cpu } from 'lucide-react';

interface FactoryDetailsProps {
  factory: FactoryLandmark;
}

export function FactoryDetails({ factory }: FactoryDetailsProps) {
  const isTsmc = factory.type === 'tsmc';

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <span
          className="w-4 h-4 rounded-full"
          style={{ backgroundColor: isTsmc ? '#E85D4C' : '#4A90D9' }}
        />
        <div>
          <h2 className="text-lg font-semibold text-white">{factory.name}</h2>
          <p className="text-xs text-text-muted">
            {isTsmc ? 'Semiconductor Manufacturing' : 'Technology Manufacturing'}
          </p>
        </div>
      </div>

      <StatCard
        icon={<Users className="w-4 h-4" />}
        title="Employees"
        value={factory.employees}
        unit="workers"
        reference={factory.refs?.employees}
      />

      <StatCard
        icon={<CircleDollarSign className="w-4 h-4" />}
        title="Investment"
        value={formatCurrency(factory.investment)}
        reference={factory.refs?.investment}
      />

      {factory.technology && (
        <StatCard
          icon={<Cpu className="w-4 h-4" />}
          title="Technology"
          value={factory.technology}
          reference={factory.refs?.technology}
        />
      )}

      {isTsmc && (
        <div className="mt-4 p-3 bg-region-kikuyo/10 border border-region-kikuyo/30 rounded-lg">
          <p className="text-xs text-text-secondary leading-relaxed">
            TSMC JASM is the first semiconductor fab in Japan by TSMC, representing a major investment in the Kumamoto region&apos;s semiconductor ecosystem.
          </p>
        </div>
      )}
    </div>
  );
}
