import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, Zap, Palette, Download } from "lucide-react";
import { Link } from "wouter";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-purple-500" />
            <span className="text-xl font-bold text-white">{APP_TITLE}</span>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link href="/generator">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Ir para Gerador
                  </Button>
                </Link>
                <Button variant="ghost" onClick={logout} className="text-slate-300">
                  Sair
                </Button>
              </>
            ) : (
              <Button
                onClick={() => window.location.href = getLoginUrl()}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                Fazer Login
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Crie Imagens Incríveis com IA
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Studio Autoflow é uma plataforma SaaS que permite gerar e editar imagens
            de alta qualidade usando inteligência artificial. Basta descrever o que
            você quer e deixe a IA fazer a magia.
          </p>
          {!isAuthenticated ? (
            <Button
              onClick={() => window.location.href = getLoginUrl()}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
            >
              Começar Agora
            </Button>
          ) : (
            <Link href="/generator">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
              >
                Ir para o Gerador
              </Button>
            </Link>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="p-8 bg-slate-800 border-slate-700 hover:border-purple-500 transition-colors">
            <Sparkles className="w-12 h-12 text-purple-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Geração de Imagens
            </h3>
            <p className="text-slate-400">
              Descreva qualquer imagem em palavras e deixe a IA gerar uma imagem
              de alta qualidade em segundos.
            </p>
          </Card>

          <Card className="p-8 bg-slate-800 border-slate-700 hover:border-blue-500 transition-colors">
            <Palette className="w-12 h-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Edição de Imagens
            </h3>
            <p className="text-slate-400">
              Faça upload de uma imagem existente e edite-a com prompts de texto.
              Adicione, remova ou modifique elementos facilmente.
            </p>
          </Card>

          <Card className="p-8 bg-slate-800 border-slate-700 hover:border-green-500 transition-colors">
            <Zap className="w-12 h-12 text-green-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Créditos Flexíveis
            </h3>
            <p className="text-slate-400">
              Escolha um plano que se adequa ao seu uso. Cada imagem custa 1 crédito,
              sem limites de qualidade.
            </p>
          </Card>
        </div>

        {/* Pricing Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Planos de Assinatura
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Free Plan */}
            <Card className="p-8 bg-slate-800 border-slate-700">
              <h3 className="text-2xl font-bold text-white mb-2">Gratuito</h3>
              <p className="text-slate-400 mb-6">Para experimentar</p>
              <div className="mb-6">
                <p className="text-4xl font-bold text-white">R$ 0</p>
                <p className="text-slate-400 text-sm">por mês</p>
              </div>
              <Button variant="outline" className="w-full mb-6">
                Começar Agora
              </Button>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  0 créditos/mês
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Acesso básico
                </li>
              </ul>
            </Card>

            {/* Basic Plan */}
            <Card className="p-8 bg-gradient-to-br from-purple-900 to-slate-800 border-purple-500 relative">
              <div className="absolute top-0 right-0 bg-purple-600 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
                Popular
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Básico</h3>
              <p className="text-slate-300 mb-6">Para criadores ocasionais</p>
              <div className="mb-6">
                <p className="text-4xl font-bold text-white">R$ 19,90</p>
                <p className="text-slate-400 text-sm">por mês</p>
              </div>
              <Button className="w-full mb-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Escolher Plano
              </Button>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  100 créditos/mês
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Geração de imagens
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Edição básica
                </li>
              </ul>
            </Card>

            {/* Pro Plan */}
            <Card className="p-8 bg-slate-800 border-slate-700">
              <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
              <p className="text-slate-400 mb-6">Para criadores profissionais</p>
              <div className="mb-6">
                <p className="text-4xl font-bold text-white">R$ 49,90</p>
                <p className="text-slate-400 text-sm">por mês</p>
              </div>
              <Button variant="outline" className="w-full mb-6">
                Escolher Plano
              </Button>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  500 créditos/mês
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Geração avançada
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Edição iterativa
                </li>
              </ul>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center py-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Pronto para começar?
          </h2>
          <p className="text-slate-400 mb-8">
            Junte-se a milhares de criadores usando Studio Autoflow
          </p>
          {!isAuthenticated ? (
            <Button
              onClick={() => window.location.href = getLoginUrl()}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
            >
              Fazer Login Agora
            </Button>
          ) : (
            <Link href="/generator">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
              >
                Ir para o Gerador
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
          <p>&copy; 2025 Studio Autoflow. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
