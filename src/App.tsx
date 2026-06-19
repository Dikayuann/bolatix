import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import SplashPage from './pages/SplashPage'
import OnboardingPage from './pages/OnboardingPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import OTPPage from './pages/OTPPage'
import VerificationSuccessPage from './pages/VerificationSuccessPage'
import NotificationsPage from './pages/NotificationsPage'
import MyTicketsPage from './pages/MyTicketsPage'
import StatisticsPage from './pages/StatisticsPage'
import ProfilePage from './pages/ProfilePage'
import MatchDetailPage from './pages/MatchDetailPage'
import PaymentSelectionPage from './pages/PaymentSelectionPage'
import PaymentQrisPage from './pages/PaymentQrisPage'
import TicketDetailPage from './pages/TicketDetailPage'
import SelectTribunPage from './pages/SelectTribunPage'
import SeatSelectionPage from './pages/SeatSelectionPage'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex justify-center">
        <div className="w-full max-w-[430px] min-h-screen bg-white relative overflow-x-hidden shadow-2xl">
          <Routes>
            <Route path="/" element={<SplashPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/otp" element={<OTPPage />} />
            <Route path="/verification-success" element={<VerificationSuccessPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/my-tickets" element={<MyTicketsPage />} />
            <Route path="/statistics" element={<StatisticsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/match-detail" element={<MatchDetailPage />} />
            <Route path="/payment-selection" element={<PaymentSelectionPage />} />
            <Route path="/payment-qris" element={<PaymentQrisPage />} />
            <Route path="/ticket-detail" element={<TicketDetailPage />} />
            <Route path="/select-tribun" element={<SelectTribunPage />} />
            <Route path="/select-seat" element={<SeatSelectionPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
