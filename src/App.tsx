import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { ErrorBoundary } from './components/ErrorBoundary'
import { ErrorState } from './components/ui/States'
import { ToastProvider } from './components/ui/Toast'
import AppShell from './layout/AppShell'
import AuthLayout from './layout/AuthLayout'

const Overview = lazy(() => import('./pages/Overview'))
const Orders = lazy(() => import('./pages/Orders'))
const Products = lazy(() => import('./pages/Products'))
const Customers = lazy(() => import('./pages/Customers'))
const CustomerProfile = lazy(() => import('./pages/CustomerProfile'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Settings = lazy(() => import('./pages/Settings'))
const Pages = lazy(() => import('./pages/Pages'))
const Foundation = lazy(() => import('./pages/Foundation'))
const Components = lazy(() => import('./pages/Components'))
const NotFound = lazy(() => import('./pages/NotFound'))

const SignIn = lazy(() => import('./pages/auth/SignIn'))
const SignUp = lazy(() => import('./pages/auth/SignUp'))
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'))
const VerifyCode = lazy(() => import('./pages/auth/VerifyCode'))
const Error404 = lazy(() => import('./pages/status/Error404'))
const Error500 = lazy(() => import('./pages/status/Error500'))
const Maintenance = lazy(() => import('./pages/status/Maintenance'))

/** The last safety net. If the whole app crashes, people still see a message and can reload. */
function AppCrashed() {
  return (
    <div className="grid min-h-screen place-items-center p-6">
      <ErrorState
        title="The app could not start"
        description="Reloading the page usually fixes it."
        onRetry={() => window.location.reload()}
        retryLabel="Reload page"
      />
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary fallback={() => <AppCrashed />}>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppShell />}>
              <Route index element={<Overview />} />
              <Route path="orders" element={<Orders />} />
              <Route path="products" element={<Products />} />
              <Route path="customers" element={<Customers />} />
              <Route path="customers/:id" element={<CustomerProfile />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
              <Route path="pages" element={<Pages />} />
              <Route path="foundation" element={<Foundation />} />
              <Route path="components" element={<Components />} />
              <Route path="*" element={<NotFound />} />
            </Route>
            <Route element={<AuthLayout />}>
              <Route path="sign-in" element={<SignIn />} />
              <Route path="sign-up" element={<SignUp />} />
              <Route path="forgot-password" element={<ForgotPassword />} />
              <Route path="verify" element={<VerifyCode />} />
              <Route path="404" element={<Error404 />} />
              <Route path="500" element={<Error500 />} />
              <Route path="maintenance" element={<Maintenance />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </ErrorBoundary>
  )
}
