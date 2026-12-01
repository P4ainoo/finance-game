import React from 'react';
import { CAMPAIGN_NODES } from './data/gameData';
import { GameProvider, useGame } from './context/GameContext';
import { DesktopSidebar } from './components/DesktopSidebar';
import { TopHud } from './components/TopHud';
import { BottomNav } from './components/BottomNav';
import { FormulaModal } from './components/FormulaModal';
import { SlideSupportModal } from './components/SlideSupportModal';
import { SplashScreen } from './screens/SplashScreen';
import { CampaignMapScreen } from './screens/CampaignMapScreen';
import { QuestionScreen } from './screens/QuestionScreen';
import { BossFightScreen } from './screens/BossFightScreen';
import { ArcadeHubScreen } from './screens/ArcadeHubScreen';
import { MiniGame1ProfitCash } from './screens/MiniGame1ProfitCash';
import { MiniGame2Breakeven } from './screens/MiniGame2Breakeven';
import { MiniGame3CashBudget } from './screens/MiniGame3CashBudget';
import { MiniGame4NpvBoss } from './screens/MiniGame4NpvBoss';
import { PatiosScreen } from './screens/PatiosScreen';
import { LeaderboardScreen } from './screens/LeaderboardScreen';
import { ProfileHubScreen } from './screens/ProfileHubScreen';

const AppRouter: React.FC = () => {
  const { screen } = useGame();

  if (screen.type === 'splash') {
    return <SplashScreen />;
  }

  const isTabs = screen.type === 'tabs';
  const activeTab = isTabs ? screen.tab : undefined;
  const activeProfileSub = isTabs ? screen.profileSub : undefined;

  let stackTitle = 'Game Challenge Session';
  if (screen.type === 'question') {
    const node = CAMPAIGN_NODES.find((n) => n.id === screen.nodeId);
    stackTitle = node ? node.name : 'Cash Flow Trial';
  } else if (screen.type === 'boss-fight') {
    stackTitle = 'Boss Fight: The Auditor';
  } else if (screen.type === 'mini-game-1') {
    stackTitle = 'Profit or Cash? Arena';
  } else if (screen.type === 'mini-game-2') {
    stackTitle = 'Break-even Slider';
  } else if (screen.type === 'mini-game-3') {
    stackTitle = 'Cash Budget Builder';
  } else if (screen.type === 'mini-game-4') {
    stackTitle = 'NPV Boss Rush';
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface flex">
      <DesktopSidebar activeTab={activeTab} activeProfileSub={activeProfileSub} />

      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <TopHud mode={isTabs ? 'tab' : 'stack'} stackTitle={stackTitle} />

        <main className="flex-1 w-full">
          {screen.type === 'tabs' && screen.tab === 'map' && <CampaignMapScreen />}
          {screen.type === 'tabs' && screen.tab === 'mini-games' && <ArcadeHubScreen />}
          {screen.type === 'tabs' && screen.tab === 'patios' && <PatiosScreen />}
          {screen.type === 'tabs' && screen.tab === 'leaderboard' && <LeaderboardScreen />}
          {screen.type === 'tabs' && screen.tab === 'profile' && (
            <ProfileHubScreen initialSubView={screen.profileSub || 'cast'} />
          )}

          {screen.type === 'question' && (
            <QuestionScreen key={screen.nodeId} nodeId={screen.nodeId} />
          )}
          {screen.type === 'boss-fight' && <BossFightScreen />}
          {screen.type === 'mini-game-1' && <MiniGame1ProfitCash />}
          {screen.type === 'mini-game-2' && <MiniGame2Breakeven />}
          {screen.type === 'mini-game-3' && <MiniGame3CashBudget />}
          {screen.type === 'mini-game-4' && <MiniGame4NpvBoss />}
        </main>

        {isTabs && activeTab && <BottomNav activeTab={activeTab} />}
      </div>

      <FormulaModal />
      <SlideSupportModal />
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <AppRouter />
    </GameProvider>
  );
}
