import React from 'react';
import './LandingPage.css';
import Visualizer from '../Visualizer/Visualizer';
import { useLanguage } from '@/contexts/LanguageContext';


// video path - video file name
const CONCERT_VIDEO_PATH = '/videos/background.mp4';
// -----------------------------

interface LandingPageProps {
  onGetStartedClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({
  onGetStartedClick
}) => {
  const { t } = useLanguage();

  return (
    <div className="landing-container">
      {/* 1. Background Video Element */}
      <video className="video-background" autoPlay loop muted playsInline>
        {/* The source tag now points to your new video */}
        <source src={CONCERT_VIDEO_PATH} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="overlay"></div>

      {/* 3. Animated Visualizer */}
      <Visualizer />

      {/* 4. Main Content / Hero Area */}
      <div className="content-box">
        <h1 className="logo-title">TuneOra</h1>

        <p className="welcome-message">
          {t.tagline}
          <br />
          {t.welcomeMessage}
        </p>

        {/* Primary Call to Action */}
        <button
          className="btn primary-btn"
          onClick={onGetStartedClick}
        >
          {t.getStarted}
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
