import React, { useState, Suspense, useTransition } from 'react';
import { CarbonProvider } from './context/CarbonContext';
import ErrorBoundary from './components/Common/ErrorBoundary';
import { useTabNavigation } from './hooks/useKeyboardNavigation';
import { useCarbon } from './hooks/useCarbon';

// Common Reusable UI Components
import AppHeader from './components/Common/AppHeader';
import AppFooter from './components/Common/AppFooter';
import PageHeader from './components/Common/PageHeader';
import TabPanel from './components/Common/TabPanel';
import AlignmentBanner from './components/Common/AlignmentBanner';
import { SuspenseFallback, TransitionIndicator } from './components/Common/LoadingSpinner';

// Dashboard Modals
import ProfileModal from './components/Dashboard/ProfileModal';

// Lazy load feature components to optimize rendering efficiency and bundle split
const EmissionsOverview = React.lazy(() => import('./components/Dashboard/EmissionsOverview'));
const CategoryBreakdown = React.lazy(() => import('./components/Dashboard/CategoryBreakdown'));
const ProgressChart = React.lazy(() => import('./components/Dashboard/ProgressChart'));

const TransportForm = React.lazy(() => import('./components/Tracker/TransportForm'));
const EnergyForm = React.lazy(() => import('./components/Tracker/EnergyForm'));
const FoodForm = React.lazy(() => import('./components/Tracker/FoodForm'));
const ShoppingForm = React.lazy(() => import('./components/Tracker/ShoppingForm'));

const CoachChat = React.lazy(() => import('./components/AICoach/CoachChat'));
const EcosystemVisualizer = React.lazy(() => import('./components/ClimateTwin/EcosystemVisualizer'));
const SimulatedCamera = React.lazy(() => import('./components/Scanner/SimulatedCamera'));
const MissionList = React.lazy(() => import('./components/Challenges/MissionList'));

const TABS = ['dashboard', 'tracker', 'coach', 'twin', 'scanner', 'challenges'];

/**
 * Main application content component.
 * Coordinates section switching, modal states, transition logic, and global layouts.
 *
 * @returns {React.ReactElement} Main app layout with headers, footers, panels, and modals.
 * @carbon-relevance Root coordinator for sustainability objectives. Integrates profile setting targets with features.
 */
function MainAppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isPending, startTransition] = useTransition();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const { profile } = useCarbon();

  // Custom hook for arrow-key accessibility navigation between tabs
  const onKeyDown = useTabNavigation(TABS, activeTab, (nextTab) => {
    startTransition(() => {
      setActiveTab(nextTab);
    });
  });

  const handleTabClick = (tab) => {
    startTransition(() => {
      setActiveTab(tab);
    });
  };

  return (
    <div className="app-container">
      {/* App Header Sub-component */}
      <AppHeader 
        tabs={TABS} 
        activeTab={activeTab} 
        onTabClick={handleTabClick} 
        onKeyDown={onKeyDown} 
      />

      {/* Main Container */}
      <main id="main-content" className="app-main" tabIndex="-1">
        <ErrorBoundary>
          <Suspense fallback={<SuspenseFallback />}>
            
            {/* Transition loader spinner indicator */}
            <TransitionIndicator isPending={isPending} />

            {/* TAB PANELS */}
            
            {/* Dashboard tab */}
            <TabPanel id="dashboard" activeTab={activeTab}>
              <div 
                className="page-title-section" 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
              >
                <div>
                  <PageHeader 
                    title="Sustainability Dashboard" 
                    subtitle={`Welcome back, ${profile.name}! Track aggregated carbon footprint stats and long-term emission trends.`} 
                  />
                </div>
                <button 
                  onClick={() => setIsProfileModalOpen(true)} 
                  className="btn btn-secondary"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                  aria-label="Edit profile settings"
                >
                  👤 Edit Profile
                </button>
              </div>
              
              <AlignmentBanner 
                understand="Displays your total footprint against a sustainable 400kg monthly budget."
                track="Groups ledger items by transport, energy, food, and shopping."
                reduce="Identify high carbon spikes in the charts to optimize your lifestyle."
              />

              <EmissionsOverview />
              
              <div className="dashboard-grid">
                <ProgressChart />
                <CategoryBreakdown />
              </div>
            </TabPanel>

            {/* Emissions Tracker tab */}
            <TabPanel id="tracker" activeTab={activeTab}>
              <PageHeader 
                title="Emissions Tracker" 
                subtitle="Log activities to calculate and index your exact carbon emissions output." 
              />

              <AlignmentBanner 
                understand="Maps precise metrics (miles, kWh, servings) to CO2 weight."
                track="Keep a continuous digital footprint log for analysis."
                reduce="Build baseline awareness, motivating lower travel and dietary emissions."
              />

              <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                <TransportForm />
                <EnergyForm />
                <FoodForm />
                <ShoppingForm />
              </div>
            </TabPanel>

            {/* Personal AI Coach tab */}
            <TabPanel id="coach" activeTab={activeTab}>
              <PageHeader 
                title="Personal AI Coach" 
                subtitle="AI-powered habit analysis and tailored recommendations." 
              />

              <AlignmentBanner 
                understand="Explains how energy consumption and fast fashion build footprints."
                track="Scans logged footprint entries for customized advice."
                reduce="Proposes action plans to switch to LEDs, public transit, and meatless diets."
              />

              <CoachChat />
            </TabPanel>

            {/* Climate Twin tab */}
            <TabPanel id="twin" activeTab={activeTab}>
              <PageHeader 
                title="Ecosystem Climate Twin" 
                subtitle="A digital landscape reflecting the immediate health of our planet matching your footprint." 
              />

              <AlignmentBanner 
                understand="Provides real-time visual feedback on tree, air, and water health."
                track="Updates instantly on your monthly footprint progress."
                reduce="Demonstrates long-term 2030 and 2050 climate consequences of current habits."
              />

              <EcosystemVisualizer />
            </TabPanel>

            {/* Vision Scanner tab */}
            <TabPanel id="scanner" activeTab={activeTab}>
              <PageHeader 
                title="Sustainability Vision Scanner" 
                subtitle="Scan products, receipts, and waste to check their lifecycle carbon score." 
              />

              <AlignmentBanner 
                understand="Displays lifecycle emissions (A to F) before purchase."
                track="Logs scanned objects directly to your ledger context."
                reduce="Suggests sustainable low-carbon alternative replacements."
              />

              <SimulatedCamera />
            </TabPanel>

            {/* Community Challenges tab */}
            <TabPanel id="challenges" activeTab={activeTab}>
              <PageHeader 
                title="Community Challenges" 
                subtitle="Join missions, check the leaderboard, and unlock sustainability achievements." 
              />

              <AlignmentBanner 
                understand="Shows peer standings, proving that collective small steps make a difference."
                track="Renders active challenge objectives and score thresholds."
                reduce="Encourages turning off chargers and commuting car-free to earn badges."
              />

              <MissionList />
            </TabPanel>

            {/* Profile Settings Modal */}
            <ProfileModal 
              isOpen={isProfileModalOpen} 
              onClose={() => setIsProfileModalOpen(false)} 
            />

          </Suspense>
        </ErrorBoundary>
      </main>

      {/* App Footer Sub-component */}
      <AppFooter />
    </div>
  );
}

/**
 * Root Application entry layout.
 * Wraps main contents inside the global carbon provider context.
 *
 * @returns {React.ReactElement} Application wrapper.
 * @carbon-relevance Injects CarbonProvider to synchronize emission datasets.
 */
export function App() {
  return (
    <CarbonProvider>
      <MainAppContent />
    </CarbonProvider>
  );
}

export default App;
