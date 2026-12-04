import AppRoutes from "./routes/AppRoutes";
import { Toaster } from "@/components/ui/sonner";

const App = () => {
  return (
    <>
      <AppRoutes />
      <Toaster richColors={true} position="top-right" />
    </>
  );
};

export default App;
