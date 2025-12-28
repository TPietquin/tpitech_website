import { useState, useEffect } from "react";


export function Layout({ navigation, brand, business, social, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  const themeStyle = {
    "--color-accent": brand.primaryColor,
    "--color-accent-soft": brand.accentSoft,
    "--color-bg": brand.backgroundColor,
    "--color-text": brand.textColor,
    "--color-secondary": brand.secondaryColor,
  };

  const legalName = business?.legalName || brand.name;
  const website = business?.website;
  const logoAlt = brand.logo?.alt || brand.name;

  const socialLinks = [
    { label: "Facebook", href: social?.facebook },
    { label: "Instagram", href: social?.instagram },
    { label: "WhatsApp", href: social?.whatsapp },
    { label: "TikTok", href: social?.tiktok },
  ].filter((item) => item.href);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="app" style={themeStyle}>
      <header className="site-header">
        <div className="container header__inner">
          {/* Logo + baseline */}
          <a className="logo" href="#hero" onClick={closeMenu}>
            {brand.logo?.src && (
              <img
                className="logo__image"
                src={brand.logo.src}
                alt={logoAlt}
              />
            )}
            <div className="logo__text">
              <span className="logo__name">{brand.name}</span>
              <span className="logo__baseline">
                {brand.baseline || `${brand.job} - ${brand.city}`}
              </span>
            </div>
          </a>

          {/* Nav desktop */}
          <nav className="site-nav" aria-label="Navigation principale">
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={closeMenu}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Toggle mobile */}
          <button
            className="nav-toggle"
            type="button"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
          >
            <span className="nav-toggle__line" />
            <span className="nav-toggle__line" />
            <span className="nav-toggle__line" />
          </button>
        </div>

        {/* Menu mobile overlay */}
        <nav
          id="site-navigation"
          className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
          aria-label="Navigation principale mobile"
        >
          <button
            className="mobile-menu__close"
            type="button"
            onClick={closeMenu}
            aria-label="Fermer le menu"
          >
            ×
          </button>
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container footer__inner">
          <div>
            <p className="footer__brand">{legalName}</p>
            <p className="footer__baseline">
              {brand.job} - {brand.city}
            </p>
            {website && (
              <p className="footer__baseline">
                <a href={website} target="_blank" rel="noreferrer">
                  {website}
                </a>
              </p>
            )}
          </div>

          <div className="footer__links">
            {navigation.slice(0, 3).map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </div>

          {socialLinks.length > 0 && (
            <div className="footer__links" aria-label="Réseaux sociaux">
              {socialLinks.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              ))}
            </div>
          )}

          <p className="footer__note">
            © {currentYear} {brand.name}. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}
