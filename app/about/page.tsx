import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Target, Eye, Heart, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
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
            <Badge className="mb-6 bg-blue-600/20 text-blue-300 border-blue-600/30">À propos de nous</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              15 ans d'
              <span className="bg-gradient-to-r from-blue-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                excellence
              </span>{" "}
              architecturale
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Depuis 2009, Kokitech Group Architecture façonne le paysage urbain ivoirien avec des créations
              architecturales d'exception qui allient innovation, durabilité et esthétique.
            </p>
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-20 bg-gradient-to-br from-white to-blue-50/30">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200">Notre Histoire</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Une vision{" "}
                <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                  partagée
                </span>
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Fondée en 2009 par une équipe d'architectes passionnés, Kokitech Group Architecture est née d'une
                  vision commune : créer des espaces de vie exceptionnels qui respectent l'environnement et répondent
                  aux besoins de nos clients.
                </p>
                <p>
                  Au fil des années, nous avons développé une expertise reconnue dans la conception architecturale, la
                  construction haut de gamme et la rénovation. Notre approche innovante nous a permis de réaliser plus
                  de 150 projets d'envergure en Côte d'Ivoire et en Afrique de l'Ouest.
                </p>
                <p>
                  Aujourd'hui, nous sommes fiers d'être l'un des cabinets d'architecture les plus respectés de la
                  région, avec une équipe de 25 experts dédiés à l'excellence.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-orange-600/20 rounded-3xl blur-2xl opacity-30"></div>
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Histoire de Kokitech Group"
                width={800}
                height={600}
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Valeurs */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-slate-900 to-blue-800 text-white relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container relative px-4">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-white/10 backdrop-blur-sm border border-white/20">Nos Valeurs</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Nos valeurs{" "}
              <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                fondamentales
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ce qui nous guide dans chaque projet et définit notre approche unique
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Notre Mission",
                description:
                  "Concevoir et réaliser des projets architecturaux d'exception qui transforment les espaces de vie et de travail en créant de la valeur durable pour nos clients.",
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: Eye,
                title: "Notre Vision",
                description:
                  "Être le cabinet d'architecture de référence en Afrique de l'Ouest, reconnu pour son innovation, sa qualité et son engagement envers le développement durable.",
                color: "from-orange-500 to-red-500",
              },
              {
                icon: Heart,
                title: "Nos Valeurs",
                description:
                  "Excellence, innovation, intégrité, respect de l'environnement et satisfaction client sont au cœur de tout ce que nous entreprenons.",
                color: "from-purple-500 to-blue-500",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="text-center bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2"
              >
                <CardHeader>
                  <div
                    className={`w-20 h-20 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl`}
                  >
                    <item.icon className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-white">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Notre Équipe */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200">Notre Équipe</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Notre équipe d'
              <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                experts
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des professionnels passionnés et expérimentés à votre service
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Kouassi Jean-Baptiste",
                role: "Directeur Général & Architecte",
                experience: "20 ans d'expérience",
                image: "/placeholder.svg?height=300&width=300",
                color: "from-blue-500 to-indigo-500",
              },
              {
                name: "Marie Adjoua",
                role: "Architecte Senior",
                experience: "15 ans d'expérience",
                image: "/placeholder.svg?height=300&width=300",
                color: "from-purple-500 to-blue-500",
              },
              {
                name: "Yao Michel",
                role: "Ingénieur Structure",
                experience: "12 ans d'expérience",
                image: "/placeholder.svg?height=300&width=300",
                color: "from-orange-500 to-red-500",
              },
              {
                name: "Fatou Sanogo",
                role: "Designer d'Intérieur",
                experience: "10 ans d'expérience",
                image: "/placeholder.svg?height=300&width=300",
                color: "from-emerald-500 to-blue-500",
              },
            ].map((member, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <div
                      className={`absolute -inset-2 bg-gradient-to-r ${member.color} rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity duration-300`}
                    ></div>
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="relative rounded-full object-cover"
                    />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1">{member.name}</h3>
                  <p className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent font-medium mb-2">
                    {member.role}
                  </p>
                  <p className="text-sm text-gray-500">{member.experience}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nos Certifications */}
      <section className="py-20 bg-white">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200">Certifications</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Certifications &{" "}
              <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                Reconnaissances
              </span>
            </h2>
            <p className="text-xl text-gray-600">Notre expertise reconnue par les institutions professionnelles</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Ordre des Architectes de Côte d'Ivoire", color: "from-blue-500 to-indigo-500" },
              { name: "Certification ISO 9001:2015", color: "from-purple-500 to-blue-500" },
              { name: "Prix d'Excellence Architecturale 2023", color: "from-orange-500 to-red-500" },
              { name: "Membre UEMOA Architecture", color: "from-emerald-500 to-blue-500" },
            ].map((cert, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all duration-300 group"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${cert.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Award className="h-8 w-8 text-white" />
                </div>
                <p className="font-semibold text-gray-900">{cert.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container relative px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Prêt à concrétiser votre projet ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Faites confiance à notre expertise pour transformer vos idées en réalité architecturale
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
