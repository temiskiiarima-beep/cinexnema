import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Play,
  Star,
  Calendar,
  Clock,
  Eye,
  ChevronLeft,
  ChevronRight,
  Info,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

export default function Series() {
  const { user } = useAuth();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Dados das séries da plataforma
  const baseSeriesList = [
    {
      id: 1,
      title: "Between Heaven and Hell",
      description:
        "Uma saga épica que explora os limites entre o bem e o mal, onde anjos e demônios coexistem em um mundo moderno.",
      shortDescription:
        "Drama sobrenatural sobre anjos e demônios no mundo moderno",
      genre: "Drama Sobrenatural",
      rating: 4.9,
      seasons: 7,
      episodes: 84,
      releaseYear: 2025,
      status: "Em Produção",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2Ff280dc7f1a3b442bb1f2a4e0b57c6521%2F53ce9d12d034482db26dcf63073a2cfe?format=webp&width=800",
      isAvailable: true,
      isExclusive: true,
      views: "2.1M",
    },
    {
      id: 2,
      title: "Mysteries of the Night",
      description:
        "Uma série de suspense psicológico que acompanha detetives investigando crimes sobrenaturais em uma cidade onde a realidade e o pesadelo se confundem.",
      shortDescription: "Suspense psicol��gico com elementos sobrenaturais",
      genre: "Suspense/Terror",
      rating: 4.7,
      seasons: 4,
      episodes: 48,
      releaseYear: 2025,
      status: "Pré-produção",
      image:
        "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800&h=600&fit=crop",
      isAvailable: false,
      isExclusive: true,
      views: "800K",
    },
    {
      id: 3,
      title: "Raízes Brasileiras",
      description:
        "Uma saga histórica que retrata a formação do Brasil através de cinco gerações de uma família, explorando tradições, lutas e conquistas do povo brasileiro.",
      shortDescription: "Drama histórico sobre a formação do Brasil",
      genre: "Drama Histórico",
      rating: 4.8,
      seasons: 5,
      episodes: 60,
      releaseYear: 2025,
      status: "Roteiro",
      image:
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop",
      isAvailable: false,
      isExclusive: true,
      views: "1.2M",
    },
    {
      id: 4,
      title: "Cyber Futures",
      description:
        "No ano 2080, a humanidade vive em megacidades conectadas. Acompanhe hackers, androides e rebeldes lutando contra corporações que controlam a tecnologia.",
      shortDescription: "Ficção científica cyberpunk futurista",
      genre: "Ficção Científica",
      rating: 4.6,
      seasons: 3,
      episodes: 36,
      releaseYear: 2026,
      status: "Desenvolvimento",
      image:
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop",
      isAvailable: false,
      isExclusive: true,
      views: "950K",
    },
    {
      id: 5,
      title: "Família Digital",
      description:
        "Uma comédia contemporânea que retrata de forma divertida e tocante como a tecnologia impacta os relacionamentos familiares modernos.",
      shortDescription: "Comédia sobre tecnologia e relacionamentos",
      genre: "Comédia",
      rating: 4.4,
      seasons: 2,
      episodes: 24,
      releaseYear: 2025,
      status: "Pós-produção",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop",
      isAvailable: false,
      isExclusive: false,
      views: "650K",
    },
    {
      id: 6,
      title: "Ocean Depths",
      description:
        "Exploradores marinhos descobrem civilizações perdidas nas profundezas do oceano, revelando segredos que podem mudar o destino da humanidade.",
      shortDescription: "Aventura submarina com mistérios antigos",
      genre: "Aventura/Mistério",
      rating: 4.5,
      seasons: 3,
      episodes: 30,
      releaseYear: 2026,
      status: "Conceito",
      image:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop",
      isAvailable: false,
      isExclusive: true,
      views: "420K",
    },
  ];

  // Gera banners de propaganda para criadores (substitui imagens de teste)
  const createAdBanner = (
    headline: string,
    sub: string,
    left: string,
    right: string,
  ) => {
    const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns='http://www.w3.org/2000/svg' width='1200' height='675' viewBox='0 0 1200 675'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${left}'/><stop offset='100%' stop-color='${right}'/></linearGradient></defs><rect width='1200' height='675' fill='url(#g)'/><g fill='white' font-family='system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif'><text x='60' y='320' font-size='64' font-weight='700'>${headline}</text><text x='60' y='390' font-size='36' opacity='0.95'>${sub}</text><text x='60' y='450' font-size='28' opacity='0.85'>Aguarde aprovação do Admin</text></g></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  };

  const colorPairs: [string, string][] = [
    ["#FF5A00", "#7C3AED"],
    ["#10B981", "#3B82F6"],
    ["#F59E0B", "#EF4444"],
    ["#8B5CF6", "#EC4899"],
  ];
  const adBackgrounds: string[] = [
    "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963f?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1485841890310-6a055c88698a?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1600&h=900&fit=crop",
  ];
  const adMessages: string[] = [
    "Ganhe ATÉ 70% da receita a partir do 3º mês",
    "Publique grátis por 3 meses — comece agora",
    "Torne-se Assinante Premium em 4K",
  ];

  const seriesList: any[] = baseSeriesList.map((s, i) => {
    if (s.title === "Between Heaven and Hell") return s;
    const [c1, c2] = colorPairs[i % colorPairs.length];
    const img = adBackgrounds[i % adBackgrounds.length];
    const msg = adMessages[i % adMessages.length];
    return {
      id: s.id,
      type: "ad",
      title: msg.includes("Assinante")
        ? "Torne-se Assinante"
        : "Seja Criador XNEMA",
      description: msg.includes("Assinante")
        ? "Acesso premium ilimitado em 4K • Sem anúncios"
        : "Publique grátis por 3 meses • Ganhos a partir do 3º mês (ATÉ 70%)",
      image: img,
      colors: [c1, c2],
    };
  });

  // Ads for carousel (creator and subscriber)
  const makeHeroAd = (title: string, desc: string, bgUrl: string) => ({
    id: `ad-${Math.random().toString(36).slice(2)}`,
    type: "ad",
    title,
    description: desc,
    image: bgUrl,
  });
  const heroAds = [
    makeHeroAd(
      "Seja Criador XNEMA",
      "Publique grátis por 3 meses • Ganhos a partir do 3º mês (ATÉ 70%)",
      adBackgrounds[0],
    ),
    makeHeroAd(
      "Torne-se Assinante",
      "Acesso premium ilimitado em 4K • Sem anúncios",
      adBackgrounds[1],
    ),
  ];

  // Build slides: insert one ad every 10 items (and always inject two early for now)
  const slides = (() => {
    const out: any[] = [];
    seriesList.forEach((item, idx) => {
      out.push(item);
      if ((idx + 1) % 10 === 0) out.push(heroAds[(idx / 10) % heroAds.length]);
    });
    if (seriesList.length < 10) {
      out.splice(Math.min(3, out.length), 0, heroAds[0]);
      out.splice(Math.min(7, out.length), 0, heroAds[1]);
    }
    return out;
  })();

  // Auto-rotation do carrossel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Muda a cada 5 segundos

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const currentSeries: any = slides[currentSlide];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Em Produção":
        return "bg-green-500";
      case "Pré-produção":
        return "bg-yellow-500";
      case "Pós-produção":
        return "bg-blue-500";
      case "Roteiro":
        return "bg-purple-500";
      case "Desenvolvimento":
        return "bg-orange-500";
      case "Conceito":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-xnema-dark text-white">
        {/* Hero Carousel Section */}
        <section className="relative h-screen overflow-hidden">
          {/* Background Image with Parallax Effect */}
          <div
            className="absolute inset-0 transition-all duration-1000 ease-in-out"
            style={{
              backgroundImage: `${currentSeries.type === "ad" ? "linear-gradient(45deg, rgba(0,0,0,0.75), rgba(0,0,0,0.5))" : "linear-gradient(45deg, rgba(0,0,0,0.7), rgba(0,0,0,0.45))"}, url(${currentSeries.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              transform: `scale(${1.1 + currentSlide * 0.02})`,
            }}
          />

          {/* Content Overlay */}
          <div className="relative z-10 h-full flex items-center">
            <div className="container mx-auto px-8">
              <div className="max-w-4xl">
                {/* Series/Ad Info */}
                <div className="mb-6">
                  {currentSeries.type === "ad" ? (
                    <>
                      <div className="flex items-center gap-4 mb-4">
                        <Badge className="bg-white/20 text-white px-3 py-1">
                          Anúncio
                        </Badge>
                      </div>
                      <div className="bg-black/50 backdrop-blur-sm rounded-xl p-4 md:p-6 inline-block max-w-3xl">
                        <h1 className="text-5xl lg:text-7xl font-bold mb-3 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
                          {currentSeries.title}
                        </h1>
                        <p className="text-lg lg:text-xl text-white/90 leading-relaxed">
                          {currentSeries.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 mb-8">
                        <Button
                          size="lg"
                          className="bg-xnema-orange hover:bg-xnema-orange/90 text-black font-semibold text-lg px-8 py-4"
                          asChild
                        >
                          <Link to="/login-select">Cadastro de Criadores</Link>
                        </Button>
                        <Button
                          size="lg"
                          variant="outline"
                          className="border-white text-white hover:bg-white hover:text-black text-lg px-8 py-4"
                          asChild
                        >
                          <Link to="/register">Torne-se Assinante</Link>
                        </Button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-4 mb-4">
                        <Badge className="bg-xnema-orange text-black px-3 py-1">
                          SÉRIE XNEMA
                        </Badge>
                        {currentSeries.isExclusive && (
                          <Badge className="bg-gradient-to-r from-xnema-purple to-xnema-orange text-white px-3 py-1">
                            EXCLUSIVO
                          </Badge>
                        )}
                        <Badge
                          className={`${getStatusColor(currentSeries.status)} text-white px-3 py-1`}
                        >
                          {currentSeries.status}
                        </Badge>
                      </div>
                      <div className="bg-black/50 backdrop-blur-sm rounded-xl p-4 md:p-6 inline-block">
                        <h1 className="text-5xl lg:text-7xl font-bold mb-3 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
                          {currentSeries.title}
                        </h1>
                      </div>
                      <div className="flex items-center gap-6 text-lg mb-6">
                        <div className="flex items-center gap-2">
                          <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                          <span className="font-semibold">
                            {currentSeries.rating}
                          </span>
                        </div>
                        <span>{currentSeries.genre}</span>
                        <span>{currentSeries.releaseYear}</span>
                        <span>{currentSeries.seasons} temporadas</span>
                        <span>{currentSeries.episodes} episódios</span>
                      </div>
                      <div className="mt-4">
                        <p className="text-lg lg:text-xl text-white/90 mb-8 max-w-3xl leading-relaxed">
                          {currentSeries.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 mb-8">
                        <Button
                          size="lg"
                          className="bg-xnema-orange hover:bg-xnema-orange/90 text-black font-semibold text-lg px-8 py-4"
                          asChild
                        >
                          <Link to={`/series/${currentSeries.id}`}>
                            <div className="flex items-center">
                              <Info className="w-6 h-6 mr-2" />
                              Ver Detalhes
                            </div>
                          </Link>
                        </Button>
                        {currentSeries.isAvailable && user ? (
                          <Button
                            size="lg"
                            variant="outline"
                            className="border-white text-white hover:bg-white hover:text-black text-lg px-8 py-4"
                            asChild
                          >
                            <Link to="/between-heaven-hell">
                              <div className="flex items-center">
                                <Play className="w-6 h-6 mr-2" />
                                Assistir Agora
                              </div>
                            </Link>
                          </Button>
                        ) : (
                          <Button
                            size="lg"
                            variant="outline"
                            className="border-white text-white hover:bg-white hover:text-black text-lg px-8 py-4"
                            asChild
                          >
                            <Link to="/register">
                              <div className="flex items-center">
                                <Eye className="w-6 h-6 mr-2" />
                                {currentSeries.isAvailable
                                  ? "Criar Conta"
                                  : "Notificar Lançamento"}
                              </div>
                            </Link>
                          </Button>
                        )}
                      </div>
                      <div className="flex items-center gap-6 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                          <Eye className="w-4 h-4" />
                          <span>{currentSeries.views} visualizações</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>Lançamento: {currentSeries.releaseYear}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>~45min por episódio</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="absolute inset-y-0 left-4 flex items-center z-20">
            <Button
              variant="ghost"
              size="lg"
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 text-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
          </div>

          <div className="absolute inset-y-0 right-4 flex items-center z-20">
            <Button
              variant="ghost"
              size="lg"
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 text-white"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="flex gap-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "bg-xnema-orange scale-125"
                      : "bg-white/50 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Series Counter */}
          <div className="absolute bottom-8 right-8 z-20 text-white/70">
            <span className="text-lg">
              {String(currentSlide + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>
        </section>

        {/* Series Grid Section */}
        <section className="py-20 bg-xnema-surface">
          <div className="container mx-auto px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Todas as <span className="text-xnema-orange">Séries XNEMA</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-gradient-to-br from-xnema-purple/20 to-xnema-orange/20 border-gray-700 p-8 text-center">
                <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-black/30 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-xnema-orange fill-current"
                  >
                    <path d="M4 3h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-4 4v-4H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v10h14V5H5zm3 2h2v2H8V7zm3 0h2v2h-2V7zm3 0h2v2h-2V7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold mb-2">Seu filme aqui</h3>
                <p className="text-gray-300 mb-6">
                  Divulgue seu longa ou curta na XNEMA. Aprovado pelo Admin,
                  aparece em destaque para toda a base.
                </p>
                <Button
                  asChild
                  className="bg-xnema-orange text-black hover:bg-xnema-orange/90"
                >
                  <Link to="/login-select">Enviar projeto</Link>
                </Button>
              </Card>

              <Card className="bg-gradient-to-br from-xnema-orange/15 to-xnema-purple/15 border-gray-700 p-8 text-center">
                <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-black/30 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-xnema-orange fill-current"
                  >
                    <path d="M3 4h18v2H3V4zm0 4h12v2H3V8zm0 4h18v2H3v-2zm0 4h12v2H3v-2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold mb-2">
                  Seu seriado aqui
                </h3>
                <p className="text-gray-300 mb-6">
                  Traga sua série original. Temporadas e episódios organizados
                  com analytics e monetização.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="border-xnema-orange text-white hover:bg-white hover:text-black"
                >
                  <Link to="/login-select">Propor série</Link>
                </Button>
              </Card>

              <Card className="bg-xnema-dark/60 border-dashed border-2 border-gray-700 p-8 text-center">
                <h3 className="text-2xl font-semibold mb-2">
                  Torne-se um criador
                </h3>
                <p className="text-gray-300 mb-6">
                  Publique na plataforma, acompanhe desempenho e receba por
                  visualizações. Comece em minutos.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <Button
                    asChild
                    className="bg-xnema-orange text-black hover:bg-xnema-orange/90"
                  >
                    <Link to="/login-select">Seja Criador</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-black"
                  >
                    <Link to="/creator-terms">Política do Criador</Link>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-r from-xnema-orange/10 to-xnema-purple/10">
          <div className="container mx-auto px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Pronto para <span className="text-xnema-orange">Assistir?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Crie sua conta gratuitamente e comece a explorar o melhor do
              entretenimento brasileiro.
            </p>
            <Button
              size="lg"
              className="bg-xnema-orange hover:bg-xnema-orange/90 text-black font-semibold"
              asChild
            >
              <Link to="/register">
                <div className="flex items-center">
                  <Play className="w-5 h-5 mr-2" />
                  Começar Agora
                </div>
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </Layout>
  );
}
