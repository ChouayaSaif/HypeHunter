import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockGames, mockGameDetails } from '../../data/mockData';
import Header from '../../components/Header/Header';
import MetricCard from '../../components/MetricCard/MetricCard';
import TrendChart from '../../components/TrendChart/TrendChart';
import SentimentMeter from '../../components/SentimentMeter/SentimentMeter';
import SourceBreakdown from '../../components/SourceBreakdown/SourceBreakdown';
import LLMInsights from '../../components/LLMInsights/LLMInsights';
import RecentMentions from '../../components/RecentMentions/RecentMentions';
import './GameDetailPage.css';

const GameDetailPage = () => {
  const { gameId } = useParams();
  const game = mockGames.find(g => g.id === parseInt(gameId));
  const details = mockGameDetails[gameId] || {};

  if (!game) {
    return (
      <div className="game-detail-page">
        <Header />
        <div className="not-found">
          <h2>Game not found</h2>
          <Link to="/" className="back-link">← Back to trending</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="game-detail-page">
      <Header />

      <div className="detail-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-link">Trending Games</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{game.name}</span>
        </div>

        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-image">
            <img src={game.coverImage} alt={game.name} />
            <div className="image-overlay" />
          </div>

          <div className="hero-content">
            <div className="game-meta">
              <span className="game-genre">{details.genre}</span>
              <span className="game-platform">{details.platform}</span>
            </div>

            <h1 className="game-title">{game.name}</h1>
            <p className="game-description">{game.description}</p>

            <div className="hero-metrics">
              <div className="main-metric">
                <span className="metric-value">{game.hypeScore}</span>
                <span className="metric-label">Hype Score</span>
              </div>

              <div className="main-metric">
                <span className="metric-value">{game.predictedRating}/5</span>
                <span className="metric-label">Predicted Rating</span>
              </div>

              <div className="trend-badge">
                <span className={`trend-arrow ${game.trend}`}>
                  {game.trend === 'up' ? '↗' : game.trend === 'down' ? '↘' : '→'}
                </span>
                <span className="trend-text">{game.change}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="metrics-grid">
          <MetricCard
            title="24h Mentions"
            value={details.dailyMentions}
            change="+45%"
            trend="up"
            icon="💬"
          />
          <MetricCard
            title="Sentiment Score"
            value={details.sentiment}
            change="+12%"
            trend="up"
            icon="😊"
          />
          <MetricCard
            title="Engagement Rate"
            value={details.engagement}
            change="+8%"
            trend="up"
            icon="🔥"
          />
          <MetricCard
            title="Unique Users"
            value={details.uniqueUsers}
            change="+23%"
            trend="up"
            icon="👥"
          />
        </div>

        {/* Main Content Grid */}
        <div className="content-grid">
          {/* Left Column - Charts */}
          <div className="content-column">
            <TrendChart data={details.trendData} />
            <SourceBreakdown sources={details.sources} />
          </div>

          {/* Right Column - Insights */}
          <div className="content-column">
            <LLMInsights insights={details.insights} />
            <SentimentMeter sentiment={details.sentimentDistribution} />
            <RecentMentions mentions={details.recentMentions} />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button className="action-btn primary">
            <span>📊</span>
            View Live Analytics
          </button>
          <button className="action-btn secondary">
            <span>🔔</span>
            Set Alert
          </button>
          <button className="action-btn secondary">
            <span>📋</span>
            Export Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameDetailPage;