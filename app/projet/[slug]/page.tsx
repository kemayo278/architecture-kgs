import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Users, ArrowRight, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

const projectsData = {
  "villa-contemporaine-prestige": {
    title: "Villa Contemporaine Prestige",
    location: "Cocody, Abidjan",
    year: "2024",
    category: "Résidentiel Premium",
    client: "Famille Kouassi",
    surface: "350m²",
    budget: "120M FCFA",
    duration: "14 mois",
    description:
      "Cette villa contemporaine de prestige incarne l'excellence architecturale moderne. Conçue pour une famille exigeante, elle allie design sophistiqué, technologies avancées et confort optimal. Chaque détail a été pensé pour créer un cadre de vie exceptionnel.",
    features: [
      "Architecture contemporaine épurée",
      "Piscine infinity avec vue panoramique",
      "Système domotique intégré",
      "Jardin zen avec fontaine",
      "Garage souterrain pour 3 véhicules",
      "Suite parentale avec dressing",
      "Cuisine équipée haut de gamme",
      "Terrasse avec pergola bioclimatique",
    ],
    challenges: [
      "Terrain en pente nécessitant une étude géotechnique approfondie",
      "Intégration harmonieuse dans l'environnement naturel",
      "Optimisation de l'orientation pour un éclairage naturel optimal",
      "Gestion des eaux pluviales avec système de récupération",
    ],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  "centre-affaires-moderne": {
    title: "Centre d'Affaires Moderne",
    location: "Plateau, Abidjan",
    year: "2023",
    category: "Commercial",
    client: "Groupe Entreprises CI",
    surface: "2000m²",
    budget: "350M FCFA",
    duration: "18 mois",
    description:
      "Ce centre d'affaires moderne redéfinit les standards du bureau contemporain. Avec sa façade intelligente et ses espaces de travail flexibles, il offre un environnement professionnel d'exception au cœur du quartier des affaires d'Abidjan.",
    features: [
      "Façade double peau avec ventilation naturelle",
      "Espaces de coworking modulables",
      "Système de climatisation intelligent",
      "Parking souterrain de 50 places",
      "Terrasse végétalisée",
      "Salles de conférence équipées",
      "Fibre optique très haut débit",
      "Système de sécurité biométrique",
    ],
    challenges: [
      "Contraintes urbaines du centre-ville",
      "Optimisation énergétique avec certification HQE",
      "Coordination avec les réseaux urbains existants",
      "Respect des normes sismiques renforcées",
    ],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  "residence-les-palmiers": {
    title: "Résidence Les Palmiers",
    location: "Riviera, Abidjan",
    year: "2023",
    category: "Résidentiel",
    client: "Promoteur Immobilier SACI",
    surface: "3500m²",
    budget: "450M FCFA",
    duration: "24 mois",
    description:
      "La Résidence Les Palmiers est un complexe résidentiel haut de gamme de 24 appartements. Ce projet allie vie communautaire et intimité, avec des espaces partagés de qualité et des logements conçus pour le confort moderne.",
    features: [
      "24 appartements T2 à T4",
      "Piscine commune avec pool house",
      "Salle de sport équipée",
      "Service de conciergerie 24h/24",
      "Espaces verts paysagers",
      "Aire de jeux pour enfants",
      "Parking sécurisé",
      "Système de vidéosurveillance",
    ],
    challenges: [
      "Optimisation de l'intimité entre logements",
      "Gestion des espaces communs et privés",
      "Intégration paysagère avec la végétation existante",
      "Système de gestion des eaux usées écologique",
    ],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projectsData[params.slug as keyof typeof projectsData]

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <Link href="/portfolio" className="inline-flex items-center text-orange-400 hover:text-orange-300 mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour au portfolio
            </Link>
            <Badge className="mb-6 bg-orange-600/20 text-orange-300 border-orange-600/30">{project.category}</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">{project.title}</h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">{project.description}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-orange-400" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-orange-400" />
                <span>{project.year}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-orange-400" />
                <span>{project.surface}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-orange-400">💰</span>
                <span>{project.budget}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image principale */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="relative h-96 lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            <Image src={project.gallery[0] || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Détails du projet */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Informations principales */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Caractéristiques du projet</h2>
              <div className="grid gap-4 mb-12">
                {project.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm">
                    <div className="w-2 h-2 bg-gradient-to-r from-orange-600 to-red-600 rounded-full"></div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Défis techniques relevés</h3>
              <div className="space-y-4">
                {project.challenges.map((challenge, index) => (
                  <div key={index} className="p-4 bg-white rounded-lg shadow-sm border-l-4 border-orange-600">
                    <p className="text-gray-700">{challenge}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar avec infos */}
            <div>
              <Card className="sticky top-8">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-6">Informations projet</h3>
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm text-gray-500">Client</span>
                      <p className="font-medium text-gray-900">{project.client}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Surface</span>
                      <p className="font-medium text-gray-900">{project.surface}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Budget</span>
                      <p className="font-medium text-gray-900">{project.budget}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Durée</span>
                      <p className="font-medium text-gray-900">{project.duration}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Année</span>
                      <p className="font-medium text-gray-900">{project.year}</p>
                    </div>
                  </div>
                  <div className="mt-8">
                    <Link href="/contact">
                      <Button className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
                        Projet similaire ?
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Galerie du projet</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {project.gallery.slice(1).map((image, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${project.title} - Image ${index + 2}`}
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

      {/* Navigation vers autres projets */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Autres projets</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(projectsData)
              .filter(([slug]) => slug !== params.slug)
              .slice(0, 2)
              .map(([slug, otherProject]) => (
                <Card key={slug} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative h-48">
                    <Image
                      src={otherProject.gallery[0] || "/placeholder.svg"}
                      alt={otherProject.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <Badge className="mb-3 bg-orange-100 text-orange-800">{otherProject.category}</Badge>
                    <h3 className="font-bold text-xl text-gray-900 mb-2">{otherProject.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {otherProject.location} - {otherProject.year}
                    </p>
                    <Link href={`/projet/${slug}`}>
                      <Button variant="ghost" className="w-full hover:bg-orange-50">
                        Découvrir ce projet
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
