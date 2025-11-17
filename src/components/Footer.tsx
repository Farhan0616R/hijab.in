import { Instagram } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer id="contact" className="bg-charcoal text-cream py-12 px-4 scroll-mt-20">
      <div className="container mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-2 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold font-serif mb-4">
              Bushra Hijab's & co
            </h3>
            <p className="text-cream/80 text-sm leading-relaxed">
              Celebrating grace, elegance, and the beauty of modest fashion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="hover:text-cream transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('collection')}
                  className="hover:text-cream transition-colors text-left"
                >
                  Collection
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-cream transition-colors text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/20 pt-8 text-center text-sm text-cream/70">
          <p>
            &copy; {currentYear} Bushra Hijab's & co. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
