import React from 'react';
import { createRoot } from 'react-dom/client';
import { BasicExample } from '../examples/BasicExample';
import { AdvancedTableExample } from '../examples/AdvancedExample';

const App = () => {
  const [activeTab, setActiveTab] = React.useState<'basic' | 'advanced'>('basic');

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f7fa' }}>
      <header style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px 20px',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem' }}>React Pro Table Demo</h1>
        <p style={{ margin: '10px 0 0', opacity: 0.9 }}>
          A highly customizable and reusable table component
        </p>
      </header>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '20px' }}>
        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          marginBottom: '20px',
          borderBottom: '2px solid #e5e7eb',
          paddingBottom: '10px'
        }}>
          <button
            onClick={() => setActiveTab('basic')}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              border: 'none',
              borderRadius: '8px 8px 0 0',
              cursor: 'pointer',
              backgroundColor: activeTab === 'basic' ? '#667eea' : '#e5e7eb',
              color: activeTab === 'basic' ? 'white' : '#374151',
              fontWeight: activeTab === 'basic' ? 'bold' : 'normal',
              transition: 'all 0.3s'
            }}
          >
            Basic Example
          </button>
          <button
            onClick={() => setActiveTab('advanced')}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              border: 'none',
              borderRadius: '8px 8px 0 0',
              cursor: 'pointer',
              backgroundColor: activeTab === 'advanced' ? '#667eea' : '#e5e7eb',
              color: activeTab === 'advanced' ? 'white' : '#374151',
              fontWeight: activeTab === 'advanced' ? 'bold' : 'normal',
              transition: 'all 0.3s'
            }}
          >
            Advanced Example (1000 rows)
          </button>
        </div>

        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          {activeTab === 'basic' ? <BasicExample /> : <AdvancedTableExample />}
        </div>

        <footer style={{
          marginTop: '40px',
          padding: '20px',
          textAlign: 'center',
          color: '#6b7280',
          fontSize: '14px'
        }}>
          <p>
            Features: Sorting • Filtering • Pagination • Row Selection • Export • 
            Responsive Design • Virtualization • Accessibility
          </p>
        </footer>
      </div>
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
