import React from 'react';
import GameCard from '../../components/GameCard/GameCard';
import Header from '../../components/Header/Header';
import { useLiveGames } from '../../hooks/useLiveGames';
import './FeedPage.css';

const FeedPage = () => {
  const { games, loading } = useLiveGames();

  if (loading) {
    return (
      <div className="feed-page">
        <Header />
        <div className="loading-container">
          <div className="pulse-animation">🔥</div>
          <p>Loading trending games...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="feed-page">
      <Header />

      <div className="container">
        {/* Time filters */}
        <div className="filters">
          {['Today', 'This Week', 'This Month'].map((period) => (
            <button key={period} className="filter-btn glass-card">
              {period}
            </button>
          ))}
        </div>

        {/* Games grid */}
        <div className="games-grid">
          {games.map((game, index) => (
            <GameCard
              key={game.id}
              game={game}
              rank={index + 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeedPage;