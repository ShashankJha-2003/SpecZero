import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, Package, Search, X } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { IconButton } from '@/components/common/IconButton';
import { Logo } from './Logo';
import { NavLinks } from './NavLinks';
import { SearchBar } from './SearchBar';
import { CartButton } from './CartButton';
import { WishlistNavButton } from './WishlistNavButton';
import { AccountButton } from './AccountButton';
import { MobileMenu } from './MobileMenu';
import { cn } from '@/utils/cn';

export function Navbar({
  cartCount = 0,
  wishlistCount = 0,
  isAuthenticated = false,
  customer = null,
  userName = '',
  onLogout,
  onSearch,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  const headerRef = useRef(null);
  const searchPanelRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const navHiddenRef = useRef(false);
  const { pathname, search } = useLocation();

  // Close overlays and reveal navbar automatically on navigation or search query update
  useEffect(() => {
    setSearchOpen(false);
    setMobileMenuOpen(false);
    navHiddenRef.current = false;
    setNavHidden(false);
    lastScrollYRef.current = typeof window !== 'undefined' ? Math.max(0, window.scrollY) : 0;
  }, [pathname, search]);

  // Dynamic headroom scroll behaviour: slide up on scroll down, slide down smoothly on scroll up
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    lastScrollYRef.current = Math.max(0, window.scrollY);
    let rafId = null;

    const updateNavVisibility = () => {
      rafId = null;
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 80) {
        if (navHiddenRef.current) {
          navHiddenRef.current = false;
          setNavHidden(false);
        }
        lastScrollYRef.current = currentY;
        return;
      }

      if (delta > 8 && currentY > 96) {
        if (!navHiddenRef.current) {
          navHiddenRef.current = true;
          setNavHidden(true);
        }
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        if (navHiddenRef.current) {
          navHiddenRef.current = false;
          setNavHidden(false);
        }
        lastScrollYRef.current = currentY;
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateNavVisibility);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Open desktop search on '/' shortcut when user is not typing in a field
  useEffect(() => {
    const handleGlobalShortcut = (event) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || event.target?.isContentEditable) return;
      if (window.innerWidth < 1024) return;
      event.preventDefault();
      setSearchOpen(true);
    };
    window.addEventListener('keydown', handleGlobalShortcut);
    return () => window.removeEventListener('keydown', handleGlobalShortcut);
  }, []);

  // Auto-focus desktop search input and dismiss on Escape or outside click
  useEffect(() => {
    if (!searchOpen) return undefined;

    const inputEl = searchPanelRef.current?.querySelector('input');
    inputEl?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [searchOpen]);

  const handleDesktopSearch = (query) => {
    setSearchOpen(false);
    if (onSearch) onSearch(query);
  };

  const isOrdersActive =
    pathname === ROUTES.ORDERS || pathname.startsWith(`${ROUTES.ORDERS}/`);
  const isNavHidden = navHidden && !searchOpen && !mobileMenuOpen;

  return (
    <>
      <header
        ref={headerRef}
        onFocusCapture={() => {
          if (navHiddenRef.current) {
            navHiddenRef.current = false;
            setNavHidden(false);
          }
        }}
        className={cn(
          'sticky top-0 z-40 border-b border-[#303744] bg-[#08090b]/92 shadow-[0_14px_38px_-14px_rgba(0,0,0,0.92)] backdrop-blur-xl transition-transform duration-300 ease-[var(--ease-apple)] will-change-transform',
          isNavHidden ? '-translate-y-full pointer-events-none' : 'translate-y-0'
        )}
      >
      {/* Subtle Hybrid Titanium-Blue Bottom Edge Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#3984ff]/45 to-transparent"
      />

      <div className="container-ironspec flex h-[64px] items-center justify-between gap-2 max-[374px]:gap-1 max-[374px]:px-2.5 sm:h-[68px] lg:h-[72px] lg:gap-3 xl:h-[74px] xl:gap-4">
        {/* Left: SpecZero Video Logo with 4.6-Second Futuristic Holographic Animation */}
        <div className="flex shrink-0 items-center">
          <Logo size="md" theme="dark" animate />
        </div>

        {/* Centre: Primary Inter Navigation Links with Unbreakable Liquid Bubble */}
        <div className="hidden shrink-0 items-center lg:flex">
          <NavLinks />
        </div>

        {/* Right: Balanced Search Bar, Orders, Wishlist, Cart & Sign In */}
        <div className="hidden shrink-0 items-center justify-end gap-1.5 lg:flex xl:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-expanded={searchOpen}
            aria-controls="desktop-search-bar"
            aria-label={searchOpen ? 'Close Search hardware' : 'Search hardware'}
            className={cn(
              'group inline-flex h-9 w-28 items-center justify-between gap-2 rounded-full border px-3 font-sans text-[13px] font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8] xl:h-9.5 xl:w-48 xl:px-3.5 xl:text-[13.5px] 2xl:h-10 2xl:w-56 2xl:text-[14px]',
              searchOpen
                ? 'border-[#3984ff]/85 bg-[#151923] text-[#f5f6fa] ring-2 ring-[#3984ff]/20 shadow-[0_0_20px_-6px_rgba(57,132,255,0.45)]'
                : 'border-[#303744]/90 bg-[#131720]/95 text-[#929baa] hover:-translate-y-0.5 hover:border-[#3984ff]/70 hover:bg-[#171e2c] hover:text-[#e8ecf4] hover:shadow-[0_8px_20px_-10px_rgba(57,132,255,0.35)]'
            )}
          >
            <span className="flex min-w-0 items-center gap-2">
              {searchOpen ? (
                <X className="h-3.5 w-3.5 shrink-0 text-[#20c5e8]" aria-hidden="true" />
              ) : (
                <Search
                  className="h-3.5 w-3.5 shrink-0 text-[#929baa] transition-all duration-200 group-hover:scale-110 group-hover:text-[#3984ff]"
                  aria-hidden="true"
                />
              )}
              <span className="truncate xl:hidden">Search...</span>
              <span className="hidden truncate xl:inline">Search hardware</span>
            </span>
            <kbd
              aria-hidden="true"
              className="hidden shrink-0 rounded-md border border-[#303744] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-[#8994a5] xl:inline-flex"
            >
              /
            </kbd>
          </button>

          <NavLink
            to={ROUTES.ORDERS}
            aria-label="My Orders"
            title="My Orders"
            data-active={isOrdersActive ? 'true' : 'false'}
            className={cn(
              'nav-kinetic-link group relative inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-full border font-sans text-[13.5px] font-semibold tracking-[0.01em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8] xl:h-9.5 xl:w-9.5 2xl:h-10 2xl:w-auto 2xl:px-3.5 2xl:text-[14px]',
              isOrdersActive
                ? 'border-[#3984ff]/80 bg-[#2457d6]/22 text-white shadow-[0_0_18px_-6px_rgba(57,132,255,0.45)]'
                : 'border-[#303744]/90 bg-[#131720]/95 text-[#c5cbd5] hover:-translate-y-0.5 hover:border-[#3984ff]/70 hover:bg-[#192338] hover:text-white hover:shadow-[0_6px_18px_-8px_rgba(57,132,255,0.38)]'
            )}
          >
            <Package
              className={cn(
                'h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110',
                isOrdersActive
                  ? 'text-[#20c5e8]'
                  : 'text-[#b8c0cc] group-hover:text-[#3984ff]'
              )}
              aria-hidden="true"
            />
            <span className="hidden 2xl:inline">
              <span className="nav-kinetic-slot">
                <span className="nav-kinetic-primary">Orders</span>
                <span aria-hidden="true" className="nav-kinetic-clone">
                  Orders
                </span>
              </span>
            </span>
          </NavLink>

          <WishlistNavButton count={wishlistCount} />
          <CartButton count={cartCount} />
          <AccountButton
            isAuthenticated={isAuthenticated}
            customer={customer}
            userName={userName}
            wishlistCount={wishlistCount}
            onLogout={onLogout}
          />
        </div>

        {/* Mobile / Tablet Compact Controls (< lg) */}
        <div className="flex shrink-0 items-center gap-1.5 max-[374px]:gap-1 sm:gap-2 lg:hidden">
          <IconButton
            variant="default"
            size="sm"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Search hardware"
            className="h-9.5 w-9.5 max-[374px]:h-8 max-[374px]:w-8 sm:h-10 sm:w-10"
          >
            <Search className="h-4 w-4 text-[#b8c0cc] sm:h-4.5 sm:w-4.5" aria-hidden="true" />
          </IconButton>
          <WishlistNavButton
            count={wishlistCount}
            className="h-9.5 gap-1 px-2 max-[374px]:h-8 max-[374px]:gap-1 max-[374px]:px-1.5 sm:h-10 sm:gap-1.5 sm:px-2.5"
          />
          <CartButton
            count={cartCount}
            className="h-9.5 gap-1 px-2 max-[374px]:h-8 max-[374px]:gap-1 max-[374px]:px-1.5 sm:h-10 sm:gap-1.5 sm:px-2.5"
          />
          <IconButton
            variant="default"
            size="sm"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="h-9.5 w-9.5 max-[374px]:h-8 max-[374px]:w-8 sm:h-10 sm:w-10"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </IconButton>
        </div>
      </div>

      {/* Sleek Expanding Desktop Search Panel */}
      {searchOpen ? (
        <div
          id="desktop-search-bar"
          ref={searchPanelRef}
          className="hidden border-t border-[#303744] bg-[#0c0f15]/96 backdrop-blur-xl lg:block"
        >
          <div className="container-ironspec flex items-center justify-between gap-4 py-4.5">
            <div className="mx-auto flex w-full max-w-4xl items-center gap-3">
              <SearchBar
                onSearch={onSearch ? handleDesktopSearch : undefined}
                placeholder="Search ThinkPad, RTX GPU, Dell UltraSharp, DDR4 RAM, NVMe SSD..."
                size="lg"
                className="flex-1"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="inline-flex h-13 items-center gap-1.5 rounded-full border border-[#303744] bg-[#151923] px-4 font-mono text-xs font-semibold text-[#c5cbd5] transition-colors hover:border-[#3984ff]/75 hover:bg-[#192338] hover:text-white cursor-pointer"
              >
                <span>ESC</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}

      </header>

      {/* Slide-Over Mobile Navigation Drawer (rendered outside transformed header so fixed overlay spans viewport) */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        isAuthenticated={isAuthenticated}
        customer={customer}
        onLogout={onLogout}
      />
    </>
  );
}
