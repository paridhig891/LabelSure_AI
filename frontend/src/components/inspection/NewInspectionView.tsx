import React, { useState, useRef, useEffect } from 'react';
import { 
  UploadCloud, 
  Camera, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  RefreshCw, 
  ArrowRight, 
  FileText, 
  Image as ImageIcon, 
  Info,
  X,
  ScanLine,
  Sliders,
  Check
} from 'lucide-react';
import { sampleProducts } from '../../data/sampleImages';
import { InspectionRecord } from '../../types';
import { inspectionService, CreateInspectionPayload } from '../../services/inspectionService';
import { PageHeader } from '../common/PageHeader';
import { useToast } from '../common/Toast';

interface NewInspectionViewProps {
  onInspectionComplete: (record: InspectionRecord) => void;
  presetScenario?: 'compliant' | 'violations' | 'review' | null;
}

export const NewInspectionView: React.FC<NewInspectionViewProps> = ({
  onInspectionComplete,
  presetScenario
}) => {
  const { showToast } = useToast();

  // Multi-image state
  const [pdpImage, setPdpImage] = useState<string>(sampleProducts.compliantBiscuit.imageSvg);
  const [pdpFileName, setPdpFileName] = useState<string>('pdp_biscuit_label.svg');
  const [pdpFileSize, setPdpFileSize] = useState<string>('248 KB');

  const [rearImage, setRearImage] = useState<string | null>(null);
  const [rearFileName, setRearFileName] = useState<string>('');

  const [sideImage, setSideImage] = useState<string | null>(null);
  const [sideFileName, setSideFileName] = useState<string>('');

  // Commodity Metadata Form
  const [productName, setProductName] = useState('FreshBite Choco Delight Biscuits');
  const [brand, setBrand] = useState('FreshBite Foods Pvt. Ltd.');
  const [category, setCategory] = useState('Packaged Food & Confectionery');
  const [claimedNetWeight, setClaimedNetWeight] = useState('120 g');
  const [batchNumber, setBatchNumber] = useState('FB-2026-CH889');
  const [sampleLocation, setSampleLocation] = useState('Reliance Smart Superstore, Arera Colony, Bhopal, MP');
  const [inspectorNotes, setInspectorNotes] = useState('Sample collected during regular retail market surveillance drive.');

  // Form errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Live Web Camera State
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const pdpInputRef = useRef<HTMLInputElement>(null);
  const rearInputRef = useRef<HTMLInputElement>(null);
  const sideInputRef = useRef<HTMLInputElement>(null);

  // Pre-fill helper for test commodities
  const loadTestSample = (sampleKey: 'compliant' | 'violations' | 'review') => {
    if (sampleKey === 'compliant') {
      const p = sampleProducts.compliantBiscuit;
      setPdpImage(p.imageSvg);
      setPdpFileName('freshbite_biscuits_pdp.svg');
      setPdpFileSize('320 KB');
      setProductName(p.name);
      setBrand(p.brand);
      setCategory(p.category);
      setClaimedNetWeight(p.claimedNetWeight);
      setBatchNumber('FB-2026-CH889');
      setSampleLocation(p.sampleLocation);
    } else if (sampleKey === 'violations') {
      const p = sampleProducts.defectiveSnacks;
      setPdpImage(p.imageSvg);
      setPdpFileName('spicetreat_bhujia_pdp.svg');
      setPdpFileSize('280 KB');
      setProductName(p.name);
      setBrand(p.brand);
      setCategory(p.category);
      setClaimedNetWeight(p.claimedNetWeight);
      setBatchNumber('SP-26-B04');
      setSampleLocation(p.sampleLocation);
    } else {
      const p = sampleProducts.shampooReview;
      setPdpImage(p.imageSvg);
      setPdpFileName('natureglow_shampoo_bottle.svg');
      setPdpFileSize('410 KB');
      setProductName(p.name);
      setBrand(p.brand);
      setCategory(p.category);
      setClaimedNetWeight(p.claimedNetWeight);
      setBatchNumber('NN-SH-802');
      setSampleLocation(p.sampleLocation);
    }
    showToast('info', 'Test Sample Loaded', 'Commodity fields and label imagery populated.');
  };

  useEffect(() => {
    if (presetScenario) {
      loadTestSample(presetScenario);
    }
  }, [presetScenario]);

  // Handle file uploads with format & size verification
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    slot: 'pdp' | 'rear' | 'side'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (max 15MB)
    if (file.size > 15 * 1024 * 1024) {
      showToast('error', 'File Too Large', 'Maximum allowable image size is 15 MB.');
      return;
    }

    const sizeStr = `${(file.size / 1024).toFixed(0)} KB`;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      if (slot === 'pdp') {
        setPdpImage(result);
        setPdpFileName(file.name);
        setPdpFileSize(sizeStr);
        // Clear pdp error if any
        setErrors((prev) => ({ ...prev, pdpImage: '' }));
      } else if (slot === 'rear') {
        setRearImage(result);
        setRearFileName(file.name);
      } else {
        setSideImage(result);
        setSideFileName(file.name);
      }
      showToast('success', 'Image Uploaded', `${file.name} ready for OCR processing.`);
    };
    reader.readAsDataURL(file);
  };

  // Real Web Camera API
  const startCamera = async () => {
    setCameraError(null);
    setIsCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.warn('Camera permission or device not accessible:', err);
      setCameraError('Camera access unavailable. Ensure camera permissions are granted or use file upload.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const captureCameraSnapshot = () => {
    if (videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth || 800;
      canvas.height = video.videoHeight || 600;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        setPdpImage(dataUrl);
        setPdpFileName(`camera_capture_${Date.now()}.jpg`);
        setPdpFileSize('540 KB');
        stopCamera();
        showToast('success', 'Camera Frame Captured', 'Principal Display Panel image recorded.');
      }
    }
  };

  // Validate and submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!productName.trim()) newErrors.productName = 'Commodity Name is required';
    if (!brand.trim()) newErrors.brand = 'Manufacturer or Brand is required';
    if (!category.trim()) newErrors.category = 'Commodity category is required';
    if (!pdpImage) newErrors.pdpImage = 'Principal Display Panel image is mandatory';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('error', 'Validation Error', 'Please complete all required commodity fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: CreateInspectionPayload = {
        productName,
        brand,
        category,
        batchNumber,
        claimedNetWeight,
        sampleLocation,
        images: {
          pdpImage,
          rearImage: rearImage || undefined,
          sideImage: sideImage || undefined
        },
        inspectorNotes
      };

      const result = await inspectionService.createInspection(payload);
      showToast('success', 'Inspection Created', `Generated Reference ${result.id}.`);
      onInspectionComplete(result);
    } catch (err: any) {
      showToast('error', 'Submission Failed', err.message || 'Error executing inspection intake.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <PageHeader
        category="Commodity Intake"
        title="Start New Package Inspection"
        subtitle="Capture or upload product packaging panels and register chain-of-custody metadata for Legal Metrology Rule 6 & 7 compliance verification."
        actions={
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-500">Quick Pre-fill:</span>
            <select
              onChange={(e) => {
                if (e.target.value) loadTestSample(e.target.value as any);
              }}
              className="bg-white border border-slate-300 rounded-lg text-xs font-semibold px-2.5 py-1.5 text-slate-700 shadow-2xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Select Pre-fill Commodity...</option>
              <option value="compliant">Compliant Biscuit Pkg (120g)</option>
              <option value="violations">Defective Snack Pouch (200g)</option>
              <option value="review">Cosmetic Bottle with Glare (180ml)</option>
            </select>
          </div>
        }
      />

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (5 Cols): Commodity Details & Sampling Metadata */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">1. Sample &amp; Commodity Information</h3>
              <p className="text-xs text-slate-500">Physical sample details for chain of custody and legal notice reference</p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Commodity Generic / Common Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g. Chocolate Enrobed Biscuits, Refined Sunflower Oil"
                  className={`w-full px-3 py-2 border rounded-md text-xs text-slate-900 font-medium focus:outline-none focus:ring-1 ${
                    errors.productName ? 'border-rose-500 ring-rose-500' : 'border-slate-300 focus:ring-blue-500'
                  }`}
                />
                {errors.productName && <p className="text-[11px] text-rose-600 mt-0.5">{errors.productName}</p>}
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Manufacturer / Packer / Brand Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="e.g. FreshBite Foods Pvt. Ltd."
                  className={`w-full px-3 py-2 border rounded-md text-xs text-slate-900 font-medium focus:outline-none focus:ring-1 ${
                    errors.brand ? 'border-rose-500 ring-rose-500' : 'border-slate-300 focus:ring-blue-500'
                  }`}
                />
                {errors.brand && <p className="text-[11px] text-rose-600 mt-0.5">{errors.brand}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Commodity Category <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-2.5 py-2 border border-slate-300 rounded-md text-xs text-slate-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="Packaged Food & Confectionery">Food &amp; Confectionery</option>
                    <option value="Packaged Snacks / Namkeen">Snacks &amp; Namkeen</option>
                    <option value="Edible Oils & Vanaspati">Edible Oils &amp; Fats</option>
                    <option value="Dairy & Milk Products">Dairy Products</option>
                    <option value="Personal Care & Cosmetics">Cosmetics &amp; Toiletries</option>
                    <option value="Household Commodities">Household &amp; Cleaning</option>
                    <option value="General Packaged Commodity">General Packaged Good</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Claimed Net Weight/Qty
                  </label>
                  <input
                    type="text"
                    value={claimedNetWeight}
                    onChange={(e) => setClaimedNetWeight(e.target.value)}
                    placeholder="e.g. 120 g, 1 L, 500 ml"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-xs text-slate-900 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Batch / Lot Number
                  </label>
                  <input
                    type="text"
                    value={batchNumber}
                    onChange={(e) => setBatchNumber(e.target.value)}
                    placeholder="e.g. FB-2026-CH889"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-xs font-mono text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Sampling Location
                  </label>
                  <input
                    type="text"
                    value={sampleLocation}
                    onChange={(e) => setSampleLocation(e.target.value)}
                    placeholder="Retail Outlet / Depot Address"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500 truncate"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Inspector Surveillance Observations
                </label>
                <textarea
                  rows={2}
                  value={inspectorNotes}
                  onChange={(e) => setInspectorNotes(e.target.value)}
                  placeholder="Record package seal condition, physical sampling remarks, or retailer details..."
                  className="w-full p-2.5 border border-slate-300 rounded-md text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols): Multi-Panel Image Upload & Camera Capture */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">2. Packaging Label Panels</h3>
                <p className="text-xs text-slate-500">
                  Upload high-resolution photography of the Principal Display Panel (PDP) and auxiliary panels
                </p>
              </div>
              
              <button
                type="button"
                onClick={isCameraActive ? stopCamera : startCamera}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-md text-xs font-semibold border border-blue-200 transition"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>{isCameraActive ? 'Close Camera' : 'Live Camera'}</span>
              </button>
            </div>

            {/* Live Camera Viewport if active */}
            {isCameraActive && (
              <div className="bg-slate-950 rounded-lg p-3 space-y-3 text-center border border-slate-800">
                {cameraError ? (
                  <div className="p-4 text-xs text-rose-300 bg-rose-950/50 rounded-lg border border-rose-800">
                    <p>{cameraError}</p>
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="mt-2 text-xs text-white underline font-semibold"
                    >
                      Dismiss Camera
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="relative aspect-video max-h-72 mx-auto rounded-lg overflow-hidden bg-black flex items-center justify-center">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-4 border border-dashed border-blue-400/70 rounded pointer-events-none flex items-center justify-center">
                        <span className="text-[10px] text-blue-200 bg-black/50 px-2 py-0.5 rounded">
                          Align Principal Display Panel inside frame
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-center space-x-3">
                      <button
                        type="button"
                        onClick={captureCameraSnapshot}
                        className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-bold transition flex items-center space-x-1.5"
                      >
                        <Camera className="h-3.5 w-3.5" />
                        <span>Capture PDP Frame</span>
                      </button>
                      <button
                        type="button"
                        onClick={stopCamera}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md text-xs font-semibold transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Primary Image Slot: Principal Display Panel */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">
                  Primary Panel (PDP) <span className="text-rose-500">*</span>
                </span>
                {pdpImage && (
                  <span className="text-[11px] font-mono text-slate-500">
                    {pdpFileName} ({pdpFileSize})
                  </span>
                )}
              </div>

              {pdpImage ? (
                <div className="relative border border-slate-200 rounded-lg overflow-hidden bg-slate-50 flex items-center justify-center max-h-72">
                  <img src={pdpImage} alt="PDP Preview" className="max-h-72 w-auto object-contain" />
                  <div className="absolute top-2 right-2 flex space-x-1.5">
                    <button
                      type="button"
                      onClick={() => pdpInputRef.current?.click()}
                      className="p-1.5 bg-slate-900/80 hover:bg-slate-900 text-white rounded-md text-xs shadow-md transition"
                      title="Replace PDP Image"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPdpImage('');
                        setPdpFileName('');
                      }}
                      className="p-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-md text-xs shadow-md transition"
                      title="Remove PDP Image"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  onClick={() => pdpInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-lg p-6 text-center cursor-pointer transition bg-slate-50/50 hover:bg-blue-50/30"
                >
                  <UploadCloud className="h-8 w-8 mx-auto text-slate-400" />
                  <p className="text-xs font-semibold text-slate-700 mt-2">
                    Click to select or drop Principal Display Panel photograph
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">JPEG, PNG, WEBP, or SVG up to 15 MB</p>
                </div>
              )}
              <input
                ref={pdpInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, 'pdp')}
                className="hidden"
              />
              {errors.pdpImage && <p className="text-[11px] text-rose-600">{errors.pdpImage}</p>}
            </div>

            {/* Auxiliary Image Slots: Rear & Side Panels */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {/* Rear Panel */}
              <div className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-600 block">Rear Panel (Optional)</span>
                {rearImage ? (
                  <div className="relative border border-slate-200 rounded-md overflow-hidden bg-slate-50 h-28 flex items-center justify-center">
                    <img src={rearImage} alt="Rear Panel" className="max-h-full w-auto object-contain" />
                    <button
                      type="button"
                      onClick={() => {
                        setRearImage(null);
                        setRearFileName('');
                      }}
                      className="absolute top-1 right-1 p-1 bg-rose-600 text-white rounded text-[10px]"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => rearInputRef.current?.click()}
                    className="border border-dashed border-slate-300 hover:border-blue-400 rounded-md p-3 text-center cursor-pointer bg-slate-50/50 hover:bg-blue-50/30 h-28 flex flex-col items-center justify-center"
                  >
                    <ImageIcon className="h-5 w-5 text-slate-400" />
                    <span className="text-[11px] text-slate-600 font-medium mt-1">Upload Rear Panel</span>
                  </div>
                )}
                <input
                  ref={rearInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'rear')}
                  className="hidden"
                />
              </div>

              {/* Side / Seam Panel */}
              <div className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-600 block">Side / Date Code (Optional)</span>
                {sideImage ? (
                  <div className="relative border border-slate-200 rounded-md overflow-hidden bg-slate-50 h-28 flex items-center justify-center">
                    <img src={sideImage} alt="Side Panel" className="max-h-full w-auto object-contain" />
                    <button
                      type="button"
                      onClick={() => {
                        setSideImage(null);
                        setSideFileName('');
                      }}
                      className="absolute top-1 right-1 p-1 bg-rose-600 text-white rounded text-[10px]"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => sideInputRef.current?.click()}
                    className="border border-dashed border-slate-300 hover:border-blue-400 rounded-md p-3 text-center cursor-pointer bg-slate-50/50 hover:bg-blue-50/30 h-28 flex flex-col items-center justify-center"
                  >
                    <ImageIcon className="h-5 w-5 text-slate-400" />
                    <span className="text-[11px] text-slate-600 font-medium mt-1">Upload Side/Seam</span>
                  </div>
                )}
                <input
                  ref={sideInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'side')}
                  className="hidden"
                />
              </div>
            </div>

            {/* Submission Action */}
            <div className="pt-3 border-t border-slate-100">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-sm transition text-xs cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin text-white" />
                    <span>Processing Package Intake &amp; OCR Pipeline...</span>
                  </>
                ) : (
                  <>
                    <ScanLine className="h-4 w-4" />
                    <span>Run Multimodal OCR &amp; Rule Screening</span>
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
};
