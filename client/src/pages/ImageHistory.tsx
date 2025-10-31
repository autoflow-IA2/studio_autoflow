import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Download, Trash2, Loader2, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";

export default function ImageHistory() {
  const { isAuthenticated } = useAuth();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const historyQuery = trpc.image.history.useQuery({
    limit: 20,
    offset: 0,
  });

  const handleDownload = (imageUrl: string) => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `studio-autoflow-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Imagem baixada com sucesso!");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-4">
        <Card className="w-full max-w-md p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Histórico</h1>
          <p className="text-slate-600 mb-6">
            Faça login para ver seu histórico de imagens
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <Link href="/generator">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Histórico</h1>
            <p className="text-slate-600">
              Veja todas as imagens que você gerou
            </p>
          </div>
        </div>

        {/* Loading State */}
        {historyQuery.isLoading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        )}

        {/* Empty State */}
        {!historyQuery.isLoading && (!historyQuery.data || historyQuery.data.length === 0) && (
          <Card className="p-12 text-center">
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">
              Nenhuma imagem gerada ainda
            </h2>
            <p className="text-slate-600 mb-6">
              Comece gerando uma imagem para ver seu histórico aqui
            </p>
            <Link href="/generator">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Ir para Gerador
              </Button>
            </Link>
          </Card>
        )}

        {/* Image Grid */}
        {!historyQuery.isLoading && historyQuery.data && historyQuery.data.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {historyQuery.data.map((image) => (
                <Card
                  key={image.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedImage(image.imageUrl)}
                >
                  <div className="relative bg-slate-200 aspect-square overflow-hidden">
                    <img
                      src={image.imageUrl}
                      alt={image.prompt}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-slate-600 line-clamp-2 mb-3">
                      {image.prompt}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(image.imageUrl);
                        }}
                        variant="outline"
                        size="sm"
                        className="flex-1"
                      >
                        <Download className="w-4 h-4 mr-1" />
                        Baixar
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* Image Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedImage(null)}
          >
            <Card className="max-w-2xl w-full">
              <div className="relative bg-slate-200">
                <img
                  src={selectedImage}
                  alt="Full size"
                  className="w-full"
                />
              </div>
              <div className="p-6 flex gap-2">
                <Button
                  onClick={() => handleDownload(selectedImage)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Baixar
                </Button>
                <Button
                  onClick={() => setSelectedImage(null)}
                  variant="outline"
                  className="flex-1"
                >
                  Fechar
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
