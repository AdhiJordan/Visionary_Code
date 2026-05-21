import {
  IconBeaker,
  IconInput,
  IconSparkle,
  IconSearch,
  IconChart,
  IconDiscord,
  TrendsIllustration,
} from "./Icons";

export default function App() {
  return (
    <>
      <div className="opal-root">
        {/* NAV */}
        <nav className="opal-nav">
          <div className="opal-nav-brand">
            <IconBeaker />
            Google Labs
          </div>
          <div className="opal-nav-center">
            <span className="opal-title">Opal</span>
            <span className="opal-badge">Experiment</span>
          </div>
          <div className="opal-nav-right">
            <div className="opal-nav-icon">
              <IconDiscord />
            </div>
            <button className="opal-signin-btn">
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Sign in
            </button>
          </div>
        </nav>

        {/* CANVAS */}
        <div className="opal-canvas">
          {/* SVG curved arrows */}
          <svg className="canvas-arrows">
            {/* Input → Generate */}
            <path
              d="M420 calc(50vh - 52px - 42px) C480 calc(50vh - 52px - 42px) 480 calc(50vh - 52px - 140px) 510 calc(50vh - 52px - 140px)"
              fill="none"
              stroke="#9aa0a6"
              strokeWidth="1.5"
              strokeDasharray="none"
              markerEnd="url(#arrowhead)"
            />
            {/* Generate → Output */}
            <path
              d="M630 calc(50vh - 52px - 80px) C630 calc(50vh - 52px - 20px) 630 calc(50vh - 52px + 20px) 510 calc(50vh - 52px + 60px)"
              fill="none"
              stroke="#9aa0a6"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              markerEnd="url(#arrowhead)"
            />
            <defs>
              <marker
                id="arrowhead"
                markerWidth="8"
                markerHeight="8"
                refX="4"
                refY="4"
                orient="auto"
              >
                <path d="M0,0 L0,8 L8,4 z" fill="#9aa0a6" />
              </marker>
            </defs>
          </svg>

          {/* Input Node */}
          <div className="node-input">
            <div className="node-input-header">
              <IconInput />
              Input
            </div>
            <div className="node-input-body">Add your topic</div>
          </div>

          <img
            src="https://img.icons8.com/?size=100&id=5hxRtYaJP9Bu&format=png&color=000000"
            width="80px"
            className="connector-line-one"
          />

          <div className="node-generate">
            <div className="node-generate-header">
              <IconSparkle size={15} />
              Generate
            </div>
            <div className="node-generate-body">
              <span className="search-chip">
                <IconSearch />
                Search Web
              </span>
              <span style={{ fontSize: 13, color: "#5f6368" }}>
                to find social trends
              </span>
            </div>
          </div>

          <img
            src="https://img.icons8.com/?size=100&id=43830&format=png&color=000000"
            width="30px"
            alt="Line"
            className="connector-line"
          />

          <div className="node-output">
            <div className="node-output-header">
              <IconChart />
              Output
            </div>
            <div className="node-output-body">
              Analyze trends, create report and save to Google doc
            </div>
          </div>

          <div className="trend-card">
            <div className="trend-card-img">
              <TrendsIllustration />
            </div>
            <div className="trend-card-body">
              <div className="trend-card-title">Trends Report</div>
              <div className="trend-card-desc">
                Create a report about top social trends on any topic
              </div>
              <button className="trend-card-btn">
                <IconSparkle size={13} />
                Start
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
