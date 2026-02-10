import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { ModuleDetailPage } from "./pages/ModuleDetailPage";
import { PricingPage } from "./pages/PricingPage";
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
        path: "module/:moduleId",
        Component: ModuleDetailPage,
      },
    ],
  },
]);