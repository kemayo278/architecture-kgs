import { Building2, Phone, Mail, MapPin, ArrowRight, Heart } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "./theme-toggle"

export function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="container px-4 py-12">
        {/* Section principale */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo et description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-white" />
                </div>
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">Kokitech Group</span>
                <div className="text-xs text-orange-600 dark:text-orange-400 font-medium">ARCHITECTURE</div>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4 max-w-md">
              Transformons ensemble vos rêves architecturaux en réalité avec plus de 8 ans d'expertise dans la
              construction haut de gamme au Cameroun.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">Services</h4>
            <ul className="space-y-2">
              {[
                { name: "Architecture", href: "/services/architecture" },
                { name: "Construction", href: "/services/construction" },
                { name: "Rénovation", href: "/services/renovation" },
                { name: "Design", href: "/services/design" },
              ].map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-600 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors duration-200 text-sm flex items-center group"
                  >
                    <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="text-gray-900 dark:text-white font-medium text-sm">+237 6XX XX XX XX</div>
                  <div className="text-gray-500 dark:text-gray-400 text-xs">24h/7j</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="text-gray-900 dark:text-white font-medium text-sm">contact@kokitechgroup.com</div>
                  <div className="text-gray-500 dark:text-gray-400 text-xs">Réponse sous 2h</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="text-gray-900 dark:text-white font-medium text-sm">Douala, Cameroun</div>
                  <div className="text-gray-500 dark:text-gray-400 text-xs">Région du Littoral</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 text-sm">
              <span>© 2025 Kokitech Group Sarl</span>
            </div>
            <div className="flex space-x-6 text-sm">
              <Link
                href="/legal"
                className="text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors duration-200"
              >
                Mentions légales
              </Link>
              <Link
                href="/privacy"
                className="text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors duration-200"
              >
                Confidentialité
              </Link>
              <Link
                href="/terms"
                className="text-gray-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors duration-200"
              >
                CGV
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
