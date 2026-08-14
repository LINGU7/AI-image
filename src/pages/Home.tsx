import { useState, useCallback } from 'react';
import { AlertCircle, ScanEye } from 'lucide-react';
import { analyzeImage, type AnalysisResult } from '@/services/api';
import { addRecentAnalysis } from '@/services/recentAnalyses';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ImageUploader from '@/components/ImageUploader';
import ImagePreview from '@/components/ImagePreview';
import AnalysisLoader from '@/components/AnalysisLoader';
import ResultCard from '@/components/ResultCard';
import ModelInsights from '@/components/ModelInsights';
import HowItWorks from '@/components/HowItWorks';
import TechStack from '@/components/TechStack';
import About from '@/components/About';
import RecentAnalyses from '@/components/RecentAnalyses';
import Footer from '@/components/Footer';

type AppState = 'initial' | 'selected' | 'analyzing' | 'result' | 'error';

export default function Home() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [appState, setAppState] = useState<AppState>('initial');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string>('');
  const [recentTrigger, setRecentTrigger] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  const scrollToAnalyze = () => {
    document.getElementById('analyze')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleImageSelected = useCallback((file: File) => {
    setSelectedFile(file);
    setError('');
    setResult(null);
    setShowDetails(false);

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    const img = new Image();
    img.onload = () => setDimensions({ width: img.naturalWidth, height: img.naturalHeight });
    img.src = url;

    setAppState('selected');
  }, []);

  const handleRemove = useCallback(() => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl('');
    setDimensions(null);
    setResult(null);
    setError('');
    setShowDetails(false);
    setAppState('initial');
  }, [previewUrl]);

  const handleAnalyze = useCallback(async () => {
    if (!selectedFile) return;

    setAppState('analyzing');
    setError('');

    try {
      const analysisResult = await analyzeImage(selectedFile);
      setResult(analysisResult);
      setAppState('result');

      addRecentAnalysis({
        prediction: analysisResult.prediction,
        confidence: analysisResult.confidence,
        fileName: selectedFile.name,
      });
      setRecentTrigger((prev) => prev + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to analyze this image. Please try another image.');
      setAppState('error');
    }
  }, [selectedFile]);

  const handleReset = useCallback(() => {
    handleRemove();
    scrollToAnalyze();
  }, [handleRemove]);

  const handleViewDetails = useCallback(() => {
    setShowDetails(true);
    setTimeout(() => {
      document.getElementById('model-insights')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen bg-base-900">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero onAnalyzeClick={scrollToAnalyze} />

        {/* Analyze Section */}
        <section id="analyze" className="section-padding relative">
          <div className="container-max">
            <div className="max-w-3xl mx-auto">
              {/* Header */}
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
                  <ScanEye className="w-3.5 h-3.5 text-accent-violet" />
                  <span className="text-xs font-medium text-gray-300">Analysis</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                  Analyze Your <span className="gradient-text-static">Image</span>
                </h2>
                <p className="text-gray-400 max-w-xl mx-auto">
                  Upload an image to check whether it is likely real or AI-generated.
                </p>
              </div>

              {/* State: Initial */}
              {appState === 'initial' && (
                <div className="animate-fade-in-up">
                  <ImageUploader onImageSelected={handleImageSelected} onError={setError} />
                  {error && (
                    <div className="mt-4 glass-card p-4 border-l-2 border-red-500/50 flex items-center gap-3 animate-fade-in">
                      <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                      <p className="text-sm text-gray-300">{error}</p>
                    </div>
                  )}
                </div>
              )}

              {/* State: Selected */}
              {appState === 'selected' && selectedFile && (
                <ImagePreview
                  file={selectedFile}
                  onRemove={handleRemove}
                  onAnalyze={handleAnalyze}
                  isAnalyzing={false}
                />
              )}

              {/* State: Analyzing */}
              {appState === 'analyzing' && selectedFile && (
                <div>
                  <ImagePreview
                    file={selectedFile}
                    onRemove={handleRemove}
                    onAnalyze={handleAnalyze}
                    isAnalyzing
                  />
                  <div className="mt-6">
                    <AnalysisLoader />
                  </div>
                </div>
              )}

              {/* State: Result */}
              {appState === 'result' && result && selectedFile && (
                <div className="space-y-6">
                  <ResultCard
                    result={result}
                    fileName={selectedFile.name}
                    fileSize={selectedFile.size}
                    previewUrl={previewUrl}
                    dimensions={dimensions}
                    onReset={handleReset}
                    onViewDetails={handleViewDetails}
                  />
                  {showDetails && (
                    <div id="model-insights" className="animate-fade-in-up">
                      <ModelInsights
                        result={result}
                        fileName={selectedFile.name}
                        fileSize={selectedFile.size}
                        dimensions={dimensions}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* State: Error */}
              {appState === 'error' && (
                <div className="space-y-6">
                  <div className="glass-card p-6 border-l-2 border-red-500/50 flex items-start gap-4 animate-fade-in">
                    <AlertCircle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-white mb-1">Analysis Failed</p>
                      <p className="text-sm text-gray-400">{error}</p>
                    </div>
                  </div>
                  <ImageUploader onImageSelected={handleImageSelected} onError={setError} />
                </div>
              )}
            </div>
          </div>
        </section>

        <RecentAnalyses refreshTrigger={recentTrigger} />
        <HowItWorks />
        <TechStack />
        <About />
      </main>

      <Footer />
    </div>
  );
}
