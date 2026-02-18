import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { VerdantProvider } from "@/model/client.tsx";

export function App() {
  return (
    <VerdantProvider>
      <RouterProvider router={router} />
    </VerdantProvider>
  );
}
