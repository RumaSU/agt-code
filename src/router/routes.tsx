// import MainLayout from '@/layout/LayoutMain';
// import Skeleton_Home from '@/components/skeleton/home';
import MainLayout from '@/layout/LayoutMain';
import ScanLayout from '@/layout/LayoutScanner';
import { 
  Home, AboutPage, ContactPage, HelpPage, PrivacyPolicyPage, TermsPage,
  ScanHome, ScanCameraPage, ScanSearchPage, ScanResultPage,
  ErrorPage 
} from '@/router/app';
import AccountRegisterPage from '@/view/account/Register'
import ClaimLandingPage from '@/view/claim/Home';
import { useEffect } from 'react';
import { createBrowserRouter, useNavigate, useParams } from "react-router";

function RedirectScan() {
  const navigate = useNavigate();
  const { code: pathCode } = useParams<{code: string}>();
  
  useEffect(() => {
    navigate(`/scan/result/${pathCode}`)
  })
  
  return (
    <></>
  )
}

export const router = createBrowserRouter([ 
  
  {
    path: '/',
    element: <MainLayout />,
    
    children: [
      {
        path: '/*',
        errorElement: <ErrorPage />
      },
      {
        index: true,
        element: <Home />
      },
      {
        path: '/about',
        element: <AboutPage />
      },
      {
        path: '/term-condition',
        element: <TermsPage />
      },
      {
        path: '/contact',
        element: <ContactPage />
      },
      {
        path: '/privacy-policy',
        element: <PrivacyPolicyPage />
      },
      {
        path: '/help',
        element: <HelpPage />
      },
      {
        path: '/scan',
        element: <ScanLayout />,
        children: [
          {
            path: '',
            index: true,
            element: <ScanHome />
          },
          {
            path: 'camera',
            element: <ScanCameraPage />
          },
          {
            path: 'search',
            element: <ScanSearchPage />
          },
          {
            path: 'result/:code',
            element: <ScanResultPage />
          }
        ]
      },
      {
        path: '/claim',
        element: <ClaimLandingPage />
      },
      // {
      //   path: '/claim',
      //   element: <ClaimLayout />,
      //   children: [
      //     {
      //       index: true,
      //       path: '',
      //       element: <ClaimLandingPage />
      //     },
      //     {
      //       path: 'login',
      //       element: <ClaimLoginPage />
      //     },
      //     // ....
      //   ]
      // },
      {
        path: '/account',
        children: [
          {
            path: 'register',
            element: <AccountRegisterPage />,
          }
        ]
      }
    ]
  },
  
  {
    path: '/:code',
    
    element: <RedirectScan />
  },
  
  
  // {
  //   path: '/scan',
  //   element: <ScannerLayout />,
  //   children: [
  //     {
  //       index: true,
  //       element: <Scan />
  //     }
  //   ]
  // }
  
  // {
  //   path: '/scan',
  //   element: <ScannerLayout />,
  //   children: [
  //     {
  //       index: true,
  //       element: <Scan />
  //     },
  //     {
  //       path: ':code',
  //       element: <Result />
  //     }
  //   ]
  // },
  
  // {
  //   path: "temp",
  //   children: [
  //     {
  //       path: "home", 
  //       element: <Temp_VerificationPage />
  //     },
  //   ]
  // }
  
  
  // {
  //   element: <Layout />
  // }
  
  // {
  //   index: true,
  //   path: "/",
  //   element: <Home />
  // },
  
  // {
  //   path: "/scan",
  //   element: <Scan />
  // },
  
  // {
  //   path: "/temp/qrscanner",
  //   element: <Temp_QRScannerScreen />
  // }
  
]);


// createBrowserRouter([
//   {
//     path: "/",
//     Component: Root,
//     children: [
//       { index: true, Component: Home },
//       { path: "about", Component: About },
//       {
//         path: "auth",
//         Component: AuthLayout,
//         children: [
//           { path: "login", Component: Login },
//           { path: "register", Component: Register },
//         ],
//       },
//       {
//         path: "concerts",
//         children: [
//           { index: true, Component: ConcertsHome },
//           { path: ":city", Component: ConcertsCity },
//           { path: "trending", Component: ConcertsTrending },
//         ],
//       },
//     ],
//   },
// ]);
