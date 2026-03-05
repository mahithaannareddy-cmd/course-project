import { Heart, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Learn': [
      { label: 'About Air Pollution', href: '#home' },
      { label: 'Causes', href: '#causes' },
      { label: 'Effects', href: '#effects' },
      { label: 'Statistics', href: '#statistics' },
    ],
    'Take Action': [
      { label: 'Prevention Tips', href: '#prevention' },
      { label: 'Get Involved', href: '#contact' },
      { label: 'Resources', href: '#' },
      { label: 'Donate', href: '#' },
    ],
    'Connect': [
      { label: 'Contact Us', href: '#contact' },
      { label: 'Newsletter', href: '#contact' },
      { label: 'Partners', href: '#' },
      { label: 'Blog', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-4">Breathe Easy</h3>
            <p className="text-muted-foreground mb-4">
              Empowering communities with knowledge and action to fight air pollution and create a cleaner, healthier future.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        {/* <div className="py-8 border-t border-border">
          <div className="max-w-md mx-auto text-center">
            <h4 className="font-semibold mb-2 flex items-center justify-center gap-2">
              <Mail size={20} />
              Stay Informed
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get updates on air quality and environmental initiatives
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border border-input bg-background"
              />
              <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div> */}

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p className="flex items-center gap-1">
              Made with <Heart size={16} className="text-destructive" /> for a cleaner planet
            </p>
            <p>© {currentYear} Breathe Easy Initiative. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
