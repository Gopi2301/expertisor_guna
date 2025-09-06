// src/App.jsx

// --- 1. Import Core Libraries and Components ---
import React, { useState, useCallback, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; // For showing notifications

// Import global font styles.
import "@fontsource/inter";

// Import layout components.
import Header from './components/Header';
import Footer from './components/Footer';
import LoginModal from './components/HomeComponents/LoginModal';
import UtmHandler from './components/UtmHandler';

// Import page components.
import Home from './pages/Home';
import Courses from './pages/Courses';
import Testimonials from './pages/Testimonials';
import Course from './pages/Course';
import Mentors from './pages/Mentors';
import Initiative from './pages/Initiative';
import AuthSuccess from './pages/AuthSuccess';

// Import nested route components for the Course page.
import Videos from './components/CourseComponents/Videos';
import StudRev from './components/CourseComponents/StudRev';
import AffilateMarketing from './pages/AffilateMarketing';
import ThreeDMax from './pages/ThreeDMax'
import TermsAndServices from './pages/TermsAndServices';
import PrivacyPolicy from './pages/PrivacyPolicy';
import RefundAndCertificationPolicy from './pages/RefundAndCertificationPolicy';
import AmazonCourse from './pages/AmazonCourse';
import WhatsAppButton from './components/WhatsAppButton';
import BecomeMentor from './pages/BecomeMentor';
import WhyLearnAffiliate from './pages/WhyLearnAffiliate';
// import UtmHandler from './components/UtmHandler';


/**
 * The main root component of the application.
 * It sets up the overall page structure, routing, and modal visibility.
 */
const App = () => {
  // --- 2. Hooks and State Management ---

  // `useLocation` hook from React Router gives us access to the current URL location object.
  const location = useLocation();
  // An array of routes where the standard Header and Footer should be hidden.
  const layoutHiddenRoutes = ['/techbundle', '/auth/success'];
  // A boolean to determine if the current route should hide the layout.
  const isLayoutHidden = layoutHiddenRoutes.includes(location.pathname);

// scrll to top
    useEffect(() => {
    // prevent the browser from restoring the old scroll position
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // ensure it runs after the route content is rendered
    const id = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      // extra guards for some browsers
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });

    return () => cancelAnimationFrame(id);
  }, [location.pathname]);

  // `useState` to control the visibility of the Login Modal.
  const [showLoginModal, setShowLoginModal] = useState(false);

  // `useCallback` is used to memoize these functions so they don't get recreated on every render,
  // which is a performance optimization when passing them down as props.
  const handleOpenLoginModal = useCallback(() => setShowLoginModal(true), []);
  const handleCloseLoginModal = useCallback(() => setShowLoginModal(false), []);

  // Function to handle navigation with UTM parameters
  const navigateWithUtm = (to) => {
    const { getPreservedUtmParams } = require('./utils/urlUtils');
    const urlWithUtm = getPreservedUtmParams();

    if (Object.keys(urlWithUtm).length > 0) {
      const url = new URL(to, window.location.origin);
      Object.entries(urlWithUtm).forEach(([key, value]) => {
        url.searchParams.set(key, value);
      });
      window.location.href = url.toString();
      return true;
    }
    return false;
  };

  // Make navigateWithUtm available globally for programmatic navigation
  if (typeof window !== 'undefined') {
    window.navigateWithUtm = navigateWithUtm;
  }

  // --- 3. JSX Render with Layout Fix ---

  return (
    // ✅ THIS IS THE ROOT LAYOUT FIX:
    // `min-h-screen`: Ensures the app's container is at least as tall as the browser viewport.
    // `flex flex-col`: Establishes a vertical flexbox layout. This is key to making `flex-grow` work.
    <UtmHandler>

      <div className='font-inter bg-black min-h-screen flex flex-col text-white'>

        {/* Toaster component for displaying notifications globally. */}
        <Toaster
          position="top-center"
          reverseOrder={false}
          toastOptions={{
            style: { background: '#333', color: '#fff', border: '1px solid #555' },
            error: { style: { background: '#EF4444', color: '#fff' } }
          }}
        />

        {/* Conditionally render the Header unless the route is in the hidden list. */}
        {!isLayoutHidden && <Header onLoginClick={handleOpenLoginModal} />}

        {/* The <main> element wraps the page content. */}
        {/* ✅ `flex-grow`: This crucial class tells the main content area to expand and
          take up all available free space, pushing the Footer to the bottom of the screen. */}
        {/* The margin-top (`mt-20`) creates space for the fixed header. */}
        <main className={`flex-grow ${!isLayoutHidden ? 'mt-20 sm:mt-20' : ''}`}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/courses' element={<Courses />} />
            <Route path='/testimonials' element={<Testimonials />} />
            <Route path='/course/:id' element={<Course />}>
              <Route index element={<Videos />} />
              <Route path='review' element={<StudRev />} />
            </Route>
            <Route path='/mentors' element={<Mentors />} />
            <Route path='/techbundle' element={<Initiative />} />
            <Route path='/auth/success' element={<AuthSuccess />} />
            <Route path='/reels-affiliate-marketing-tamil' element={<AffilateMarketing />} />
            <Route path='/threeDMax' element={<ThreeDMax />} />
            <Route path='/termsandservices' element={<TermsAndServices />} />
            <Route path='/privacypolicy' element={<PrivacyPolicy />} />
            <Route path='/RefundAndCertificationPolicy' element={<RefundAndCertificationPolicy />} />
            <Route path='/AmazonCourse' element={<AmazonCourse />} />
            <Route path='/becomeMentor' element={<BecomeMentor />} />
            <Route path='/whylearnaffilate' element={<WhyLearnAffiliate />} />
          </Routes>
        </main>



        {/* Conditionally render the Footer. It will be at the bottom because <main> grew to fill the space. */}
        {!isLayoutHidden && <Footer />}

        {/* Conditionally render the Login Modal based on the `showLoginModal` state. */}
        {showLoginModal && <LoginModal onClose={handleCloseLoginModal} />}

        <div className='fixed bottom-24 lg:bottom-32 right-6 md:right-10 z-10 hidden sm:block'>
          <WhatsAppButton />
        </div>

      </div>
    </UtmHandler>
  );
};

export default App;