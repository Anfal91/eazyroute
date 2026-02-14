import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { ModuleDetailPage } from "./pages/ModuleDetailPage";
import { PricingPage } from "./pages/PricingPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsAndConditionsPage } from "./pages/TermsAndConditionsPage";
import { CustomerEnrollmentPage } from "./pages/CustomerEnrollmentPage";
import { RootLayout } from "./components/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: LandingPage,
      },
      {
        path: "pricing",
        Component: PricingPage,
      },
      {
        path: "customer-enrollment",
        Component: CustomerEnrollmentPage,
      },
      {
        path: "privacy-policy",
        Component: PrivacyPolicyPage,
      },
      {
        path: "terms-and-conditions",
        Component: TermsAndConditionsPage,
      },
      {
        path: "module/:moduleId",
        Component: ModuleDetailPage,
      },
    ],
  },
]);