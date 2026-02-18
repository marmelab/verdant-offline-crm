import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "./layout/RootLayout";
import { Home } from "./pages/Home";
import { Contacts } from "./pages/Contacts";
import { ContactDetail } from "./pages/ContactDetail";
import { ContactForm } from "./pages/ContactForm";
import { Companies } from "./pages/Companies";
import { CompanyDetail } from "./pages/CompanyDetail";
import { CompanyForm } from "./pages/CompanyForm";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "contacts",
        element: <Contacts />,
      },
      {
        path: "contacts/:id",
        element: <ContactDetail />,
      },
      {
        path: "contacts/new",
        element: <ContactForm />,
      },
      {
        path: "contacts/:id/edit",
        element: <ContactForm />,
      },
      {
        path: "companies",
        element: <Companies />,
      },
      {
        path: "companies/:id",
        element: <CompanyDetail />,
      },
      {
        path: "companies/new",
        element: <CompanyForm />,
      },
      {
        path: "companies/:id/edit",
        element: <CompanyForm />,
      },
    ],
  },
]);
