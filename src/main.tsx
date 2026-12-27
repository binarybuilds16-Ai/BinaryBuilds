import { Component, lazy, Suspense, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header, Footer, PageEffects } from "./components/Shell";
import Home from "./pages/Home";
import { nav, more } from "./data/site";
import "./style.css";
import "./experience.css";
import "./sequence.css";
const Pages = lazy(() => import("./pages/Pages"));
class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <main className="wrap intro">
        <h1>Unable to display this page</h1>
        <a href="/">Return home</a>
      </main>
    ) : (
      this.props.children
    );
  }
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Boundary>
      <BrowserRouter>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          <Suspense
            fallback={
              <p className="wrap section" role="status">
                Loading…
              </p>
            }
          >
            <PageEffects />
            <Routes>
              <Route path="/" element={<Home />} />
              {[...nav.slice(1), ...more].map(([path]) => (
                <Route
                  key={path}
                  path={path}
                  element={<Pages page={path.slice(1)} />}
                />
              ))}
              <Route path="/products/:slug" element={<Pages page="detail" />} />
              <Route path="*" element={<Pages page="404" />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </BrowserRouter>
    </Boundary>
  </StrictMode>,
);
