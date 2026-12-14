import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { CloseIcon, MenuIcon } from './icons';
import { MobileMenu } from './MobileMenu';
import { UseCasesMenu } from './UseCasesMenu';
import { calculatorLink, primaryLinks, trailingLinks } from './navLinks';
import { authLinkClass, calculatorClass, navLinkClass } from './navStyles';
import { cn } from '../../lib/cn';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = () => desktop.matches && setMenuOpen(false);
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 h-header border-b transition-colors duration-200',
          scrolled || menuOpen
            ? 'border-line bg-canvas/90 backdrop-blur-md'
            : 'border-transparent bg-canvas',
        )}
      >
        <div className="mx-auto flex h-full max-w-content items-center gap-4 px-6 xl:gap-6">
          <Logo />

          <nav
            aria-label="Main"
            className="hidden flex-1 items-center gap-1 whitespace-nowrap lg:flex"
          >
            {primaryLinks.map((link) =>
              link.href.includes('#') ? (
                <Link key={link.href} to={link.href} className={navLinkClass}>
                  {link.label}
                </Link>
              ) : (
                <NavLink key={link.href} to={link.href} className={navLinkClass} end>
                  {link.label}
                </NavLink>
              ),
            )}
            <UseCasesMenu />
            {trailingLinks.map((link) => (
              <Link key={link.href} to={link.href} className={navLinkClass}>
                {link.label}
              </Link>
            ))}
            <Link to={calculatorLink.href} className={calculatorClass}>
              <span className="hidden xl:inline">Free </span>Royalty Calculator
            </Link>
          </nav>

          <div className="ml-auto hidden items-center lg:flex">
            <ButtonLink href="/#book-a-demo">Book a demo</ButtonLink>
            <span aria-hidden="true" className="mx-2 h-5 w-px bg-line xl:mx-4" />
            <a href="/#sign-in" className={authLinkClass}>
              Sign in
            </a>
            <a href="/#sign-up" className={authLinkClass}>
              Sign up
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 ml-auto grid size-10 place-items-center rounded-sm text-fg-primary lg:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </header>
      {/* kept outside the header, its backdrop filter would trap the fixed panel */}
      <MobileMenu id={menuId} open={menuOpen} onClose={closeMenu} toggleRef={toggleRef} />
    </>
  );
}
