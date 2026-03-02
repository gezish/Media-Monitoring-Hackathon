// Destructure React Router Components
const { BrowserRouter, Routes, Route, Navigate, useLocation } = ReactRouterDOM;

// MFA verification has been removed as per request

// Check if user is authenticated
function AuthRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [authLoading, setAuthLoading] = React.useState(true);

  React.useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data, error } = await window.ezsite.apis.getUserInfo();
        if (error) {
          setIsAuthenticated(false);
          setAuthLoading(false);
          return;
        }

        if (data) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
        setAuthLoading(false);
      } catch (error) {
        console.error('Auth check error:', error);
        setIsAuthenticated(false);
        setAuthLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (authLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900" data-id="ygpzvmdfu" data-path="app.js">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" data-id="kod8r0dna" data-path="app.js"></div>
      </div>);

  }

  return isAuthenticated ? children : <Navigate to="/" />;
}

function MainApp() {
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [selectedLanguage, setSelectedLanguage] = React.useState('en');
  const [showChatbot, setShowChatbot] = React.useState(true);

  return (
    <React.Fragment>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex h-screen bg-[#121212] pt-16" data-id="0je6879tb" data-path="app.js">
        {/* Sidebar */}
        <div className="hidden md:flex w-64 flex-shrink-0 flex-col bg-[#1A1A1A] border-r border-gray-800" data-id="xtq3npgi3" data-path="app.js">
          <div className="flex flex-col flex-grow overflow-y-auto" data-id="ej94yxxxz" data-path="app.js">
            <div className="flex-grow flex flex-col" data-id="0vojmglnd" data-path="app.js">
              <nav className="flex-1 px-2 py-4 space-y-2" data-id="hkv8i3di0" data-path="app.js">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg ${activeTab === 'dashboard' ? 'bg-gradient-to-r from-[#008C44] to-[#E60000] text-white' : 'text-gray-300 hover:bg-gray-800'}`} data-id="ssdy26jgy" data-path="app.js">

                  <i className="fas fa-tachometer-alt mr-3" data-id="x6006a7y4" data-path="app.js"></i>
                  Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('mediaSources')}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg ${activeTab === 'mediaSources' ? 'bg-gradient-to-r from-[#008C44] to-[#E60000] text-white' : 'text-gray-300 hover:bg-gray-800'}`} data-id="r6vgtsz6b" data-path="app.js">

                  <i className="fas fa-newspaper mr-3" data-id="vfq39k9lt" data-path="app.js"></i>
                  Media Sources
                </button>
                <button
                  onClick={() => setActiveTab('sentiment')}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg ${activeTab === 'sentiment' ? 'bg-gradient-to-r from-[#008C44] to-[#E60000] text-white' : 'text-gray-300 hover:bg-gray-800'}`} data-id="rq2ao4c66" data-path="app.js">

                  <i className="fas fa-chart-pie mr-3" data-id="stkptk13o" data-path="app.js"></i>
                  Sentiment Analysis
                </button>
                <button
                  onClick={() => setActiveTab('alerts')}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg ${activeTab === 'alerts' ? 'bg-gradient-to-r from-[#008C44] to-[#E60000] text-white' : 'text-gray-300 hover:bg-gray-800'}`} data-id="sugagw76o" data-path="app.js">

                  <i className="fas fa-bell mr-3" data-id="c7k6jzic8" data-path="app.js"></i>
                  Alerts
                </button>
                <button
                  onClick={() => setActiveTab('reports')}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg ${activeTab === 'reports' ? 'bg-gradient-to-r from-[#008C44] to-[#E60000] text-white' : 'text-gray-300 hover:bg-gray-800'}`} data-id="7te4ur5vx" data-path="app.js">

                  <i className="fas fa-file-alt mr-3" data-id="4f38ufc5o" data-path="app.js"></i>
                  Reports
                </button>
                <button
                  onClick={() => setActiveTab('users')}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg ${activeTab === 'users' ? 'bg-gradient-to-r from-[#008C44] to-[#E60000] text-white' : 'text-gray-300 hover:bg-gray-800'}`} data-id="xl15mqauc" data-path="app.js">

                  <i className="fas fa-users mr-3" data-id="dd40l9uk4" data-path="app.js"></i>
                  User Management
                </button>
                <button
                  onClick={() => setActiveTab('feedback')}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg ${activeTab === 'feedback' ? 'bg-gradient-to-r from-[#008C44] to-[#E60000] text-white' : 'text-gray-300 hover:bg-gray-800'}`} data-id="ae3gf57y8" data-path="app.js">

                  <i className="fas fa-comments mr-3" data-id="ppaknil22" data-path="app.js"></i>
                  Feedback System
                </button>
              </nav>
            </div>
            <div className="p-4" data-id="r7rvm2ghr" data-path="app.js">
              <LanguageSelector selectedLanguage={selectedLanguage} setSelectedLanguage={setSelectedLanguage} />
            </div>
          </div>
        </div>
        
        {/* Main content */}
        <div className="flex-1 overflow-auto" data-id="nfjbzhs3z" data-path="app.js">
          {activeTab === 'dashboard' && <Dashboard selectedLanguage={selectedLanguage} />}
          {activeTab === 'mediaSources' && <MediaSources selectedLanguage={selectedLanguage} />}
          {activeTab === 'sentiment' && <SentimentAnalysis selectedLanguage={selectedLanguage} />}
          {activeTab === 'alerts' && <AlertsSystem selectedLanguage={selectedLanguage} />}
          {activeTab === 'reports' && <ReportGenerator selectedLanguage={selectedLanguage} />}
          {activeTab === 'users' && <UserManagement selectedLanguage={selectedLanguage} />}
          {activeTab === 'feedback' && <FeedbackSystem />}
        </div>
      </div>
      <Footer />
      {/* Include the Chatbot component on all pages */}
      {showChatbot && <Chatbot />}
    </React.Fragment>);

}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/resetpassword" element={<ResetPassword />} />
        <Route path="/onauthsuccess" element={<OnAuthSuccess />} />
        {/* MFA setup route removed as per request */}
        <Route
          path="/dashboard"
          element={
          <AuthRoute>
              <MainApp />
            </AuthRoute>
          } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>);

}

ReactDOM.render(<App />, document.getElementById('root'));