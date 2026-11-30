import React, { useState } from 'react';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Layers, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  AlertTriangle, 
  AlertCircle,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { BoundingBox, DeclarationItem, Violation } from '../../types';

interface ImageEvidenceViewerProps {
  imageUrl: string;
  declarations: DeclarationItem[];
  violations: Violation[];
  selectedItemId: string | null;
  onSelectItem: (id: string | null) => void;
}

export const ImageEvidenceViewer: React.FC<ImageEvidenceViewerProps> = ({
  imageUrl,
  declarations,
  violations,
  selectedItemId,
  onSelectItem
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [activeLayer, setActiveLayer] = useState<'all' | 'violations' | 'fonts'>('all');
  const [showLabels, setShowLabels] = useState<boolean>(true);

  const handleZoomIn = () => setZoomLevel((z) => Math.min(2.5, z + 0.25));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(0.75, z - 0.25));
  const handleResetZoom = () => setZoomLevel(1);

  // Match selected declaration or violation
  const selectedDeclaration = declarations.find(
    (d) => d.id === selectedItemId || d.boundingBox?.id === selectedItemId
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      {/* Top Toolbar */}
      <div className="bg-slate-900 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <Layers className="h-4 w-4 text-blue-400" />
          <span className="text-xs font-bold tracking-wide">AI Visual Evidence &amp; Bounding Overlay</span>
          <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
            Interactive Canvas
          </span>
        </div>

        {/* Layer Controls & Zoom Buttons */}
        <div className="flex items-center space-x-2">
          {/* Layer Filter */}
          <div className="flex items-center bg-slate-800 rounded-md p-0.5 text-xs border border-slate-700">
            <button
              onClick={() => setActiveLayer('all')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition ${
                activeLayer === 'all' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              All Regions
            </button>
            <button
              onClick={() => setActiveLayer('violations')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition ${
                activeLayer === 'violations' ? 'bg-rose-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Violations Only
            </button>
            <button
              onClick={() => setActiveLayer('fonts')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition ${
                activeLayer === 'fonts' ? 'bg-amber-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Font Estimates
            </button>
          </div>

          {/* Toggle Labels */}
          <button
            onClick={() => setShowLabels(!showLabels)}
            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center space-x-1"
            title="Toggle Label Tags"
          >
            {showLabels ? <Eye className="h-3.5 w-3.5 text-blue-400" /> : <EyeOff className="h-3.5 w-3.5 text-slate-400" />}
          </button>

          {/* Zoom Buttons */}
          <div className="flex items-center space-x-1 bg-slate-800 rounded-md p-0.5 border border-slate-700">
            <button
              onClick={handleZoomOut}
              className="p-1 text-slate-400 hover:text-white rounded"
              title="Zoom Out"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="text-[10px] font-mono px-1.5 text-slate-300">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              className="p-1 text-slate-400 hover:text-white rounded"
              title="Zoom In"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={handleResetZoom}
              className="p-1 text-slate-400 hover:text-white rounded"
              title="Reset"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="relative flex-1 min-h-[480px] bg-slate-950 flex items-center justify-center overflow-auto p-4 select-none">
        <div 
          className="relative transition-transform duration-200 origin-center max-w-full"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* Base Product Image */}
          <img
            src={imageUrl}
            alt="Packaged Product Evidence"
            className="rounded-lg shadow-2xl max-h-[620px] w-auto pointer-events-none"
          />

          {/* Overlaid Bounding Box Regions */}
          {declarations.map((dec) => {
            if (!dec.boundingBox) return null;
            const bb = dec.boundingBox;

            // Apply Layer Filter
            if (activeLayer === 'violations' && dec.status === 'PASS') return null;
            if (activeLayer === 'fonts' && !dec.estimatedFontHeightMm) return null;

            const isSelected = selectedItemId === dec.id || selectedItemId === bb.id;

            // Determine border & fill color
            let borderColor = 'border-emerald-500';
            let bgColor = 'bg-emerald-500/15 hover:bg-emerald-500/25';
            let badgeBg = 'bg-emerald-600 text-white';
            let statusIcon = <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0" />;

            if (dec.status === 'POTENTIAL_VIOLATION') {
              borderColor = 'border-rose-500 animate-pulse';
              bgColor = 'bg-rose-500/25 hover:bg-rose-500/35';
              badgeBg = 'bg-rose-600 text-white';
              statusIcon = <AlertCircle className="h-3 w-3 text-rose-300 shrink-0" />;
            } else if (dec.status === 'REVIEW') {
              borderColor = 'border-amber-400';
              bgColor = 'bg-amber-400/20 hover:bg-amber-400/30';
              badgeBg = 'bg-amber-600 text-white';
              statusIcon = <AlertTriangle className="h-3 w-3 text-amber-300 shrink-0" />;
            }

            return (
              <div
                key={dec.id}
                onClick={() => onSelectItem(dec.id)}
                className={`absolute cursor-pointer transition-all border-2 rounded ${borderColor} ${bgColor} ${
                  isSelected ? 'ring-4 ring-blue-400 ring-offset-2 ring-offset-slate-900 z-30 scale-[1.01]' : 'z-10'
                }`}
                style={{
                  left: `${bb.x}%`,
                  top: `${bb.y}%`,
                  width: `${bb.width}%`,
                  height: `${bb.height}%`
                }}
              >
                {/* Visual Label Tag Badge */}
                {showLabels && (
                  <div
                    className={`absolute -top-3 left-1 px-1.5 py-0.5 rounded text-[9px] font-bold tracking-tight shadow flex items-center space-x-1 whitespace-nowrap pointer-events-none ${badgeBg}`}
                  >
                    {statusIcon}
                    <span>{dec.field}</span>
                    {activeLayer === 'fonts' && dec.estimatedFontHeightMm && (
                      <span className="font-mono bg-black/40 px-1 rounded text-[8px]">
                        {dec.estimatedFontHeightMm}mm
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Color Legend & Active Field Inspector */}
      <div className="bg-slate-900 border-t border-slate-800 p-3 text-white text-xs">
        {selectedDeclaration ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-800/90 p-2.5 rounded-lg border border-slate-700 animate-in fade-in duration-150">
            <div className="space-y-0.5">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-white text-xs">{selectedDeclaration.field}</span>
                <span className="text-[10px] text-slate-400 font-mono">({selectedDeclaration.statutoryRule})</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                  selectedDeclaration.status === 'PASS' ? 'bg-emerald-900/80 text-emerald-300 border border-emerald-500/40' :
                  selectedDeclaration.status === 'POTENTIAL_VIOLATION' ? 'bg-rose-900/80 text-rose-300 border border-rose-500/40' :
                  'bg-amber-900/80 text-amber-300 border border-amber-500/40'
                }`}>
                  {selectedDeclaration.status === 'PASS' ? 'PASSED' : 
                   selectedDeclaration.status === 'POTENTIAL_VIOLATION' ? 'POTENTIAL VIOLATION' : 'REQUIRES REVIEW'}
                </span>
              </div>
              <p className="text-[11px] text-slate-300 font-mono">
                Detected: &quot;<span className="text-white font-semibold">{selectedDeclaration.detectedValue}</span>&quot;
              </p>
            </div>

            <div className="flex items-center space-x-4 text-[11px] shrink-0">
              <div>
                <span className="text-slate-400">Confidence:</span>{' '}
                <span className="font-bold text-emerald-400">{selectedDeclaration.confidence.toFixed(1)}%</span>
              </div>
              {selectedDeclaration.estimatedFontHeightMm && (
                <div>
                  <span className="text-slate-400">Est. Font:</span>{' '}
                  <span className={`font-bold ${
                    selectedDeclaration.minStatutoryHeightMm && selectedDeclaration.estimatedFontHeightMm < selectedDeclaration.minStatutoryHeightMm
                      ? 'text-rose-400'
                      : 'text-blue-300'
                  }`}>
                    {selectedDeclaration.estimatedFontHeightMm} mm
                  </span>
                </div>
              )}
              <button
                onClick={() => onSelectItem(null)}
                className="text-slate-400 hover:text-white text-[10px] underline ml-2"
              >
                Clear
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between text-slate-400 text-[11px]">
            <div className="flex items-center space-x-4">
              <span className="font-bold text-slate-300">Legend:</span>
              <span className="flex items-center space-x-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>Pass</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="h-2 w-2 rounded-full bg-rose-500"></span>
                <span>Potential Violation</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="h-2 w-2 rounded-full bg-amber-400"></span>
                <span>Requires Review</span>
              </span>
            </div>
            <span className="text-[10px] text-slate-500 hidden sm:inline">
              Click any bounding box to inspect OCR evidence and statutory clause.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

