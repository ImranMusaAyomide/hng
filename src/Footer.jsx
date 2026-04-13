import './Footer.css'

const footerSections = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Template', 'Integrations', 'API'],
  },
  {
    title: 'Resources',
    links: ['Blog', 'Help Center', 'Community', 'Status'],
  },
  {
    title: 'Company',
    links: ['About', 'Career', 'Press', 'Contact'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Security', 'GPS'],
  },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-accent" />
      <div className="footer-content">
        <div className="footer-brand">
          <h3 className="footer-logo">INK AI</h3>
          <p className="footer-tagline">AI-powered writing that sound like you.</p>
        </div>

        {footerSections.map((section) => (
          <div key={section.title} className="footer-column">
            <h4 className="footer-title">{section.title}</h4>
            <ul className="footer-links">
              {section.links.map((link) => (
                <li key={link}>
                  <a href="#" className="footer-link">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  )
}

export default Footer
