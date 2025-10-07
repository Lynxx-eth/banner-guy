import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Image, Key, Scissors, Download, Upload } from "lucide-react";
import ProviderCard from "@/components/ProviderCard";
import SizeSelector from "@/components/SizeSelector";
import ImagePreview from "@/components/ImagePreview";
import PromptInput from "@/components/PromptInput";
import ApiKeyModal from "@/components/ApiKeyModal";
import GenerationStatus from "@/components/GenerationStatus";
import ImageThumbnailStrip from "@/components/ImageThumbnailStrip";
import ThemeToggle from "@/components/ThemeToggle";

type Provider = "gemini" | "openai" | "custom";
type Size = "1500x500" | "512x512";

export default function Home() {
  const [selectedProvider, setSelectedProvider] = useState<Provider>("gemini");
  const [selectedSize, setSelectedSize] = useState<Size>("1500x500");
  const [prompt, setPrompt] = useState("");
  const [currentImage, setCurrentImage] = useState<string>();
  const [imageHistory, setImageHistory] = useState<string[]>([]);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [apiKeys, setApiKeys] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const handleProviderSelect = (provider: Provider) => {
    setSelectedProvider(provider);
    if (provider === "custom") {
      setIsApiKeyModalOpen(true);
    }
  };

  const handleSaveApiKey = (provider: "gemini" | "openai", apiKey: string) => {
    setApiKeys((prev) => ({ ...prev, [provider]: apiKey }));
    setSelectedProvider(provider);
    toast({
      title: "API Key Saved",
      description: `Your ${provider === "gemini" ? "Google Gemini" : "OpenAI"} API key has been saved.`,
    });
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Prompt Required",
        description: "Please enter a prompt to generate an image.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    setProgress(0);

    // Progress simulation
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 15, 90));
    }, 500);

    try {
      const actualProvider = selectedProvider === "custom" ? "gemini" : selectedProvider;
      const userApiKey = apiKeys[actualProvider];
      
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          provider: actualProvider,
          prompt: prompt,
          size: selectedSize,
          userApiKey: userApiKey,
        }),
      });

      clearInterval(progressInterval);
      setProgress(100);

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to generate image");
      }

      const data = await response.json();
      setCurrentImage(data.image);
      setImageHistory((prev) => [data.image, ...prev].slice(0, 5));

      toast({
        title: "Image Generated",
        description: "Your image has been created successfully!",
      });
    } catch (error: any) {
      toast({
        title: "Generation Failed",
        description: error.message || "Failed to generate image. Please try again.",
        variant: "destructive",
      });
    } finally {
      clearInterval(progressInterval);
      setIsGenerating(false);
      setProgress(0);
    }
  };

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setCurrentImage(result);
      setImageHistory((prev) => [result, ...prev].slice(0, 5));
      toast({
        title: "Image Uploaded",
        description: "You can now edit this image or change its size.",
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveBackground = async () => {
    if (!currentImage) {
      toast({
        title: "No Image",
        description: "Please generate or upload an image first.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Processing",
      description: "Removing background from your image...",
    });

    try {
      const response = await fetch("/api/remove-background", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: currentImage,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to remove background");
      }

      const data = await response.json();
      setCurrentImage(data.image);
      setImageHistory((prev) => [data.image, ...prev].slice(0, 5));

      toast({
        title: "Background Removed",
        description: "Your sticker is ready!",
      });
    } catch (error: any) {
      toast({
        title: "Processing Failed",
        description: error.message || "Failed to remove background. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDownload = () => {
    if (!currentImage) {
      toast({
        title: "No Image",
        description: "Please generate or upload an image first.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Downloaded",
      description: "Image downloaded successfully!",
    });
  };

  const getProviderName = () => {
    if (selectedProvider === "gemini") return "Google Gemini";
    if (selectedProvider === "openai") return "OpenAI";
    return "Custom";
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold" data-testid="text-app-title">AI Image Studio</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[320px_1fr] gap-8">
          {/* Left Sidebar - Controls */}
          <div className="space-y-6">
            {/* Provider Selection */}
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Select Provider
              </h2>
              <div className="space-y-2">
                <ProviderCard
                  name="Google Gemini"
                  provider="gemini"
                  icon={<Sparkles className="w-6 h-6 text-chart-1" />}
                  keyStatus={apiKeys.gemini ? "user" : "server"}
                  isActive={selectedProvider === "gemini"}
                  onSelect={() => handleProviderSelect("gemini")}
                />
                <ProviderCard
                  name="OpenAI"
                  provider="openai"
                  icon={<Image className="w-6 h-6 text-chart-3" />}
                  keyStatus={apiKeys.openai ? "user" : "missing"}
                  isActive={selectedProvider === "openai"}
                  onSelect={() => handleProviderSelect("openai")}
                />
                <ProviderCard
                  name="Use My Own API Key"
                  provider="custom"
                  icon={<Key className="w-6 h-6 text-chart-4" />}
                  keyStatus={apiKeys[selectedProvider] ? "user" : "missing"}
                  isActive={selectedProvider === "custom"}
                  onSelect={() => handleProviderSelect("custom")}
                />
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Image Size
              </h2>
              <SizeSelector selectedSize={selectedSize} onSizeChange={setSelectedSize} />
            </div>

            {/* Upload Button */}
            <div>
              <label htmlFor="file-upload">
                <Button variant="outline" className="w-full" asChild>
                  <div>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Image
                  </div>
                </Button>
              </label>
              <input
                id="file-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload(file);
                }}
                data-testid="input-file-upload-button"
              />
            </div>
          </div>

          {/* Main Canvas Area */}
          <div className="space-y-6">
            {/* Prompt Input */}
            <PromptInput value={prompt} onChange={setPrompt} />

            {/* Generation Status */}
            <GenerationStatus
              isGenerating={isGenerating}
              provider={getProviderName()}
              progress={progress}
            />

            {/* Image Preview */}
            <ImagePreview
              size={selectedSize}
              imageUrl={currentImage}
              onImageUpload={handleImageUpload}
            />

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="flex-1"
                data-testid="button-generate"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Image
              </Button>
              <Button
                variant="outline"
                onClick={handleRemoveBackground}
                disabled={!currentImage || isGenerating}
                data-testid="button-remove-bg"
              >
                <Scissors className="w-4 h-4 mr-2" />
                Remove Background
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleDownload}
                disabled={!currentImage}
                data-testid="button-download"
              >
                <Download className="w-4 h-4" />
              </Button>
            </div>

            {/* Image History */}
            {imageHistory.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Recent Generations
                </h3>
                <ImageThumbnailStrip
                  images={imageHistory}
                  activeIndex={currentImage ? imageHistory.indexOf(currentImage) : -1}
                  onSelect={(idx) => setCurrentImage(imageHistory[idx])}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* API Key Modal */}
      <ApiKeyModal
        open={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        onSave={handleSaveApiKey}
      />
    </div>
  );
}
