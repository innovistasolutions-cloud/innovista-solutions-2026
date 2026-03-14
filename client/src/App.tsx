import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CarWashPerformance from "./pages/CarWashPerformance";
import Industries from "./pages/Industries";
import Approach from "./pages/Approach";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Portal from "./pages/Portal";
import NovaChat from "./components/NovaChat";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/car-wash-performance" component={CarWashPerformance} />
      <Route path="/industries" component={Industries} />
      <Route path="/approach" component={Approach} />
      <Route path="/services" component={Services} />
      <Route path="/contact" component={Contact} />
      <Route path="/faq" component={FAQ} />
      <Route path="/portal" component={Portal} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
          {/* Nova AI floating chat — available on all pages */}
          <NovaChat />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
