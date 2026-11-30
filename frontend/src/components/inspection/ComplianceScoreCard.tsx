import React from 'react';
import { ShieldCheck, AlertTriangle, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { InspectionStatus, ScoreBreakdown } from '../../types';

interface ComplianceScoreCardProps {
  score: number;
  status: InspectionStatus;
  breakdown: ScoreBreakdown;
  ruleVersion: string;
}

export const ComplianceScoreCard: React.FC<ComplianceScoreCardProps> = ({
  score,
  status,
  breakdown,
  ruleVersion
}) => {
  // Determine color theme based on score and status
  let ringColor = 'stroke-emerald-500';
  let textColor = 'text-emerald-700';
  let badgeBg = 'bg-emerald-50 text-emerald-800 border-emerald-300';
  let statusText = 'COMPLIANT';
  let statusIcon = <CheckCircle2 className="h-4 w-4 text-emerald-600" />;

  if (status === 'POTENTIAL_VIOLATIONS' || score < 75) {
    ringColor = 'stroke-rose-500';
    textColor = 'text-rose-700';
    badgeBg = 'bg-rose-50 text-rose-800 border-rose-300';
    statusText = 'POTENTIAL VIOLATIONS DETECTED';
    statusIcon = <AlertCircle className="h-4 w-4 text-rose-600" />;
  } else if (status === 'REQUIRES_REVIEW' || score < 85) {
    ringColor = 'stroke-amber-500';
    textColor = 'text-amber-700';
    badgeBg = 'bg-amber-50 text-amber-800 border-amber-300';
    statusText = 'REQUIRES INSPECTOR REVIEW';
    statusIcon = <AlertTriangle className="h-4 w-4 text-amber-600" />;
  }

  // SVG circular gauge calculation
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Compliance Evaluation
          </span>
          <h3 className="text-sm font-bold text-slate-900">Legal Metrology Screening Score</h3>
        </div>
        <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
          PCR Rules {ruleVersion}
        </span>
      </div>

      {/* Main Score & Gauge */}
      <div className="flex items-center justify-between gap-4">
        {/* Circular Gauge */}
        <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 96 96">
            <circle
              cx="48"
              cy="48"
              r={radius}
              className="stroke-slate-100"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="48"
              cy="48"
              r={radius}
              className={`${ringColor} transition-all duration-1000 ease-out`}
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className={`text-2xl font-extrabold ${textColor} leading-none font-mono`}>
              {score}
            </span>
            <span className="text-[10px] text-slate-400 font-semibold mt-0.5">/ 100</span>
          </div>
        </div>

        {/* Status Callout */}
        <div className="flex-1 space-y-1.5">
          <div className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md text-xs font-bold border ${badgeBg}`}>
            {statusIcon}
            <span>{statusText}</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {status === 'COMPLIANT'
              ? 'All 9 statutory declarations required under Rule 6(1) are detected and comply with statutory thresholds.'
              : status === 'POTENTIAL_VIOLATIONS'
              ? 'Deficiencies detected in mandatory declarations or font dimensions requiring enforcement inspection.'
              : 'Borderline readability, glare, or placement requires physical inspection verification.'}
          </p>
        </div>
      </div>

      {/* Score Breakdown Bars */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Component Breakdown
        </span>

        {/* 1. Mandatory Declarations */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-slate-600">Mandatory Declarations (Rule 6)</span>
            <span className="font-mono font-bold text-slate-800">{breakdown.mandatoryDeclarations}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div 
              className={`h-full rounded-full ${breakdown.mandatoryDeclarations >= 85 ? 'bg-emerald-500' : 'bg-rose-500'}`}
              style={{ width: `${breakdown.mandatoryDeclarations}%` }}
            ></div>
          </div>
        </div>

        {/* 2. Formatting & Tax */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-slate-600">Tax Inclusivity &amp; MRP (Rule 6(1)(e))</span>
            <span className="font-mono font-bold text-slate-800">{breakdown.formattingAndTax}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div 
              className={`h-full rounded-full ${breakdown.formattingAndTax >= 85 ? 'bg-emerald-500' : 'bg-amber-500'}`}
              style={{ width: `${breakdown.formattingAndTax}%` }}
            ></div>
          </div>
        </div>

        {/* 3. Readability & Font */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-slate-600">Character Height &amp; Readability (Rule 7)</span>
            <span className="font-mono font-bold text-slate-800">{breakdown.readabilityAndFont}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div 
              className={`h-full rounded-full ${breakdown.readabilityAndFont >= 85 ? 'bg-emerald-500' : 'bg-amber-500'}`}
              style={{ width: `${breakdown.readabilityAndFont}%` }}
            ></div>
          </div>
        </div>

        {/* 4. Placement & Visibility */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-slate-600">Placement &amp; Conspicuity (Rule 9)</span>
            <span className="font-mono font-bold text-slate-800">{breakdown.placementAndVisibility}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div 
              className="h-full rounded-full bg-blue-500"
              style={{ width: `${breakdown.placementAndVisibility}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Mandatory Statutory Disclaimer (Section 14 & 2) */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 flex items-start space-x-2 text-[11px] text-slate-500">
        <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
        <p className="leading-tight">
          <strong className="text-slate-700">Official Disclaimer:</strong> This is an AI-assisted screening score for preliminary detection. Final compounding, seizure, or adjudication under the Legal Metrology Act, 2009 rests solely with the authorized Legal Metrology Officer.
        </p>
      </div>
    </div>
  );
};

