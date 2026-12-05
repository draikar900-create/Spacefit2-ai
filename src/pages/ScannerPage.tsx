import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, Sparkles, CheckCircle2, Box, ArrowRight, RefreshCw, AlertCircle, Play } from 'lucide-react';
import { roomAnalysisService } from '../services/roomAnalysisService';
import { DEFAULT_EQUIPMENT_LIST } from '../data/mockData';

interface ScannerPageProps {
  darkMode: boolean;
}

export const ScannerPage: React.FC<ScannerPageProps> = ({ darkMode }) => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [scanResult, setScanResult] = useState<any | null>(null);
  const [editableEquipment, setEditableEquipment] = useState<string[]>([
    'Dumbbells', 'Yoga Mat', 'Resistance Bands', 'Chair / Bench', 'Open Floor Space', 'Wall Space'
  ]);
  const [newItemInput, setNewItemInput] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setScanResult(null);
    }
  };

  const startScan = async () => {
    setScanning(true);
    setScanStep(1);

    setTimeout(() => setScanStep(2), 1000);
    setTimeout(() => setScanStep(3), 2000);

    setTimeout(async () => {
      const result = await roomAnalysisService.analyzeVideoUpload(selectedFile, editableEquipment);
      setScanResult(result);
      setScanning(false);
      setScanStep(0);
    }, 3200);
  };

  const addEquipment = () => {
    if (newItemInput.trim() && !editableEquipment.includes(newItemInput.trim())) {
      setEditableEquipment([...editableEquipment, newItemInput.trim()]);
      setNewItemInput('');
    }
  };

  const removeEquipment = (item: string) => {
    setEditableEquipment(editableEquipment.filter(e => e !== item));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5F36A]/20 text-[#C5F36A] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Spatial Computer Vision AI</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight">AI Room & Equipment Scanner</h1>
        <p className="text-sm text-[#A1A1A1]">
          Upload a 30-second room video or photo tour. Our AI model identifies your workout space and available equipment automatically.
        </p>
      </div>

      {!scanResult && !scanning && (
        <div className={`p-8 sm:p-12 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-8 shadow-xl text-center`}>
          {/* Upload Dropzone */}
          <div className={`border-2 border-dashed ${darkMode ? 'border-[#333] hover:border-[#555] bg-[#202020]' : 'border-slate-300 hover:border-slate-400 bg-slate-50'} rounded-3xl p-10 sm:p-16 transition flex flex-col items-center justify-center relative group cursor-pointer`}>
            <input 
              type="file" 
              accept="video/*,image/*" 
              onChange={handleFileChange} 
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            
            <div className="w-16 h-16 rounded-2xl bg-[#C5F36A]/10 text-[#C5F36A] flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <Camera className="w-8 h-8" />
            </div>

            <h3 className="text-lg font-bold mb-1">
              {selectedFile ? selectedFile.name : 'Drop your 30s room video here, or browse'}
            </h3>
            <p className="text-xs text-[#A1A1A1] max-w-sm mb-6">
              Supports MP4, MOV, WebM, or panoramic photos up to 100MB.
            </p>

            <span className="px-5 py-2.5 rounded-xl bg-[#C5F36A] text-black font-bold text-xs shadow-md">
              Select Video File
            </span>
          </div>

          {selectedFile && (
            <div className="space-y-4 pt-4">
              <div className="p-4 rounded-2xl bg-[#222] border border-[#333] flex items-center justify-between text-sm">
                <span className="font-medium truncate max-w-xs">{selectedFile.name}</span>
                <span className="text-xs text-[#C5F36A] font-semibold">Ready for AI Analysis</span>
              </div>

              <button 
                onClick={startScan}
                className="w-full py-4 rounded-2xl bg-[#C5F36A] text-black font-bold text-base hover:bg-[#b5e35a] shadow-xl shadow-[#C5F36A]/20 transition flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>Run AI Room Analysis</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Scanning Animation State */}
      {scanning && (
        <div className={`p-12 sm:p-20 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} text-center space-y-8 shadow-2xl relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[#C5F36A]/5 animate-pulse pointer-events-none" />

          <div className="w-20 h-20 rounded-3xl bg-[#C5F36A]/20 text-[#C5F36A] flex items-center justify-center mx-auto animate-bounce">
            <Sparkles className="w-10 h-10" />
          </div>

          <div className="space-y-3">
            <h3 className="text-2xl font-bold tracking-tight">Analyzing Your Room Space...</h3>
            <p className="text-sm text-[#A1A1A1]">
              {scanStep === 1 && 'Detecting room boundaries & usable floor area...'}
              {scanStep === 2 && 'Scanning video frames for dumbbells, bands & furniture...'}
              {scanStep === 3 && 'Finalizing equipment-aware workout constraints...'}
            </p>
          </div>

          <div className="max-w-xs mx-auto w-full h-2 rounded-full bg-[#2a2a2a] overflow-hidden">
            <div className="h-full bg-[#C5F36A] animate-pulse w-3/4" />
          </div>
        </div>
      )}

      {/* Analysis Results Screen */}
      {scanResult && !scanning && (
        <div className={`p-8 sm:p-12 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-8 shadow-2xl`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-current/10">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>AI Scan Successful</span>
              </div>
              <h2 className="text-2xl font-bold">Room Analysis Complete</h2>
            </div>

            <div className="flex items-center space-x-3">
              <div className="px-4 py-2 rounded-xl bg-[#222] border border-[#333] text-xs font-semibold">
                Usable Area: <span className="text-[#C5F36A]">{scanResult.estimatedSpaceSqFt} sq ft</span>
              </div>
              <button 
                onClick={() => setScanResult(null)}
                className="p-2.5 rounded-xl border border-[#333] hover:bg-[#222]"
                title="Rescan"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Detected Equipment Tags */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-[#A1A1A1] uppercase tracking-wider">Identified Equipment & Objects</h4>
              <span className="text-xs text-[#C5F36A]">Click any item to remove or add your own</span>
            </div>

            <div className="flex flex-wrap gap-3">
              {editableEquipment.map((eq, i) => (
                <div 
                  key={i}
                  className="px-4 py-2.5 rounded-2xl bg-[#222] border border-[#333] text-xs font-medium flex items-center space-x-3 text-white group"
                >
                  <div className="w-2 h-2 rounded-full bg-[#C5F36A]" />
                  <span>{eq}</span>
                  <button 
                    onClick={() => removeEquipment(eq)}
                    className="text-[#A1A1A1] hover:text-rose-400 font-bold ml-2"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            {/* Add custom equipment */}
            <div className="flex space-x-3 pt-2">
              <input 
                type="text"
                placeholder="Add missing equipment (e.g. Kettlebell)"
                value={newItemInput}
                onChange={(e) => setNewItemInput(e.target.value)}
                className={`flex-1 px-4 py-3 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300'} text-sm focus:border-[#C5F36A] outline-none`}
              />
              <button 
                onClick={addEquipment}
                className="px-6 py-3 rounded-xl bg-[#222] border border-[#333] hover:border-[#555] text-sm font-semibold"
              >
                Add Item
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-current/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#A1A1A1]">
              Equipment & space constraints verified. Ready to generate tailored workout routines.
            </p>
            <button 
              onClick={() => navigate('/generator')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a] shadow-xl shadow-[#C5F36A]/25 transition flex items-center justify-center space-x-2"
            >
              <span>Proceed to Workout Generator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
