import React from 'react';

export default function StockForecast({ product, onClose }) {
  const styles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    },
    modal: {
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '2rem',
      maxWidth: '600px',
      width: '90%',
      maxHeight: '80vh',
      overflow: 'auto'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '1.5rem'
    },
    title: {
      color: '#2c3e50',
      margin: 0,
      fontSize: '1.5rem'
    },
    closeButton: {
      background: 'none',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      color: '#7f8c8d'
    },
    forecastGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1rem',
      marginBottom: '1.5rem'
    },
    forecastCard: {
      padding: '1rem',
      borderRadius: '6px',
      backgroundColor: '#f8f9fa',
      textAlign: 'center'
    },
    forecastValue: {
      fontSize: '1.5rem',
      fontWeight: '700',
      marginBottom: '0.25rem'
    },
    forecastLabel: {
      fontSize: '0.8rem',
      color: '#7f8c8d',
      textTransform: 'uppercase'
    },
    chart: {
      height: '200px',
      backgroundColor: '#f8f9fa',
      borderRadius: '6px',
      marginBottom: '1.5rem',
      display: 'flex',
      alignItems: 'flex-end',
      padding: '1rem',
      gap: '0.5rem'
    },
    bar: {
      flex: 1,
      backgroundColor: '#3498db',
      borderRadius: '2px 2px 0 0',
      position: 'relative'
    },
    barLabel: {
      position: 'absolute',
      bottom: '-25px',
      left: '50%',
      transform: 'translateX(-50%)',
      fontSize: '0.7rem',
      color: '#7f8c8d'
    },
    recommendations: {
      backgroundColor: '#e8f4fd',
      padding: '1rem',
      borderRadius: '6px',
      borderLeft: '4px solid #3498db'
    },
    recommendationTitle: {
      fontWeight: '600',
      marginBottom: '0.5rem',
      color: '#2c3e50'
    }
  };

  const forecast = product.forecast || {
    predictedStock: [],
    reorderDate: null,
    confidence: 0.85,
    riskLevel: 'medium'
  };

  const currentStock = product.quantity;
  const dailyUsage = forecast.predictedStock.length > 0 
    ? Math.abs(forecast.predictedStock[0] - currentStock) / 30 
    : currentStock / 60;

  const daysUntilReorder = forecast.reorderDate 
    ? Math.ceil((new Date(forecast.reorderDate) - new Date()) / (1000 * 60 * 60 * 24))
    : Math.floor(currentStock / dailyUsage);

  const getRecommendation = () => {
    if (daysUntilReorder <= 7) {
      return {
        action: 'IMMEDIATE REORDER',
        message: `Order ${product.reorderLevel * 2} units immediately. Stock will run out in ${daysUntilReorder} days.`,
        urgency: 'high'
      };
    } else if (daysUntilReorder <= 14) {
      return {
        action: 'PLAN REORDER',
        message: `Schedule order of ${product.reorderLevel * 1.5} units within the next week.`,
        urgency: 'medium'
      };
    } else {
      return {
        action: 'MONITOR',
        message: `Stock levels are healthy. Next review in ${Math.floor(daysUntilReorder / 2)} days.`,
        urgency: 'low'
      };
    }
  };

  const recommendation = getRecommendation();

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.header}>
          <h3 style={styles.title}>
            Stock Forecast: {product.name}
          </h3>
          <button style={styles.closeButton} onClick={onClose}>×</button>
        </div>

        <div style={styles.forecastGrid}>
          <div style={styles.forecastCard}>
            <div style={styles.forecastValue}>{currentStock}</div>
            <div style={styles.forecastLabel}>Current Stock</div>
          </div>
          <div style={styles.forecastCard}>
            <div style={styles.forecastValue}>{daysUntilReorder}</div>
            <div style={styles.forecastLabel}>Days Until Reorder</div>
          </div>
          <div style={styles.forecastCard}>
            <div style={styles.forecastValue}>
              {dailyUsage.toFixed(1)}
            </div>
            <div style={styles.forecastLabel}>Avg Daily Usage</div>
          </div>
          <div style={styles.forecastCard}>
            <div style={styles.forecastValue}>
              {(forecast.confidence * 100).toFixed(0)}%
            </div>
            <div style={styles.forecastLabel}>Forecast Confidence</div>
          </div>
        </div>

        <div style={styles.recommendations}>
          <div style={styles.recommendationTitle}>
            📋 Recommendation: {recommendation.action}
          </div>
          <div>{recommendation.message}</div>
          <div style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#7f8c8d' }}>
            Based on historical usage patterns and current stock levels.
          </div>
        </div>

        <div style={{ marginTop: '1.5rem' }}>
          <h4 style={{ marginBottom: '1rem', color: '#2c3e50' }}>
            30-Day Stock Projection
          </h4>
          <div style={styles.chart}>
            {[0, 7, 14, 21, 30].map(day => {
              const projectedStock = Math.max(0, currentStock - (dailyUsage * day));
              const height = Math.min(100, (projectedStock / currentStock) * 100);
              
              return (
                <div key={day} style={{ ...styles.bar, height: `${height}%` }}>
                  <div style={styles.barLabel}>
                    Day {day}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}