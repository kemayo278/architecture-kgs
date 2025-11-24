import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building2, ArrowRight, CheckCircle, Clock, Award } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

const servicesData = {
  architecture: {
    title: "Architecture & Conception",
    subtitle: "Conception architecturale sur mesure",
    description:
      "Notre service d'architecture et conception vous accompagne de l'idée initiale jusqu'aux plans d'exécution. Nous créons des espaces uniques qui reflètent votre vision tout en respectant les contraintes techniques et réglementaires.",
    icon: Building2,
    color: "from-blue-500 to-cyan-500",
    price: "À partir de 2M FCFA",
    duration: "4-8 semaines",
    features: [
      "Étude de faisabilité complète",
      "Plans architecturaux détaillés",
      "Modélisation 3D photoréaliste",
      "Réalité virtuelle immersive",
      "Plans techniques d'exécution",
      "Dossier de permis de construire",
      "Métrés et devis estimatifs",
      "Suivi administratif",
    ],
    process: [
      {
        title: "Consultation initiale",
        description: "Analyse de vos besoins, visite du terrain, étude du programme",
        duration: "1 semaine",
      },
      {
        title: "Avant-projet",
        description: "Esquisse, plans de masse, premières orientations architecturales",
        duration: "2 semaines",
      },
      {
        title: "Projet définitif",
        description: "Plans détaillés, façades, coupes, modélisation 3D",
        duration: "3 semaines",
      },
      {
        title: "Dossier d'exécution",
        description: "Plans techniques, détails constructifs, cahier des charges",
        duration: "2 semaines",
      },
    ],
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
    ],
  },
  construction: {
    title: "Construction Premium",
    subtitle: "Construction haut de gamme clé en main",
    description:
      "Notre service de construction premium vous offre une réalisation clé en main de votre projet avec des matériaux nobles et des finitions d'exception. Nous gérons l'intégralité du processus de construction.",
    icon: Building2,
    color: "from-orange-500 to-red-500",
    price: "À partir de 50M FCFA",
    duration: "6-18 mois",
    features: [
      "Construction clé en main",
      "Matériaux haut de gamme",
      "Finitions d'exception",
      "Suivi de chantier 24/7",
      "Coordination des corps d'état",
      "Contrôle qualité permanent",
      "Garanties décennales",
      "Livraison dans les délais",
    ],
    process: [
      {
        title: "Préparation du chantier",
        description: "Obtention des autorisations, préparation du terrain, installation",
        duration: "2-4 semaines",
      },
      {
        title: "Gros œuvre",
        description: "Fondations, structure, maçonnerie, charpente, couverture",
        duration: "3-8 mois",
      },
      {
        title: "Second œuvre",
        description: "Électricité, plomberie, isolation, cloisons, menuiseries",
        duration: "2-6 mois",
      },
      {
        title: "Finitions",
        description: "Revêtements, peinture, aménagements, espaces verts",
        duration: "1-4 mois",
      },
    ],
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
    ],
  },
  renovation: {
    title: "Rénovation & Extension",
    subtitle: "Transformation et modernisation",
    description:
      "Notre service de rénovation et extension redonne vie à vos espaces existants. Nous modernisons, agrandissons et optimisons vos bâtiments avec des solutions innovantes et durables.",
    icon: Award,
    color: "from-purple-500 to-pink-500",
    price: "À partir de 10M FCFA",
    duration: "2-8 mois",
    features: [
      "Diagnostic technique complet",
      "Rénovation énergétique",
      "Extensions sur mesure",
      "Mise aux normes",
      "Optimisation des espaces",
      "Modernisation des équipements",
      "Amélioration de l'isolation",
      "Respect du style existant",
    ],
    process: [
      {
        title: "Diagnostic",
        description: "État des lieux, analyse structurelle, étude des possibilités",
        duration: "1 semaine",
      },
      {
        title: "Conception",
        description: "Plans de rénovation, choix des matériaux, autorisations",
        duration: "3 semaines",
      },
      {
        title: "Démolition/Préparation",
        description: "Démolitions nécessaires, préparation des surfaces",
        duration: "1-2 semaines",
      },
      {
        title: "Rénovation",
        description: "Travaux de rénovation, extensions, finitions",
        duration: "1-6 mois",
      },
    ],
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
    ],
  },
}

export default function ServiceDetailPage({ params }: { params: { service: string } }) {
  const serviceData = servicesData[params.service as keyof typeof servicesData]

  if (!serviceData) {
    notFound()
  }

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
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-6 bg-blue-600/20 text-blue-300 border-blue-600/30">Service Détaillé</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                {serviceData.title}
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">{serviceData.description}</p>
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-orange-400" />
                <span>Durée: {serviceData.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-4 w-4 text-orange-400" />
                <span>{serviceData.price}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Caractéristiques */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200">Inclus dans le service</Badge>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Ce qui est{" "}
                <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                  inclus
                </span>
              </h2>
              <div className="grid gap-4">
                {serviceData.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Badge className="mb-6 bg-orange-100 text-orange-800 border-orange-200">Notre Processus</Badge>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Notre{" "}
                <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                  processus
                </span>
              </h2>
              <div className="space-y-6">
                {serviceData.process.map((step, index) => (
                  <div key={index} className="flex space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-600 to-red-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">{index + 1}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 mb-1">{step.title}</h3>
                      <p className="text-gray-600 mb-2">{step.description}</p>
                      <span className="text-sm text-orange-600 font-medium">{step.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Exemples de réalisations</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {serviceData.gallery.map((image, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`Réalisation ${index + 1}`}
                  width={600}
                  height={400}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container relative px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Intéressé par ce service ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contactez-nous pour discuter de votre projet et recevoir un devis personnalisé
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
            <Link href="/portfolio">
              <Button
                size="lg"
                className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border border-white/30"
              >
                Voir nos réalisations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
