import { Outlet, useNavigate } from 'react-router-dom';
import { Send } from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
  const navigate = useNavigate();
  return (
    <li>
      <button onClick={() => navigate(href)} className="hover:text-primary-foreground cursor-pointer" >
        {children}
      </button>
    </li>
  );
}

export default function RootLayout() {
  const navigate = useNavigate();
  return (
    <div className="h-full w-full min-h-screen flex flex-col">
      <AppHeader />
      <main className="flex-1 pt-14 sm:pt-16">
        <Outlet />
      </main>

      {/* Footer - Responsive */}
      <footer className="bg-deep-navy text-foreground py-8 sm:py-12 mt-12 sm:mt-16 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="col-span-2 sm:col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Send className="text-primary-foreground" size={18} />
                </div>
                <span className="font-bold text-xl">PayUpp</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Secure cross-border transfers through verified local agents.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground ">
                <FooterLink href="/">Send money</FooterLink>
                <li>
                  <FooterLink href="/how-it-works">
                    How it works
                  </FooterLink>
                </li>
                <FooterLink href="/pricing">
                  Pricing
                </FooterLink>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">For Agents</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <FooterLink href="/become-agent">
                  Become an agent
                </FooterLink>
                <FooterLink href="/agent-resources">
                  Agent resources
                </FooterLink>
                <FooterLink href="/agent-faq">
                  Agent FAQ
                </FooterLink>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <FooterLink href="/help">
                  Help center
                </FooterLink>
                <FooterLink href="/contact-us">
                  Contact us
                </FooterLink>
                <FooterLink href="/terms-and-privacy">
                  Terms & Privacy
                </FooterLink>
              </ul>
            </div>
          </div>
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 text-xs sm:text-sm text-muted-foreground text-center">
            © 2026 Payupp. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
