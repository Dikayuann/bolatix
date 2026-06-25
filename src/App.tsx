import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import ScrollToTop from './components/ScrollToTop'
import SplashPage from './pages/SplashPage'
import OnboardingPage from './pages/OnboardingPage'
import LandingPage from './pages/LandingPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import OTPPage from './pages/OTPPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import VerificationLoadingPage from './pages/VerificationLoadingPage'
import VerificationSuccessPage from './pages/VerificationSuccessPage'
import FacebookLoginPage from './pages/FacebookLoginPage'
import GoogleLoginPage from './pages/GoogleLoginPage'
import NotificationsPage from './pages/NotificationsPage'
import MyTicketsPage from './pages/MyTicketsPage'
import StatisticsPage from './pages/StatisticsPage'
import ProfilePage from './pages/ProfilePage'
import MatchDetailPage from './pages/MatchDetailPage'
import PaymentSelectionPage from './pages/PaymentSelectionPage'
import PaymentQrisPage from './pages/PaymentQrisPage'
import PaymentReviewPage from './pages/PaymentReviewPage'
import PaymentVirtualAccountPage from './pages/PaymentVirtualAccountPage'
import PaymentSuccessPage from './pages/PaymentSuccessPage'
import TransactionDetailPage from './pages/TransactionDetailPage'
import TribunSelectionPage from './pages/TribunSelectionPage'
import SeatSelectionPage from './pages/SeatSelectionPage'
import CartPage from './pages/CartPage'
import EditProfilePage from './pages/EditProfilePage'
import EditProfileFormPage from './pages/EditProfileFormPage'
import ThemePage from './pages/ThemePage'
import LanguagePage from './pages/LanguagePage'
import TicketDetailPage from './pages/TicketDetailPage'
import HelpPage from './pages/HelpPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SpeedInsights />
      <div className="min-h-screen bg-gray-50 flex justify-center">
        <div className="w-full max-w-[430px] min-h-screen bg-white relative overflow-x-hidden shadow-2xl">
          <Routes>
            <Route path="/" element={<SplashPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/login/facebook" element={<FacebookLoginPage />} />
            <Route path="/login/google" element={<GoogleLoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/otp" element={<OTPPage />} />
            <Route path="/verification-loading" element={<VerificationLoadingPage />} />
            <Route path="/verification-success" element={<VerificationSuccessPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/my-tickets" element={<MyTicketsPage />} />
            <Route path="/statistics" element={<StatisticsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/match-detail" element={<MatchDetailPage />} />
            <Route path="/payment-selection" element={<PaymentSelectionPage />} />
            <Route path="/payment-qris" element={<PaymentQrisPage />} />
            <Route path="/payment-review" element={<PaymentReviewPage />} />
            <Route path="/payment-va" element={<PaymentVirtualAccountPage />} />
            <Route path="/payment-success" element={<PaymentSuccessPage />} />
            <Route path="/transaction-detail" element={<TransactionDetailPage />} />
            <Route path="/tribun-selection" element={<TribunSelectionPage />} />
            <Route path="/select-seat" element={<SeatSelectionPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/edit-profile" element={<EditProfilePage />} />
            <Route path="/edit-profile-form" element={<EditProfileFormPage />} />
            <Route path="/theme" element={<ThemePage />} />
            <Route path="/language" element={<LanguagePage />} />
            <Route path="/ticket-detail" element={<TicketDetailPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
