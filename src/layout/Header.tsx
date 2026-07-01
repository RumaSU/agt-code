
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { ArrowRight, X, AlignJustify } from "lucide-react";
import appLogo from "/favicon.ico";

const BrandLogo = () => (
  <Link to='/' className='inline-flex items-center gap-3 group'>
    {/* <div className="size-10 p-1.5 bg-[#E8D09E]/20 rounded-xl border border-[#C5A059]/30 group-hover:bg-[#E8D09E]/40 transition-colors duration-300">
      <img src={appLogo} alt="AuthenticGuards Logo" className='size-full object-contain' />
    </div> */}
    <div className="size-10 transition-colors duration-300">
      <img src={appLogo} alt="AuthenticGuards Logo" className='size-full object-contain' />
    </div>
    <div className="flex flex-col">
      <h2 className='text-lg font-bold text-[#1A1A1A] leading-tight tracking-tight group-hover:text-[#8C6F3D] transition-colors duration-300'>
        AuthenticGuards
      </h2>
      <p className='text-xs font-medium text-[#8C6F3D] leading-tight'>
        Verification System
      </p>
    </div>
  </Link>
);

// interface NavLinks {
//   label: string,
//   href: string
// }

export default function MainHeader() {
  const [isNavShow, setNavShow] = useState<boolean>(false);
  const location = useLocation();
  
  function toggleMobileNav(show: boolean) {
    setNavShow(show);
    if (show) {
      document.body.style.overflow = 'hidden';
    } else {
      // document.body.removeAttribute('style');
      document.body.style.overflow = '';
    }
  }
  
  // const navHeader: NavLinks[] = [
  //   {label: "About", href: ""},
  //   {label: "Contact", href: ""},
  //   {label: "Help", href: ""},
  //   {label: "About", href: ""},
  // ]
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) {
        toggleMobileNav(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return (
    <header className='px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md border-b border-[#E8D09E]/30 z-50 transition-all duration-300'>
      <BrandLogo />
      
      <div className="navigation-controller relative">
        {/* Mobile Navigation Toggle */}
        <div className="block sm:hidden">
          <button
            onClick={() => toggleMobileNav(true)}
            className='p-2 text-[#1A1A1A] hover:bg-[#E8D09E]/20 rounded-lg transition-colors cursor-pointer'
            aria-label='Open Menu'
          >
            <AlignJustify className="w-6 h-6" />
          </button>
          
          {/* Mobile Drawer */}
          <div className={`fixed inset-0 z-50 bg-white flex flex-col transition-all duration-300 ease-in-out h-screen w-screen sm:hidden ${isNavShow ? "opacity-100 visible" : "opacity-0 invisible"}`}>
            <div className="flex items-center justify-between p-6 border-b border-[#E8D09E]/30">
              <BrandLogo />
              <button
                onClick={() => toggleMobileNav(false)}
                className='p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer'
                aria-label='Close Menu'
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <nav className="flex-1 py-8 px-6 flex flex-col space-y-2 overflow-auto">
              <Link 
                to="/about" 
                onClick={() => toggleMobileNav(false)}
                className="py-3 px-4 text-base font-semibold text-gray-700 rounded-xl hover:bg-[#E8D09E]/10 hover:text-[#8C6F3D] transition-colors duration-200"
              >
                About
              </Link>
              <Link 
                to="/term-condition" 
                onClick={() => toggleMobileNav(false)}
                className="py-3 px-4 text-base font-semibold text-gray-700 rounded-xl hover:bg-[#E8D09E]/10 hover:text-[#8C6F3D] transition-colors duration-200"
              >
                Terms & Conditions
              </Link>
                
              {! location.pathname.includes('/scan')  && (
                <div className="pt-6 mt-auto">
                  <Link 
                    to="/scan" 
                    onClick={() => toggleMobileNav(false)}
                    className="flex items-center justify-center gap-2 bg-[#1A1A1A] text-white text-base font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-[#1A1A1A]/10 hover:bg-[#8C6F3D] hover:shadow-[#8C6F3D]/20 transition-all duration-300"
                  >
                    Mulai Verifikasi
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              )}
            </nav>

            <div className="text-center text-xs text-gray-400 font-medium tracking-wide space-y-1 border-t border-[#E8D09E]/20 p-6 bg-[#FAF8F5]">
              <p>All Rights Reserved</p>
              <p>© {new Date().getFullYear()} PT. Autentikasi Garda Teknologi</p>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden sm:block">
          <nav className="flex items-center gap-2">
            <Link 
              to='/about' 
              className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-[#8C6F3D] transition-colors duration-200 rounded-lg hover:bg-[#E8D09E]/10"
            >
              About
            </Link>
            <Link 
              to='/term-condition' 
              className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-[#8C6F3D] transition-colors duration-200 rounded-lg hover:bg-[#E8D09E]/10"
            >
              Terms & Conditions
            </Link>
            
            {! location.pathname.includes('/scan') && (
              <Link 
                to='/scan' 
                className="ml-2 inline-flex items-center gap-2 bg-[#1A1A1A] text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm hover:bg-[#8C6F3D] hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Mulai Verifikasi</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
