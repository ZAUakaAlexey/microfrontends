/**
 * HomePage - Main landing page
 */

import React from 'react';

const HomePage: React.FC = () => {
  return (
    <div style={styles.container}>
      <section style={styles.hero}>
        <h1 style={styles.title}>Welcome to Microfrontends Demo</h1>
        <p style={styles.subtitle}>
          This application demonstrates Rspack Module Federation with TypeScript
        </p>
      </section>

      <section style={styles.cards}>
        <div style={styles.card}>
          <div style={{ ...styles.badge, backgroundColor: '#3498db' }}>HOST</div>
          <h3 style={styles.cardTitle}>Host Application</h3>
          <p style={styles.cardDescription}>
            Main shell that loads and orchestrates remote microfrontends.
            Provides shared state via Context API.
          </p>
          <code style={styles.port}>localhost:3000</code>
        </div>

        <div style={styles.card}>
          <div style={{ ...styles.badge, backgroundColor: '#2ecc71' }}>REMOTE</div>
          <h3 style={styles.cardTitle}>Products Microfrontend</h3>
          <p style={styles.cardDescription}>
            Exports ProductList and ProductCard components.
            Manages product catalog display.
          </p>
          <code style={styles.port}>localhost:3001</code>
        </div>

        <div style={styles.card}>
          <div style={{ ...styles.badge, backgroundColor: '#e74c3c' }}>REMOTE</div>
          <h3 style={styles.cardTitle}>Cart Microfrontend</h3>
          <p style={styles.cardDescription}>
            Exports Cart and CartWidget components.
            Consumes shared state from Host.
          </p>
          <code style={styles.port}>localhost:3002</code>
        </div>
      </section>

      <section style={styles.features}>
        <h2 style={styles.featuresTitle}>Key Features</h2>
        <ul style={styles.featuresList}>
          <li>Rspack - Fast Rust-based bundler (5-10x faster than Webpack)</li>
          <li>Module Federation - Dynamic module loading at runtime</li>
          <li>TypeScript - Full type safety across microfrontends</li>
          <li>Shared Dependencies - Single React instance across all apps</li>
          <li>Independent Development - Each app can be developed and deployed separately</li>
        </ul>
      </section>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  hero: {
    textAlign: 'center',
    marginBottom: '48px',
  },
  title: {
    fontSize: '36px',
    color: '#2c3e50',
    marginBottom: '16px',
  },
  subtitle: {
    fontSize: '18px',
    color: '#7f8c8d',
  },
  cards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
    marginBottom: '48px',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  badge: {
    display: 'inline-block',
    color: '#fff',
    padding: '4px 12px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold',
    marginBottom: '12px',
  },
  cardTitle: {
    fontSize: '20px',
    color: '#2c3e50',
    marginBottom: '12px',
  },
  cardDescription: {
    fontSize: '14px',
    color: '#7f8c8d',
    lineHeight: 1.6,
    marginBottom: '12px',
  },
  port: {
    display: 'inline-block',
    backgroundColor: '#ecf0f1',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '12px',
    color: '#2c3e50',
  },
  features: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '32px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  featuresTitle: {
    fontSize: '24px',
    color: '#2c3e50',
    marginBottom: '24px',
  },
  featuresList: {
    listStyleType: 'none',
    padding: 0,
  },
};

// Add bullet points via pseudo-elements in a separate style block
const listItemStyle = `
  .features-list li {
    padding-left: 24px;
    position: relative;
    margin-bottom: 12px;
    color: #34495e;
    line-height: 1.6;
  }
  .features-list li::before {
    content: ">";
    position: absolute;
    left: 0;
    color: #3498db;
    font-weight: bold;
  }
`;

export default HomePage;
