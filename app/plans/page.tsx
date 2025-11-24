import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Clock,
  CheckCircle,
  ArrowRight,
  Zap,
  Eye,
  Layers,
  Ruler,
  Palette,
  Settings,
  FileText,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function PlansPage() {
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
            <Badge className="mb-6 bg-blue-600/20 text-blue-300 border-blue-600/30">Conception & Plans</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              De l'idée à la{" "}
              <span className="bg-gradient-to-r from-blue-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                réalisation
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Notre équipe d'architectes expérimentés transforme vos rêves en plans détaillés, en utilisant les
              dernières technologies de conception 3D et de réalité virtuelle.
            </p>
          </div>
        </div>
      </section>

      {/* Processus de conception */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="container px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-blue-100 border border-blue-200 rounded-full px-6 py-3 mb-6">
              <Zap className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-800">Processus de Conception</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Notre{" "}
              <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                méthodologie
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un processus structuré en 6 étapes pour garantir la réussite de votre projet architectural
            </p>
          </div>

          <div className="space-y-12">
            {[
              {
                step: "01",
                icon: Eye,
                title: "Étude de faisabilité",
                description: "Analyse complète du terrain, contraintes réglementaires et budget",
                duration: "1-2 semaines",
                details: [
                  "Visite et analyse du terrain",
                  "Étude géotechnique si nécessaire",
                  "Vérification des contraintes urbanistiques",
                  "Analyse du budget et des objectifs",
                  "Rapport de faisabilité détaillé",
                ],
                color: "from-blue-500 to-cyan-500",
              },
              {
                step: "02",
                icon: Layers,
                title: "Esquisse et avant-projet",
                description: "Premières propositions architecturales et validation des orientations",
                duration: "2-3 semaines",
                details: [
                  "Esquisses à main levée",
                  "Plans de masse préliminaires",
                  "Étude des volumes et orientations",
                  "Présentation des premières idées",
                  "Ajustements selon vos retours",
                ],
                color: "from-purple-500 to-blue-500",
              },
              {
                step: "03",
                icon: Building2,
                title: "Conception architecturale",
                description: "Plans détaillés, élévations et coupes avec modélisation 3D",
                duration: "3-4 semaines",
                details: [
                  "Plans architecturaux détaillés",
                  "Élévations et façades",
                  "Coupes et perspectives",
                  "Modélisation 3D photoréaliste",
                  "Choix des matériaux et couleurs",
                ],
                color: "from-orange-500 to-red-500",
              },
              {
                step: "04",
                icon: Ruler,
                title: "Plans techniques",
                description: "Études techniques détaillées et coordination des corps d'état",
                duration: "2-3 semaines",
                details: [
                  "Plans de structure",
                  "Plans électriques et plomberie",
                  "Plans de climatisation",
                  "Détails constructifs",
                  "Coordination technique",
                ],
                color: "from-emerald-500 to-blue-500",
              },
              {
                step: "05",
                icon: FileText,
                title: "Dossier administratif",
                description: "Constitution du dossier de permis de construire et autorisations",
                duration: "1-2 semaines",
                details: [
                  "Dossier de permis de construire",
                  "Plans réglementaires",
                  "Notice descriptive",
                  "Dépôt en mairie",
                  "Suivi administratif",
                ],
                color: "from-indigo-500 to-purple-500",
              },
              {
                step: "06",
                icon: CheckCircle,
                title: "Validation et livraison",
                description: "Finalisation des documents et préparation du chantier",
                duration: "1 semaine",
                details: [
                  "Plans d'exécution finalisés",
                  "Cahier des charges détaillé",
                  "Métrés et quantitatifs",
                  "Dossier de consultation",
                  "Accompagnement chantier",
                ],
                color: "from-green-500 to-emerald-500",
              },
            ].map((phase, index) => (
              <div key={index} className="relative">
                {/* Ligne de connexion */}
                {index < 5 && (
                  <div className="absolute left-8 top-20 w-0.5 h-24 bg-gradient-to-b from-gray-300 to-transparent hidden lg:block"></div>
                )}

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <Card className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                      <CardHeader>
                        <div className="flex items-center space-x-4 mb-4">
                          <div
                            className={`w-16 h-16 bg-gradient-to-r ${phase.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                          >
                            <phase.icon className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-gray-500 mb-1">ÉTAPE {phase.step}</div>
                            <CardTitle className="text-2xl text-gray-900">{phase.title}</CardTitle>
                          </div>
                        </div>
                        <p className="text-gray-600 text-lg">{phase.description}</p>
                        <div className="flex items-center space-x-2 mt-4">
                          <Clock className="h-4 w-4 text-orange-600" />
                          <span className="text-orange-600 font-semibold">{phase.duration}</span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {phase.details.map((detail, idx) => (
                            <li key={idx} className="flex items-center space-x-3">
                              <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                              <span className="text-gray-700">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>

                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="relative group">
                      <div
                        className={`absolute -inset-4 bg-gradient-to-r ${phase.color} rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500`}
                      ></div>
                      <Image
                        src={`/placeholder.svg?height=400&width=600&text=Étape ${phase.step}`}
                        alt={`Étape ${phase.step} - ${phase.title}`}
                        width={600}
                        height={400}
                        className="relative rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies utilisées */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-slate-900 to-blue-800 text-white relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container relative px-4">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-white/10 backdrop-blur-sm border border-white/20">Technologies</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Outils{" "}
              <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                innovants
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Nous utilisons les dernières technologies pour vous offrir une expérience de conception immersive
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building2,
                title: "AutoCAD & Revit",
                description: "Plans techniques précis et modélisation BIM",
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: Eye,
                title: "Réalité Virtuelle",
                description: "Immersion totale dans votre futur projet",
                color: "from-purple-500 to-blue-500",
              },
              {
                icon: Palette,
                title: "Rendu 3D",
                description: "Visualisations photoréalistes haute définition",
                color: "from-orange-500 to-red-500",
              },
              {
                icon: Settings,
                title: "Simulation",
                description: "Études thermiques et énergétiques avancées",
                color: "from-emerald-500 to-blue-500",
              },
            ].map((tech, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 text-center group"
              >
                <CardContent className="p-8">
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${tech.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <tech.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{tech.title}</h3>
                  <p className="text-gray-300">{tech.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Types de plans */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200">Types de Plans</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nos{" "}
              <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                spécialités
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nous concevons tous types de projets architecturaux avec la même exigence de qualité
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Villas & Maisons",
                description: "Résidences individuelles sur mesure",
                features: ["Plans personnalisés", "Optimisation des espaces", "Intégration paysagère"],
                image: "/placeholder.svg?height=300&width=400&text=Villa",
                price: "À partir de 2M FCFA",
              },
              {
                title: "Immeubles Résidentiels",
                description: "Complexes d'appartements et résidences",
                features: ["Optimisation rentabilité", "Espaces communs", "Normes de sécurité"],
                image: "/placeholder.svg?height=300&width=400&text=Immeuble",
                price: "À partir de 5M FCFA",
              },
              {
                title: "Bâtiments Commerciaux",
                description: "Bureaux, commerces et centres d'affaires",
                features: ["Flexibilité d'usage", "Accessibilité PMR", "Efficacité énergétique"],
                image: "/placeholder.svg?height=300&width=400&text=Commercial",
                price: "À partir de 8M FCFA",
              },
              {
                title: "Établissements Publics",
                description: "Écoles, hôpitaux et équipements publics",
                features: ["Normes spécifiques", "Accessibilité totale", "Durabilité renforcée"],
                image: "/placeholder.svg?height=300&width=400&text=Public",
                price: "Sur devis",
              },
              {
                title: "Bâtiments Industriels",
                description: "Usines, entrepôts et ateliers",
                features: ["Optimisation logistique", "Sécurité industrielle", "Évolutivité"],
                image: "/placeholder.svg?height=300&width=400&text=Industriel",
                price: "Sur devis",
              },
              {
                title: "Rénovations",
                description: "Transformation et modernisation",
                features: ["Diagnostic complet", "Mise aux normes", "Optimisation énergétique"],
                image: "/placeholder.svg?height=300&width=400&text=Rénovation",
                price: "À partir de 1M FCFA",
              },
            ].map((type, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={type.image || "/placeholder.svg"}
                    alt={type.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-white font-bold text-lg">{type.title}</div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4">{type.description}</p>
                  <ul className="space-y-2 mb-4">
                    {type.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-3 w-3 text-emerald-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                      {type.price}
                    </span>
                    <Button variant="ghost" size="sm" className="hover:bg-orange-50">
                      Devis
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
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
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Prêt à concevoir votre projet ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Commençons ensemble la conception de votre projet architectural sur mesure
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 backdrop-blur-sm bg-transparent"
              >
                Demander une étude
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
