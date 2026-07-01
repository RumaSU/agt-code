// import { createBrowserRouter } from "react-router";
import { lazy } from 'react';

const Home              = lazy(() => import("@/view/Home"));
const AboutPage         = lazy(() => import('@/view/About'));
const ContactPage       = lazy(() => import('@/view/Contact'));
const HelpPage          = lazy(() => import('@/view/Help'));
const PrivacyPolicyPage = lazy(() => import('@/view/PrivacyPolicy'));
const TermsPage         = lazy(() => import('@/view/TermCondition'));
const ScanHome          = lazy(() => import('@/view/scanner/Home'));
const ScanCameraPage    = lazy(() => import('@/view/scanner/Camera'));
const ScanSearchPage    = lazy(() => import('@/view/scanner/Search'));
const ScanResultPage    = lazy(() => import('@/view/scanner/Result'));
const ErrorPage         = lazy(() => import('@/view/error/Error'));
// import Home                 from "@/view/Home"
// import AboutPage            from '@/view/About';
// import ContactPage          from '@/view/Contact';
// import HelpPage             from '@/view/Help';
// import PrivacyPolicyPage    from '@/view/PrivacyPolicy';
// import TermsPage            from '@/view/TermCondition';
// // import Scan                 from '@/view/scanner/Scan'
// import ScanHome             from '@/view/scanner/Home';
// import ScanCameraPage       from '@/view/scanner/Camera';
// import ScanSearchPage       from '@/view/scanner/Search';
// import ScanResultPage       from '@/view/scanner/Result';
// import ErrorPage            from '@/view/error/Error'


export { 
  Home, AboutPage, ContactPage, HelpPage, PrivacyPolicyPage, TermsPage,
  ScanHome, ScanCameraPage, ScanSearchPage, ScanResultPage,
  ErrorPage 
}
