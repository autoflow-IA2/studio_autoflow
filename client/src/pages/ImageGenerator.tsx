import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Loader2, Sparkles, Download } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function ImageGenerator() {
  const { user, isAuthenticated } = useAuth();
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<{
    url: string;
    creditsRemaining: number;
  } | null>(null);

  const generateMutation = trpc.image.generate.useMutation();
  const creditsQuery = trpc.credits.getBalance.useQuery();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Por favor, descreva a imagem que deseja gerar");
      return;
    }

    setIsLoading(true);
    try {
      const result = await generateMutation.mutateAsync({ prompt });
      if (result.imageUrl) {
        setGeneratedImage({
          url: result.imageUrl,
          creditsRemaining: result.creditsRemaining,
        });
      }
      setPrompt("");
      await creditsQuery.refetch();
      toast.success("Imagem gerada com sucesso!");
    } catch (error: any) {
      toast.error(error.message || "Erro ao gerar imagem");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = (imageUrl: string) => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `studio-autoflow-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-4">
        <Card className="w-full max-w-md p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Studio Autoflow</h1>
          <p className="text-slate-600 mb-6">
            Crie e edite imagens com IA de forma fácil e rápida
          </p>
          <p className="text-sm text-slate-500">
            Faça login para começar a gerar imagens
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Studio Autoflow
          </h1>
          <p className="text-slate-600">
            Gere imagens incríveis com IA usando apenas um prompt
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Gerar Imagem
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Descreva sua imagem
                  </label>
                  <Textarea
                    placeholder="Ex: Um gato astronauta em estilo pixel art, flutuando no espaço com um foguete ao fundo..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[120px] resize-none"
                    disabled={isLoading}
                  />
                </div>

                {/* Credits Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm font-medium text-blue-900">
                    Créditos disponíveis
                  </p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">
                    {creditsQuery.data?.balance ?? 0}
                  </p>
                  <p className="text-xs text-blue-700 mt-1">
                    1 crédito = 1 imagem
                  </p>
                </div>

                <a href="/history" className="block">
                  <Button variant="outline" className="w-full">
                    Ver Histórico
                  </Button>
                </a>

                <Button
                  onClick={handleGenerate}
                  disabled={isLoading || !prompt.trim() || (creditsQuery.data?.balance ?? 0) < 1}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Gerando...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Gerar Imagem
                    </>
                  )}
                </Button>

                {(creditsQuery.data?.balance ?? 0) < 1 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-sm text-amber-800">
                      Você não tem créditos disponíveis. Faça upgrade do seu plano.
                    </p>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Generated Image Section */}
          <div className="lg:col-span-2">
            {generatedImage ? (
              <Card className="p-6">
                <div className="space-y-4">
                  <div className="relative bg-slate-200 rounded-lg overflow-hidden aspect-square">
                    <img
                      src={generatedImage.url}
                      alt="Generated"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleDownload(generatedImage.url)}
                      variant="outline"
                      className="flex-1"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Baixar
                    </Button>
                    <Button
                      onClick={() => setGeneratedImage(null)}
                      variant="outline"
                      className="flex-1"
                    >
                      Limpar
                    </Button>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-sm text-green-800">
                      ✓ Imagem gerada com sucesso!
                    </p>
                    <p className="text-xs text-green-700 mt-1">
                      Créditos restantes: {generatedImage.creditsRemaining}
                    </p>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="p-12 flex items-center justify-center min-h-[500px] bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-dashed">
                <div className="text-center">
                  <Sparkles className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500 text-lg">
                    Descreva uma imagem para começar
                  </p>
                  <p className="text-slate-400 text-sm mt-2">
                    Suas imagens geradas aparecerão aqui
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
