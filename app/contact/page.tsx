import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, Calendar, ArrowRight } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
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
            <Badge className="mb-6 bg-blue-600/20 text-blue-300 border-blue-600/30">Contact</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Concrétisons votre{" "}
              <span className="bg-gradient-to-r from-blue-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                projet
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Prêt à transformer vos idées en réalité ? Notre équipe d'experts vous accompagne de la conception à la
              livraison de votre projet architectural au Cameroun.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30 dark:from-gray-800 dark:to-gray-900 transition-colors duration-300">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Informations de contact */}
            <div className="space-y-8">
              <div>
                <Badge className="mb-6 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-700">
                  Nos Coordonnées
                </Badge>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  Parlons de votre{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                    vision
                  </span>
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                  Notre équipe est à votre disposition pour étudier votre projet et vous proposer des solutions
                  architecturales innovantes et personnalisées au Cameroun.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: MapPin,
                    title: "Notre adresse",
                    content: "Boulevard de la Liberté, Akwa\nDouala, Cameroun\nRégion du Littoral",
                    color: "from-blue-500 to-cyan-500",
                    action: "Voir sur la carte",
                  },
                  {
                    icon: Phone,
                    title: "Téléphone",
                    content: "+237 6XX XX XX XX\n+237 2XX XX XX XX\nDisponible 24h/7j",
                    color: "from-emerald-500 to-blue-500",
                    action: "Appeler maintenant",
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    content: "contact@kokitech-group.cm\ninfo@kokitech-group.cm\ndevis@kokitech-group.cm",
                    color: "from-orange-500 to-red-500",
                    action: "Envoyer un email",
                  },
                ].map((contact, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div
                          className={`flex-shrink-0 w-14 h-14 bg-gradient-to-r ${contact.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                        >
                          <contact.icon className="h-7 w-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">{contact.title}</h3>
                          <p className="text-gray-600 dark:text-gray-300 whitespace-pre-line mb-3">{contact.content}</p>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-blue-600 dark:text-blue-400 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950 p-0"
                          >
                            {contact.action}
                            <ArrowRight className="ml-1 h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Horaires */}
              <Card className="bg-gradient-to-r from-blue-600/10 to-orange-600/10 backdrop-blur-sm border border-blue-500/20 dark:border-blue-400/20">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl text-gray-900 dark:text-white">Horaires d'ouverture</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">Lundi - Vendredi</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold">7h30 - 17h30</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">Samedi</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold">8h00 - 14h00</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">Dimanche</span>
                      <span className="text-gray-500 dark:text-gray-400">Fermé</span>
                    </div>
                    <div className="pt-2 border-t border-gray-200 dark:border-gray-600">
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        <strong>Urgences :</strong> Disponible 24h/24 pour les urgences chantier
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Formulaire de contact moderne */}
            <div>
              <Card className="shadow-2xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                    Demande de devis gratuit
                  </CardTitle>
                  <p className="text-gray-600 dark:text-gray-300">
                    Remplissez ce formulaire et recevez votre devis personnalisé sous 24h
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Nom *</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="Votre nom"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Prénom *</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="Votre prénom"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email *</label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="votre@email.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Téléphone *</label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="+237 6XX XX XX XX"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Type de projet *</label>
                    <select className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                      <option value="">Sélectionnez un type</option>
                      <option value="construction">Construction neuve</option>
                      <option value="renovation">Rénovation</option>
                      <option value="extension">Extension</option>
                      <option value="architecture">Architecture uniquement</option>
                      <option value="design">Design d'intérieur</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Budget estimé</label>
                    <select className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                      <option value="">Sélectionnez une fourchette</option>
                      <option value="10-25">10M - 25M FCFA</option>
                      <option value="25-50">25M - 50M FCFA</option>
                      <option value="50-100">50M - 100M FCFA</option>
                      <option value="100-200">100M - 200M FCFA</option>
                      <option value="200+">Plus de 200M FCFA</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Localisation du projet
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Ville, arrondissement, quartier..."
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Délai souhaité</label>
                    <select className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                      <option value="">Sélectionnez un délai</option>
                      <option value="urgent">Urgent (moins de 3 mois)</option>
                      <option value="court">Court terme (3-6 mois)</option>
                      <option value="moyen">Moyen terme (6-12 mois)</option>
                      <option value="long">Long terme (plus de 12 mois)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Décrivez votre projet *
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Parlez-nous de votre vision, vos besoins, contraintes, inspirations..."
                    ></textarea>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="newsletter"
                      className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="newsletter" className="text-sm text-gray-600 dark:text-gray-300">
                      J'accepte de recevoir des informations sur les nouveautés et offres spéciales de Kokitech Group
                    </label>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-blue-600 to-orange-600 hover:from-blue-700 hover:to-orange-700 text-white py-4 text-lg font-semibold shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105">
                    <Send className="mr-2 h-5 w-5" />
                    Envoyer ma demande
                  </Button>

                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                    En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe. Vos données sont
                    protégées et ne seront jamais partagées. Réponse garantie sous 24h.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Section Rendez-vous */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-slate-900 to-blue-800 text-white relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container relative px-4">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-white/10 backdrop-blur-sm border border-white/20">Rendez-vous</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Prenez{" "}
              <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                rendez-vous
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Rencontrons-nous pour discuter de votre projet dans nos bureaux à Douala ou sur votre terrain
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: MessageSquare,
                title: "Consultation gratuite",
                description: "Première rencontre pour comprendre vos besoins",
                duration: "1h",
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: MapPin,
                title: "Visite de terrain",
                description: "Analyse technique et étude de faisabilité sur site",
                duration: "2h",
                color: "from-purple-500 to-blue-500",
              },
              {
                icon: Calendar,
                title: "Présentation projet",
                description: "Présentation des plans et devis détaillé",
                duration: "1h30",
                color: "from-orange-500 to-red-500",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 text-center group"
              >
                <CardContent className="p-8">
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-300 mb-4">{service.description}</p>
                  <div className="text-orange-400 font-semibold mb-4">Durée : {service.duration}</div>
                  <Button
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white hover:text-gray-900 bg-transparent"
                  >
                    Réserver
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-700">
              FAQ
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Questions{" "}
              <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                fréquentes
              </span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: "Quel est le délai moyen pour obtenir un devis ?",
                answer:
                  "Nous nous engageons à vous fournir un devis détaillé sous 48h pour les projets standards et sous 1 semaine pour les projets complexes nécessitant une étude approfondie.",
              },
              {
                question: "Proposez-vous un service de financement ?",
                answer:
                  "Nous travaillons avec plusieurs partenaires bancaires camerounais pour vous accompagner dans le financement de votre projet. Nous pouvons vous orienter vers les meilleures solutions.",
              },
              {
                question: "Intervenez-vous en dehors de Douala ?",
                answer:
                  "Oui, nous intervenons dans tout le Cameroun et même dans les pays de la sous-région pour des projets d'envergure. Des frais de déplacement peuvent s'appliquer selon la distance.",
              },
              {
                question: "Quelles garanties offrez-vous ?",
                answer:
                  "Nous offrons une garantie décennale sur tous nos travaux de construction, une garantie de parfait achèvement d'un an, et un service après-vente réactif conforme à la réglementation camerounaise.",
              },
            ].map((faq, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
              >
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-3">{faq.question}</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{faq.answer}</p>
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
