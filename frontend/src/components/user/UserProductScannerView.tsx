import React, { useState, useRef } from 'react';
import { 
  ScanLine, 
  UploadCloud, 
  Camera, 
  CheckCircle2, 
  AlertTriangle, 
  AlertCircle, 
  FileText, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  RefreshCw,
  Scale,
  Apple,
  HeartPulse,
  BookOpen,
  Calculator,
  Bot
} from 'lucide-react';
import { UserFoodProduct } from '../../types';
import { sampleProducts } from '../../data/sampleImages';
import { consumerService } from '../../services/consumerService';
import { PageHeader } from '../common/PageHeader';
import { useToast } from '../common/Toast';

interface UserProductScannerViewProps {
  currentProduct: UserFoodProduct;
  products?: UserFoodProduct[];
  onSelectProduct: (product: UserFoodProduct) => void;
  onNavigate: (view: string) => void;
}

export const UserProductScannerView: React.FC<UserProductScannerViewProps> = ({
  currentProduct,
  products = [],
  onSelectProduct,
  onNavigate
}) => {
  const { showToast } = useToast();
  const [isScanning, setIsScanning] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string>(sampleProducts.compliantBiscuit.imageSvg);
  const [fileName, setFileName] = useState<string>('freshbite_biscuit_pdp.svg');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // File upload handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setSelectedImage(reader.result);
          showToast('info', 'Image Loaded', file.name);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Live Camera stream
  const startCamera = async () => {
    try {
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch {
      showToast('error', 'Camera Error', 'Could not access web camera.');
      setIsCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setSelectedImage(dataUrl);
        setFileName(`camera_capture_${Date.now()}.jpg`);
        showToast('success', 'Photo Captured', 'Product image ready for instant analysis.');
      }
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  // Analyze product using Gemini Vision & save to MySQL
  const handleRunScan = async () => {
    if (!selectedImage) {
      showToast('error', 'No Image Selected', 'Please upload or capture a product label image first.');
      return;
    }
    setIsScanning(true);
    try {
      const analyzed = await consumerService.scanProduct(selectedImage);
      onSelectProduct(analyzed);
      showToast('success', 'AI Analysis Complete', `${analyzed.name} extracted via Gemini Vision & saved.`);
    } catch (err: any) {
      showToast('error', 'Scan Failed', err?.message || 'Could not analyze label. Check backend & Gemini API key.');
    } finally {
      setIsScanning(false);
    }
  };

  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const handleDownloadPdf = async () => {
    setIsDownloadingPdf(true);
    try {
      await consumerService.downloadProductPdf(currentProduct.id, currentProduct.name);
      showToast('success', 'PDF Downloaded', 'Consumer food analysis report saved.');
    } catch (err: any) {
      showToast('error', 'PDF Download Failed', err?.message || 'Could not generate PDF report.');
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const loadSample = (product: UserFoodProduct, sampleSvg: string) => {
    setSelectedImage(sampleSvg);
    setFileName(`${product.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}.svg`);
    onSelectProduct(product);
    showToast('info', 'Sample Loaded', product.name);
  };

  const comp = currentProduct?.complianceSummary || {
    score: 0,
    status: 'REQUIRES_REVIEW',
    mrp: '—',
    batchNo: '—',
    expiryDate: '—',
    manufacturer: '—',
    grievanceContact: '—'
  };
  const healthAlerts = currentProduct?.healthAlerts || [];
  const ingredients = currentProduct?.ingredients || [];
  const nutrition = currentProduct?.nutrition || {
    servingSize: '30 g',
    calories: 0,
    totalFat: 0,
    saturatedFat: 0,
    transFat: 0,
    carbohydrates: 0,
    totalSugar: 0,
    addedSugar: 0,
    protein: 0,
    sodium: 0,
    fiber: 0
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <PageHeader
        category="Smart Citizen Scanner"
        title="Food Product Scanner &amp; AI Analysis"
        subtitle="Capture or upload any packaged food image to verify Legal Metrology declarations, nutritional parameters, dietary suitability, and hidden additives."
        actions={
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onNavigate('user-dietary')}
              className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition shadow-xs cursor-pointer"
            >
              <Apple className="h-3.5 w-3.5" />
              <span>Dietary Match</span>
            </button>
            <button
              onClick={() => onNavigate('user-tracker')}
              className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition shadow-xs cursor-pointer"
            >
              <Calculator className="h-3.5 w-3.5" />
              <span>Log Intake</span>
            </button>
          </div>
        }
      />

      {/* Saved Products Bar */}
      {products.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-lg bg-emerald-600/30 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold">Scanned &amp; Cataloged Products</p>
              <p className="text-[11px] text-slate-400">Select a previously analyzed product or scan a new label below</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {products.slice(0, 5).map((prod) => (
              <button
                key={prod.id}
                onClick={() => loadSample(prod, prod.imageUrl || sampleProducts.compliantBiscuit.imageSvg)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  currentProduct.id === prod.id
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {prod.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main 2-Column Interface: Intake + Inspection-Grade Report */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Image Upload & Camera (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
                <ScanLine className="h-4 w-4 text-emerald-600" />
                <span>Product Image Intake</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-400 truncate max-w-[150px]">
                {fileName}
              </span>
            </div>

            {/* Camera View or Preview Image */}
            <div className="relative aspect-4/3 bg-slate-950 rounded-lg overflow-hidden border border-slate-200 flex items-center justify-center">
              {isCameraActive ? (
                <div className="relative w-full h-full">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 border-2 border-emerald-400/50 m-6 rounded-lg pointer-events-none flex items-center justify-center">
                    <span className="bg-black/60 text-emerald-300 px-3 py-1 rounded text-[11px] font-mono">
                      Align food package label
                    </span>
                  </div>
                  <div className="absolute bottom-3 inset-x-0 flex justify-center space-x-3">
                    <button
                      type="button"
                      onClick={capturePhoto}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-full font-bold text-xs shadow-lg cursor-pointer flex items-center space-x-1.5"
                    >
                      <Camera className="h-4 w-4" />
                      <span>Capture</span>
                    </button>
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="bg-slate-800 hover:bg-slate-700 text-white px-3 py-2 rounded-full text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-full flex items-center justify-center p-2 bg-slate-900">
                  <img
                    src={selectedImage}
                    alt="Scanned product package"
                    className="max-h-full max-w-full object-contain rounded"
                  />
                  {isScanning && (
                    <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs flex flex-col items-center justify-center text-white space-y-2">
                      <RefreshCw className="h-8 w-8 text-emerald-400 animate-spin" />
                      <span className="text-xs font-bold">Scanning declarations &amp; nutrition...</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons for Intake */}
            <div className="grid grid-cols-2 gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 px-3 rounded-lg text-xs font-semibold transition cursor-pointer"
              >
                <UploadCloud className="h-4 w-4 text-slate-600" />
                <span>Upload Photo</span>
              </button>

              <button
                type="button"
                onClick={startCamera}
                className="flex items-center justify-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 px-3 rounded-lg text-xs font-semibold transition cursor-pointer"
              >
                <Camera className="h-4 w-4 text-slate-600" />
                <span>Web Camera</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleRunScan}
              disabled={isScanning}
              className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-white py-2.5 px-4 rounded-lg text-xs font-bold shadow-md shadow-emerald-600/30 transition cursor-pointer"
            >
              <ScanLine className="h-4 w-4" />
              <span>{isScanning ? 'Processing OCR & AI Perception...' : 'Re-Analyze Product Packaging'}</span>
            </button>
          </div>

          {/* Quick Nav Cards */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onNavigate('user-health')}
              className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition cursor-pointer group"
            >
              <HeartPulse className="h-4 w-4 text-rose-500 mb-1 group-hover:scale-110 transition" />
              <p className="text-xs font-bold text-slate-900">Health Warnings</p>
              <p className="text-[10px] text-slate-500">
                {healthAlerts.length} Active Warnings
              </p>
            </button>

            <button
              onClick={() => onNavigate('user-ingredients')}
              className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition cursor-pointer group"
            >
              <BookOpen className="h-4 w-4 text-blue-500 mb-1 group-hover:scale-110 transition" />
              <p className="text-xs font-bold text-slate-900">Ingredient Radar</p>
              <p className="text-[10px] text-slate-500">
                {ingredients.length} Ingredients Decoded
              </p>
            </button>
          </div>
        </div>

        {/* Right Column: Comprehensive Report (Similar to Officer Dashboard) (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-6">
            
            {/* Report Top Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold">
                    {currentProduct.id}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    comp.status === 'COMPLIANT'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-rose-50 text-rose-800 border-rose-300'
                  }`}>
                    {comp.status === 'COMPLIANT' ? 'LEGAL METROLOGY COMPLIANT' : 'STATUTORY VIOLATION FLAGGED'}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 mt-1">
                  {currentProduct.name}
                </h2>
                <p className="text-xs text-slate-500">
                  {currentProduct.brand} • {currentProduct.category}
                </p>
              </div>

              {/* Score Gauge */}
              <div className="flex items-center space-x-3 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Statutory Score
                  </span>
                  <span className={`text-2xl font-black font-mono leading-none ${
                    comp.score >= 85 ? 'text-emerald-600' : 'text-rose-600'
                  }`}>
                    {comp.score}%
                  </span>
                </div>
                <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-white shadow-xs ${
                  comp.score >= 85 ? 'bg-emerald-500' : 'bg-rose-500'
                }`}>
                  {comp.score >= 85 ? <CheckCircle2 className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}
                </div>
              </div>
            </div>

            {/* Statutory Packaging Declarations Grid */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3 flex items-center space-x-1.5">
                <Scale className="h-4 w-4 text-blue-600" />
                <span>Extracted Mandatory Declarations (PCR, 2011)</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase block">Net Quantity (Rule 6(1)(c))</span>
                  <span className="font-bold text-slate-900 text-sm">{currentProduct.claimedNetWeight}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase block">Maximum Retail Price (Rule 6(1)(e))</span>
                  <span className="font-bold text-slate-900 text-sm">{comp.mrp}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase block">Batch &amp; Lot Number (Rule 6(1)(d))</span>
                  <span className="font-mono font-bold text-slate-900">{comp.batchNo}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase block">Shelf Life / Expiry</span>
                  <span className="font-bold text-slate-900">{comp.expiryDate}</span>
                </div>

                <div className="sm:col-span-2 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase block">Manufacturer Identity</span>
                  <span className="font-medium text-slate-800">{comp.manufacturer}</span>
                </div>

                <div className="sm:col-span-2 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase block">Consumer Grievance Care (Rule 6(1)(g))</span>
                  <span className="font-mono text-slate-800">{comp.grievanceContact}</span>
                </div>
              </div>
            </div>

            {/* Quick Nutritional Snapshot per Serving */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center space-x-1.5">
                  <HeartPulse className="h-4 w-4 text-emerald-600" />
                  <span>Nutritional Breakdown ({currentProduct.nutrition.servingSize})</span>
                </h4>
                <button
                  onClick={() => onNavigate('user-tracker')}
                  className="text-xs text-emerald-600 font-bold hover:underline cursor-pointer"
                >
                  Track in Daily Log →
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                <div className="p-2.5 bg-emerald-50/60 border border-emerald-200 rounded-lg">
                  <span className="text-[10px] uppercase font-bold text-emerald-800 block">Energy</span>
                  <span className="text-base font-extrabold text-emerald-950 font-mono">{currentProduct.nutrition.calories}</span>
                  <span className="text-[10px] text-emerald-700 block">kcal</span>
                </div>

                <div className={`p-2.5 rounded-lg border ${
                  currentProduct.nutrition.totalSugar > 10
                    ? 'bg-rose-50/70 border-rose-300 text-rose-900'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}>
                  <span className="text-[10px] uppercase font-bold block">Sugar</span>
                  <span className="text-base font-extrabold font-mono">{currentProduct.nutrition.totalSugar}g</span>
                  <span className="text-[10px] text-slate-500 block">Added: {currentProduct.nutrition.addedSugar}g</span>
                </div>

                <div className={`p-2.5 rounded-lg border ${
                  currentProduct.nutrition.sodium > 400
                    ? 'bg-rose-50/70 border-rose-300 text-rose-900'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}>
                  <span className="text-[10px] uppercase font-bold block">Sodium</span>
                  <span className="text-base font-extrabold font-mono">{currentProduct.nutrition.sodium}mg</span>
                  <span className="text-[10px] text-slate-500 block">Salt element</span>
                </div>

                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800">
                  <span className="text-[10px] uppercase font-bold text-slate-600 block">Protein</span>
                  <span className="text-base font-extrabold font-mono">{currentProduct.nutrition.protein}g</span>
                  <span className="text-[10px] text-slate-500 block">Protein mass</span>
                </div>
              </div>
            </div>

            {/* Quick Action Navigation Buttons */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2">
              <button
                onClick={() => onNavigate('user-dietary')}
                className="flex-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
              >
                <Apple className="h-4 w-4 text-emerald-600" />
                <span>Dietary Match</span>
              </button>

              <button
                onClick={() => onNavigate('user-health')}
                className="flex-1 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
              >
                <HeartPulse className="h-4 w-4 text-rose-600" />
                <span>Health Alerts</span>
              </button>

              <button
                onClick={() => onNavigate('user-recommendations')}
                className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-300 font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-blue-600" />
                <span>Alternatives</span>
              </button>

              <button
                onClick={() => onNavigate('user-assistant')}
                className="flex-1 bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-300 font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
              >
                <Bot className="h-4 w-4 text-purple-600" />
                <span>Ask AI</span>
              </button>

              <button
                onClick={handleDownloadPdf}
                disabled={isDownloadingPdf}
                className="flex-1 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-600 text-white font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
              >
                <FileText className="h-4 w-4 text-blue-400" />
                <span>{isDownloadingPdf ? 'Generating...' : 'Download PDF'}</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
