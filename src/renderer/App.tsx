import React, { useEffect, useRef } from 'react';

const App: React.FC = () => {
  const webviewRef = useRef<any>(null);

  useEffect(() => {
    const webview = webviewRef.current;
    
    if (webview) {
      webview.addEventListener('dom-ready', () => {
        console.log('Webview loaded');
      });

      webview.addEventListener('did-fail-load', (event: any) => {
        console.error('Failed to load:', event);
      });
    }
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Electron React Webview App</h1>
        <p>Loading example.com in webview below:</p>
      </header>
      <div className="webview-container">

        <input type="checkbox" required={true}
          checked={true}
        />
        <webview
          ref={webviewRef}
          src="https://example.com"
          className="webview"
          webpreferences="foo=1"
          allowpopups={true}
        />
      </div>
    </div>
  );
};

export default App;