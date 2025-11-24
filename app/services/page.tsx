import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Users, Award, Hammer, Palette, Settings, ArrowRight, CheckCircle, Zap } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Architecture & Conception",
      description: "Conception architecturale sur mesure avec modélisation 3D et réalité virtuelle",
      features: [
        "Plans architecturaux détaillés",
        "Modélisation 3D photoréaliste",
        "Réalité virtuelle immersive",
        "Études de faisabilité",
      ],
      color: "from-blue-600 to-indigo-600",
      slug: "architecture",
      price: "À partir de 2M FCFA",
    },
    {
      icon: Users,
      title: "Construction Premium",
      description: "Construction haut de gamme avec matériaux nobles et finitions d'exception",
      features: ["Maisons de luxe clé en main", "Bâtiments commerciaux", "Résidences privées", "Suivi 24/7"],
      color: "from-orange-500 to-red-500",
      slug: "construction",
      price: "À partir de 50M FCFA",
    },
    {
      icon: Award,
      title: "Rénovation & Extension",
      description: "Transformation complète avec design contemporain et technologies modernes",
      features: ["Rénovation énergétique", "Extensions de maison", "Mise aux normes", "Optimisation d'espaces"],
      color: "from-purple-500 to-blue-500",
      slug: "renovation",
      price: "À partir de 10M FCFA",
    },
    {
      icon: Hammer,
      title: "Gros Œuvre",
      description: "Travaux de structure et fondations avec expertise technique avancée",
      features: ["Fondations spéciales", "Structure béton armé", "Maçonnerie traditionnelle", "Étanchéité"],
      color: "from-slate-600 to-blue-600",
      slug: "gros-oeuvre",
      price: "À partir de 15M FCFA",
    },
    {
      icon: Palette,
      title: "Design d'Intérieur",
      description: "Aménagement et décoration d'espaces avec style contemporain",
      features: ["Conception d'espaces", "Mobilier sur mesure", "Éclairage design", "Décoration complète"],
      color: "from-pink-500 to-purple-500",
      slug: "design",
      price: "À partir de 5M FCFA",
    },
    {
      icon: Settings,
      title: "Suivi de Chantier",
      description: "Accompagnement et supervision complète de vos travaux",
      features: ["Coordination des corps d'état", "Contrôle qualité", "Planning et délais", "Reporting client"],
      color: "from-emerald-500 to-blue-500",
      slug: "suivi",
      price: "À partir de 1M FCFA",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-orange-600/10 to-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container relative px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-blue-600/20 text-blue-300 border-blue-600/30">Nos Services</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Une expertise{" "}
              <span className="bg-gradient-to-r from-blue-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                complète
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              De la conception architecturale à la livraison clé en main, nous maîtrisons chaque étape de votre projet
              avec une attention particulière aux détails et à la qualité.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="container px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-blue-100 border border-blue-200 rounded-full px-6 py-3 mb-6">
              <Zap className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-800">Services Premium</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nos{" "}
              <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                expertises
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                {/* Gradient background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                ></div>

                <CardHeader className="relative">
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.color} mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                  >
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-orange-600 group-hover:bg-clip-text transition-all duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <div className="text-lg font-bold bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent mt-2">
                    {service.price}
                  </div>
                </CardHeader>

                <CardContent className="relative">
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href={`/services/${service.slug}`}>
                    <Button className="w-full group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-orange-600 group-hover:text-white transition-all duration-300 shadow-lg">
                      En savoir plus
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Processus de Travail */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-slate-900 to-blue-800 text-white relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container relative px-4">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-white/10 backdrop-blur-sm border border-white/20">Méthodologie</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Notre{" "}
              <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                processus
              </span>{" "}
              de travail
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Une méthodologie éprouvée pour garantir la réussite de votre projet
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Analyse de vos besoins et étude de faisabilité",
                color: "from-blue-500 to-cyan-500",
              },
              {
                step: "02",
                title: "Conception",
                description: "Création des plans et modélisation 3D",
                color: "from-purple-500 to-blue-500",
              },
              {
                step: "03",
                title: "Validation",
                description: "Présentation et ajustements selon vos retours",
                color: "from-orange-500 to-red-500",
              },
              {
                step: "04",
                title: "Réalisation",
                description: "Exécution des travaux avec suivi qualité",
                color: "from-emerald-500 to-blue-500",
              },
            ].map((process, index) => (
              <div key={index} className="text-center group">
                <div
                  className={`w-20 h-20 bg-gradient-to-r ${process.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xl`}
                >
                  <span className="text-2xl font-bold text-white">{process.step}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">
                  {process.title}
                </h3>
                <p className="text-gray-300">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container relative px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Besoin d'un devis personnalisé ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contactez-nous pour discuter de votre projet et recevoir une estimation gratuite
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 backdrop-blur-sm bg-transparent"
              >
                Demander un devis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border border-white/30"
            >
              +225 27 22 XX XX XX
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
