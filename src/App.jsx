import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { Layout } from '@/components/layout/Layout';
import { Home } from '@/pages/Home';

const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })));
const GlobalSolutions = lazy(() =>
  import('@/pages/GlobalSolutions').then((m) => ({ default: m.GlobalSolutions }))
);
const TherapeuticSegments = lazy(() =>
  import('@/pages/TherapeuticSegments').then((m) => ({ default: m.TherapeuticSegments }))
);
const TherapeuticSegmentDetail = lazy(() =>
  import('@/pages/TherapeuticSegmentDetail').then((m) => ({ default: m.TherapeuticSegmentDetail }))
);
const Products = lazy(() => import('@/pages/Products').then((m) => ({ default: m.Products })));
const Manufacturing = lazy(() =>
  import('@/pages/Manufacturing').then((m) => ({ default: m.Manufacturing }))
);
const Regulatory = lazy(() =>
  import('@/pages/Regulatory').then((m) => ({ default: m.Regulatory }))
);
const Insights = lazy(() => import('@/pages/Insights').then((m) => ({ default: m.Insights })));
const Contact = lazy(() => import('@/pages/Contact').then((m) => ({ default: m.Contact })));

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-white">
      <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--color-text-muted)]">
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-border-strong)] border-t-[var(--color-primary)]"
        />
        Loading page…
      </div>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={180}>
        <BrowserRouter>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/global-solutions" element={<GlobalSolutions />} />
                <Route path="/therapeutic-segments" element={<TherapeuticSegments />} />
                <Route path="/therapeutic-segments/:slug" element={<TherapeuticSegmentDetail />} />
                <Route path="/products" element={<Products />} />
                <Route path="/manufacturing" element={<Manufacturing />} />
                <Route path="/regulatory" element={<Regulatory />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Home />} />
              </Route>
            </Routes>
          </Suspense>
          <Toaster />
        </BrowserRouter>
      </TooltipProvider>
    </MotionConfig>
  );
}

export default App;
