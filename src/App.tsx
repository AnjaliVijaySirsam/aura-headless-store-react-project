import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProductsProvider } from './context/ProductsContext';
import { BuilderProvider } from './context/BuilderContext';
import { CartProvider } from './context/CartContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { CatalogGridSkeleton, BuilderWorkspaceSkeleton } from './components/common/Skeletons';
import { CartDrawer } from './components/storefront/CartDrawer';

const StorefrontPage = lazy(() => import('./pages/StorefrontPage'));
const CollectionsPage = lazy(() => import('./pages/CollectionsPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const BuilderPage = lazy(() => import('./pages/BuilderPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProductsProvider>
          <BuilderProvider>
            <CartProvider>
              <ErrorBoundary moduleName="Aura Application">
                <Routes>
                  <Route path="/" element={<Navigate to="/store" replace />} />
                  <Route path="/store" element={<Suspense fallback={<CatalogGridSkeleton />}><StorefrontPage /></Suspense>} />
                  <Route path="/collections" element={<Suspense fallback={<CatalogGridSkeleton />}><CollectionsPage /></Suspense>} />
                  <Route path="/auth" element={<Suspense fallback={<CatalogGridSkeleton />}><AuthPage /></Suspense>} />
                  <Route path="/product/:productId" element={<Suspense fallback={<CatalogGridSkeleton />}><ProductDetailPage /></Suspense>} />
                  <Route path="/cart" element={<Suspense fallback={<CatalogGridSkeleton />}><CartPage /></Suspense>} />
                  <Route
                    path="/builder"
                    element={
                      <ProtectedRoute>
                        <Suspense fallback={<BuilderWorkspaceSkeleton />}><BuilderPage /></Suspense>
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/checkout"
                    element={
                      <ProtectedRoute>
                        <Suspense fallback={<CatalogGridSkeleton />}><CheckoutPage /></Suspense>
                      </ProtectedRoute>
                    }
                  />
                  <Route path="*" element={<Suspense fallback={<CatalogGridSkeleton />}><NotFoundPage /></Suspense>} />
                </Routes>
                <CartDrawer />
              </ErrorBoundary>
            </CartProvider>
          </BuilderProvider>
        </ProductsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
