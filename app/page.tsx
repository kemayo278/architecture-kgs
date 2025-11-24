"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Users, Award, ArrowRight, Star, ChevronDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 overflow-x-hidden transition-colors duration-300">
      <Header />

      {/* Hero Section Élégante */}
      <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background minimaliste */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=&quot;100&quot; height=&quot;100&quot; viewBox=&quot;0 0 100 100&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;%23e2e8f0&quot; fillOpacity=&quot;0.4&quot;%3E%3Cpath d=&quot;M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z&quot; fillRule=&quot;evenodd&quot;/%3E%3C/g%3E%3C/svg%3E')] opacity-30 dark:opacity-10"></div>
        </div>

        {/* Éléments géométriques subtils */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-32 h-32 border border-blue-200/30 dark:border-blue-700/30 rounded-full"></div>
          <div className="absolute bottom-32 left-16 w-24 h-24 border border-orange-200/40 dark:border-orange-700/40 rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-blue-400/60 dark:bg-blue-500/60 rounded-full"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-orange-400/60 dark:bg-orange-500/60 rounded-full"></div>
        </div>

        <div className="container relative px-4 pt-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Contenu textuel raffiné */}
              <div className="space-y-8">
                {/* Badge élégant */}
                <div className="inline-flex items-center space-x-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-blue-100 dark:border-gray-700 rounded-full px-6 py-3 shadow-sm">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Architecture & Construction d'Excellence
                  </span>
                </div>

                {/* Titre principal sophistiqué */}
                <div className="space-y-6">
                  <h1 className="text-5xl lg:text-7xl font-light leading-tight text-gray-900 dark:text-white">
                    Créons
                    <br />
                    <span className="font-bold bg-gradient-to-r from-blue-600 via-blue-700 to-orange-600 bg-clip-text text-transparent">
                      l'architecture
                    </span>
                    <br />
                    <span className="font-light text-gray-600 dark:text-gray-400">de demain</span>
                  </h1>
                  <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl font-light">
                    Depuis 7 ans, nous transformons vos visions en réalités architecturales exceptionnelles au
                    Cameroun, alliant innovation, durabilité et esthétique contemporaine.
                  </p>
                </div>

                {/* Boutons élégants */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/services">
                    <Button
                      size="lg"
                      className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 border-0"
                    >
                      <span className="mr-2">Découvrir nos services</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </Link>
                  <Link href="/portfolio">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950 transition-all duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
                    >
                      <span className="mr-2">Nos réalisations</span>
                      <Building2 className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>

                {/* Statistiques élégantes */}
                <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200/50 dark:border-gray-700/50">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">150+</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Projets réalisés</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">15+</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Années d'expertise</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">98%</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Clients satisfaits</div>
                  </div>
                </div>
              </div>

              {/* Section visuelle sophistiquée */}
              <div className="relative">
                <div className="relative group">
                  {/* Cadre architectural */}
                  <div className="absolute -inset-8 border border-gray-200/50 dark:border-gray-700/50 rounded-3xl"></div>
                  <div className="absolute -inset-4 border border-blue-100/50 dark:border-blue-800/50 rounded-2xl"></div>

                  {/* Image principale avec overlay subtil */}
                  <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-2xl">
                    <Image
                      src="/placeholder.svg?height=600&width=800&text=Architecture Moderne"
                      alt="Architecture moderne Kokitech"
                      width={800}
                      height={600}
                      className="rounded-xl shadow-lg group-hover:scale-[1.02] transition-transform duration-700"
                    />

                    {/* Carte d'information flottante */}
                    <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 max-w-xs">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-orange-500 rounded-xl flex items-center justify-center">
                          <Award className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white text-sm">Villa Prestige 2024</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Douala, Cameroun</p>
                          <div className="flex items-center space-x-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Badge certification */}
                    <div className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-xs font-semibold shadow-lg">
                      Certifié ISO 9001
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Indicateur de scroll minimaliste */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2 text-gray-400 dark:text-gray-500">
            <span className="text-xs font-medium tracking-wider uppercase">Découvrir</span>
            <div className="w-px h-8 bg-gradient-to-b from-gray-400 dark:from-gray-500 to-transparent"></div>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Services Section Aperçu */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 transition-colors duration-300">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 border-orange-200 dark:border-orange-700">
              Nos Services
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Une expertise{" "}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                complète
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              De la conception architecturale à la livraison, nous vous accompagnons à chaque étape au Cameroun
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: Building2,
                title: "Architecture & Conception",
                description: "Conception architecturale sur mesure avec modélisation 3D et réalité virtuelle",
                features: ["Plans architecturaux", "Modélisation 3D", "Réalité virtuelle", "Études techniques"],
                color: "from-blue-600 to-indigo-600",
              },
              {
                icon: Users,
                title: "Construction Premium",
                description: "Construction haut de gamme avec matériaux nobles et finitions d'exception",
                features: ["Maisons de luxe", "Bâtiments commerciaux", "Résidences privées", "Suivi 24/7"],
                color: "from-orange-500 to-red-500",
              },
              {
                icon: Award,
                title: "Rénovation & Design",
                description: "Transformation complète avec design contemporain et technologies modernes",
                features: ["Rénovation énergétique", "Design d'intérieur", "Domotique", "Espaces verts"],
                color: "from-purple-500 to-blue-500",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-gray-900 dark:text-white">{service.title}</CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-300">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/services">
                    <Button
                      variant="ghost"
                      className="w-full group-hover:bg-orange-50 dark:group-hover:bg-orange-950 text-gray-700 dark:text-gray-300"
                    >
                      En savoir plus
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
                Voir tous nos services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Aperçu */}
      <section
        id="realisations"
        className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 dark:from-gray-900 dark:via-gray-800 dark:to-black"
      >
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-orange-600/20 text-orange-300 border-orange-600/30">Nos Réalisations</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Découvrez nos{" "}
              <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                chefs-d'œuvre
              </span>
            </h2>
          </div>

          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-orange-600/10 to-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Villa Contemporaine Prestige",
                location: "Douala, Cameroun",
                year: "2024",
                slug: "villa-contemporaine-prestige",
              },
              {
                title: "Centre d'Affaires Moderne",
                location: "Yaoundé, Cameroun",
                year: "2023",
                slug: "centre-affaires-moderne",
              },
              {
                title: "Résidence Les Palmiers",
                location: "Bafoussam, Cameroun",
                year: "2023",
                slug: "residence-les-palmiers",
              },
            ].map((project, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 overflow-hidden hover:bg-white/20 transition-all duration-300"
              >
                <div className="relative h-48">
                  <Image
                    src="/placeholder.svg?height=300&width=400"
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg text-white mb-2">{project.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">
                    {project.location} - {project.year}
                  </p>
                  <Link href={`/projet/${project.slug}`}>
                    <Button variant="ghost" className="w-full text-white hover:bg-orange-600">
                      Découvrir le projet
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/portfolio">
              <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
                Voir tous nos projets
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
