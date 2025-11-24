import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, ArrowRight, Filter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function PortfolioPage() {
  const projects = [
    {
      title: "Villa Contemporaine Prestige",
      location: "Cocody, Abidjan",
      year: "2024",
      category: "Résidentiel Premium",
      image: "/placeholder.svg?height=400&width=600",
      features: ["350m²", "Piscine infinity", "Domotique", "Jardin zen"],
      slug: "villa-contemporaine-prestige",
    },
    {
      title: "Centre d'Affaires Moderne",
      location: "Plateau, Abidjan",
      year: "2023",
      category: "Commercial",
      image: "/placeholder.svg?height=400&width=600",
      features: ["2000m²", "Façade intelligente", "Espaces verts", "Parking souterrain"],
      slug: "centre-affaires-moderne",
    },
    {
      title: "Résidence Les Palmiers",
      location: "Riviera, Abidjan",
      year: "2023",
      category: "Résidentiel",
      image: "/placeholder.svg?height=400&width=600",
      features: ["24 appartements", "Piscine commune", "Salle de sport", "Conciergerie"],
      slug: "residence-les-palmiers",
    },
    {
      title: "Hôtel Boutique Lagune",
      location: "Grand-Bassam",
      year: "2022",
      category: "Hôtellerie",
      image: "/placeholder.svg?height=400&width=600",
      features: ["30 suites", "Spa", "Restaurant", "Vue lagune"],
      slug: "hotel-boutique-lagune",
    },
    {
      title: "Complexe Scolaire International",
      location: "Marcory, Abidjan",
      year: "2022",
      category: "Éducation",
      image: "/placeholder.svg?height=400&width=600",
      features: ["1500 élèves", "Laboratoires", "Terrain de sport", "Bibliothèque"],
      slug: "complexe-scolaire-international",
    },
    {
      title: "Villa Familiale Moderne",
      location: "Bingerville",
      year: "2021",
      category: "Résidentiel",
      image: "/placeholder.svg?height=400&width=600",
      features: ["280m²", "4 chambres", "Garage double", "Terrasse"],
      slug: "villa-familiale-moderne",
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
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-blue-600/20 text-blue-300 border-blue-600/30">Portfolio</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Nos{" "}
              <span className="bg-gradient-to-r from-blue-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                réalisations
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Découvrez nos projets d'exception qui témoignent de notre savoir-faire et de notre créativité dans
              l'architecture contemporaine et la construction haut de gamme.
            </p>
          </div>
        </div>
      </section>

      {/* Filtres */}
      <section className="py-12 bg-gradient-to-br from-blue-50/30 to-gray-50">
        <div className="container px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="outline"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600"
            >
              <Filter className="h-4 w-4 mr-2" />
              Tous les projets
            </Button>
            <Button variant="outline">Résidentiel</Button>
            <Button variant="outline">Commercial</Button>
            <Button variant="outline">Hôtellerie</Button>
            <Button variant="outline">Éducation</Button>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <Badge className="absolute top-4 left-4 bg-gradient-to-r from-orange-600 to-red-600 text-white border-0">
                    {project.category}
                  </Badge>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="grid grid-cols-2 gap-2">
                      {project.features.slice(0, 2).map((feature, idx) => (
                        <div key={idx} className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
                          <span className="text-white text-xs font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-xl text-gray-900 group-hover:text-orange-600 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <span className="text-orange-600 text-sm font-medium">{project.year}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 flex items-center">
                    <MapPin className="h-4 w-4 mr-1 text-orange-600" />
                    {project.location}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.features.slice(2).map((feature, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Link href={`/projet/${project.slug}`}>
                    <Button
                      variant="ghost"
                      className="w-full hover:bg-gradient-to-r hover:from-orange-600 hover:to-red-600 hover:text-white transition-all duration-300"
                    >
                      Découvrir le projet
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container relative px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Votre projet sera le prochain ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Faites confiance à notre expertise pour créer un projet unique qui vous ressemble
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-orange-600 bg-transparent"
            >
              Commencer mon projet
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
