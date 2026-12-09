import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import NotFound from './pages/NotFound'
import Bodemisolatie from './pages/Bodemisolatie'
import ContactTow from './pages/ContactTow'
import Contact from './pages/Contact'
import Dakisolatie from './pages/Dakisolatie'
import Faq from './pages/Faq'
import HrGlas from './pages/HrGlas'
import Home from './pages/Home'
import Isolatie from './pages/Isolatie'
import LandingPage from './pages/LandingPage'
import OverOns from './pages/OverOns'
import PersoonlijkAdvies from './pages/PersoonlijkAdvies'
import PrivacyStatement from './pages/PrivacyStatement'
import Spouwmuurisolatie from './pages/Spouwmuurisolatie'
import Subsidies from './pages/Subsidies'
import TermsCondition from './pages/TermsCondition'
import Ventilatie from './pages/Ventilatie'
import Vloerisolatie from './pages/Vloerisolatie'

export default function App() {
  return (
    <Routes>
      <Route path="/landing-page" element={<LandingPage />} />
      <Route element={<Layout />}>
          <Route path="/bodemisolatie" element={<Bodemisolatie />} />
          <Route path="/contact-tow" element={<ContactTow />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dakisolatie" element={<Dakisolatie />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/hr-glas" element={<HrGlas />} />
          <Route index element={<Home />} />
          <Route path="/isolatie" element={<Isolatie />} />
          <Route path="/over-ons" element={<OverOns />} />
          <Route path="/persoonlijk-advies" element={<PersoonlijkAdvies />} />
          <Route path="/privacy-statement" element={<PrivacyStatement />} />
          <Route path="/spouwmuurisolatie" element={<Spouwmuurisolatie />} />
          <Route path="/subsidies" element={<Subsidies />} />
          <Route path="/terms-condition" element={<TermsCondition />} />
          <Route path="/ventilatie" element={<Ventilatie />} />
          <Route path="/vloerisolatie" element={<Vloerisolatie />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
