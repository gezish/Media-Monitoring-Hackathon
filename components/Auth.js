function Auth() {
  const [isLogin, setIsLogin] = React.useState(true);
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  // MFA setup removed as per request
  const navigate = ReactRouterDOM.useNavigate();

  React.useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      try {
        const { data, error } = await window.ezsite.apis.getUserInfo();
        if (error) {
          console.log('Not logged in');
          setLoading(false);
          return;
        }

        if (data) {
          setUser(data);
          // If already authenticated, redirect to dashboard
          navigate('/dashboard');
        }
        setLoading(false);
      } catch (error) {
        console.error('Auth check error:', error);
        setLoading(false);
      }
    };

    checkAuth();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      setLoading(true);
      const { error } = await window.ezsite.apis.logout();
      if (error) throw error;
      setUser(null);
      setLoading(false);
    } catch (error) {
      console.error('Logout error:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900" data-id="zux5s2zxs" data-path="components/Auth.js">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" data-id="lq3aoga37" data-path="components/Auth.js"></div>
      </div>);

  }

  if (user) {
    return <ReactRouterDOM.Navigate to="/dashboard" />;
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8" data-id="sog5ao537" data-path="components/Auth.js">
      <div className="sm:mx-auto sm:w-full sm:max-w-md" data-id="jnu2mt7nt" data-path="components/Auth.js">
        <h2 className="text-center text-3xl font-extrabold text-white" data-id="95mlmkyit" data-path="components/Auth.js">
          {isLogin ? 'Sign in to your account' : 'Create a new account'}
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md" data-id="y56gyy1h4" data-path="components/Auth.js">
        <div className="bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10" data-id="7u4vwqejf" data-path="components/Auth.js">
          {isLogin ? <LoginForm /> : <SignupForm />}
          
          <div className="mt-6" data-id="uzhg5l8lc" data-path="components/Auth.js">
            <div className="relative" data-id="r4uaidnvd" data-path="components/Auth.js">
              <div className="absolute inset-0 flex items-center" data-id="68stfo86g" data-path="components/Auth.js">
                <div className="w-full border-t border-gray-600" data-id="2gq5owqup" data-path="components/Auth.js"></div>
              </div>
              <div className="relative flex justify-center text-sm" data-id="wuqseztqh" data-path="components/Auth.js">
                <span className="px-2 bg-gray-800 text-gray-400" data-id="4qmjdn3td" data-path="components/Auth.js">
                  {isLogin ? 'New to our platform?' : 'Already have an account?'}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-center" data-id="agoybp816" data-path="components/Auth.js">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-400 hover:text-blue-300 font-medium" data-id="kz2licgbg" data-path="components/Auth.js">

                {isLogin ? 'Create an account' : 'Sign in'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>);

}