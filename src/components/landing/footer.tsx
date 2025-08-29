import Link from 'next/link';
import { LanguageSwitcher } from '../language-switcher';
import { ThemeToggle } from '../theme-toggle';

const HairBrushIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15.5 5.5a3 3 0 0 0-3-3" />
    <path d="M20 9l-8.5 8.5a.5.5 0 0 1-.7-.7L15 13" />
    <path d="M12 15l2-2" />
    <path d="M19 16l-2-2" />
    <path d="M18 11l2-2" />
    <path d="M21 8l-2-2" />
    <path d="M7 15l-1.5 1.5a.5.5 0 0 0 .7.7L8 15" />
    <path d="M5 17l-1.5 1.5a.5.5 0 0 0 .7.7L6 17" />
    <path d="M3 19l-1.5 1.5a.5.5 0 0 0 .7.7L4 19" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
);

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8v5a5 5 0 0 1-5 5H8.5A3.5 3.5 0 0 1 5 14.5V5a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4v0"></path></svg>
);


export function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <HairBrushIcon className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Styflex</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Styflex – Alle Rechte vorbehalten.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <h3 className="font-semibold">Rechtliches</h3>
            <Link href="#" className="text-muted-foreground hover:text-primary">
              Nutzungsbedingungen
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary">
              Datenschutzrichtlinie
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary">
              Impressum
            </Link>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <h3 className="font-semibold">Verbinden</h3>
            <div className="flex items-center gap-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                 <TikTokIcon className="h-5 w-5" />
              </a>
            </div>
             <p className="text-muted-foreground">kontakt@styflex.com</p>
            <div className="flex items-center gap-2 mt-2">
                <LanguageSwitcher />
                <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
