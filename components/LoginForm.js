function LoginForm() {
  const navigate = ReactRouterDOM.useNavigate();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [forgotPassword, setForgotPassword] = React.useState(false);
  const [resetEmailSent, setResetEmailSent] = React.useState(false);
  // MFA verification removed as per request
  // MFA code state removed as per request

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email and password are required');
      return;
    }

    try {
      setLoading(true);

      // First phase of login with username/password
      const { error } = await window.ezsite.apis.login({
        email: email,
        password: password
      });

      if (error) throw error;

      // Verification process removed as per request
      // Redirect directly to dashboard after successful login
      navigate('/dashboard');
    } catch (err) {
      setError(err.toString());
      setLoading(false);
    }
  };

  // MFA verification function removed as per request

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    try {
      setLoading(true);
      const { error } = await window.ezsite.apis.sendResetPwdEmail({
        email: email
      });

      if (error) throw error;

      setResetEmailSent(true);
    } catch (err) {
      setError(err.toString());
    } finally {
      setLoading(false);
    }
  };

  // MFA verification form removed as per request

  if (forgotPassword) {
    return (
      <div data-id="l7l2j9fbw" data-path="components/LoginForm.js">
        {resetEmailSent ?
        <div className="text-center" data-id="6j56nbrj7" data-path="components/LoginForm.js">
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert" data-id="1dpn05o1u" data-path="components/LoginForm.js">
              <p data-id="a894dfp91" data-path="components/LoginForm.js">Password reset email has been sent. Please check your inbox.</p>
            </div>
            <button
            onClick={() => {
              setForgotPassword(false);
              setResetEmailSent(false);
            }}
            className="text-[#008C44] hover:text-[#008C44]/80 font-medium" data-id="bee33d4iy" data-path="components/LoginForm.js">

              Return to login
            </button>
          </div> :

        <form className="space-y-6" onSubmit={handleForgotPassword} data-id="i18wqrj4x" data-path="components/LoginForm.js">
            <h3 className="text-lg font-medium text-gray-200" data-id="spb9n8ws9" data-path="components/LoginForm.js">Reset Your Password</h3>
            <p className="text-sm text-gray-400" data-id="flrlrzwad" data-path="components/LoginForm.js">
              Enter your email address and we'll send you a link to reset your password.
            </p>
            
            {error &&
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert" data-id="k6dym80vp" data-path="components/LoginForm.js">
                <span className="block sm:inline" data-id="fdu32ffes" data-path="components/LoginForm.js">{error}</span>
              </div>
          }

            <div data-id="ip3us31w5" data-path="components/LoginForm.js">
              <label htmlFor="reset-email" className="block text-sm font-medium text-gray-300" data-id="lptlavf3h" data-path="components/LoginForm.js">
                Email address
              </label>
              <div className="mt-1" data-id="ohrr1pnvb" data-path="components/LoginForm.js">
                <input
                id="reset-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-[#008C44] focus:border-[#008C44] sm:text-sm" data-id="dboj8wi9v" data-path="components/LoginForm.js" />
              </div>
            </div>

            <div className="flex items-center justify-between" data-id="rl8shsylv" data-path="components/LoginForm.js">
              <button
              type="button"
              onClick={() => setForgotPassword(false)}
              className="text-sm text-gray-400 hover:text-gray-300" data-id="w9l481xpn" data-path="components/LoginForm.js">
                Back to login
              </button>
              <button
              type="submit"
              disabled={loading}
              className={`inline-flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
              loading ? 'bg-[#008C44]/70 cursor-not-allowed' : 'bg-[#008C44] hover:bg-[#008C44]/90'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#008C44]`
              } data-id="e3fbkm79j" data-path="components/LoginForm.js">
                {loading ?
              <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" data-id="1b2jidvw0" data-path="components/LoginForm.js">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" data-id="0ygduj9nt" data-path="components/LoginForm.js"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" data-id="t4c0buxwh" data-path="components/LoginForm.js"></path>
                    </svg>
                    Sending...
                  </> :
              'Send Reset Link'
              }
              </button>
            </div>
          </form>
        }
      </div>);
  }

  return (
    <form className="space-y-6" onSubmit={handleLogin} data-id="d1ero0eny" data-path="components/LoginForm.js">
      {error &&
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert" data-id="jlybqcaex" data-path="components/LoginForm.js">
          <span className="block sm:inline" data-id="o7qpch5ic" data-path="components/LoginForm.js">{error}</span>
        </div>
      }

      <div data-id="yekxmvd9l" data-path="components/LoginForm.js">
        <label htmlFor="login-email" className="block text-sm font-medium text-gray-300" data-id="twaqd4wty" data-path="components/LoginForm.js">
          Email address
        </label>
        <div className="mt-1" data-id="ampzbhsp7" data-path="components/LoginForm.js">
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-[#008C44] focus:border-[#008C44] sm:text-sm" data-id="w2ejx6dyb" data-path="components/LoginForm.js" />
        </div>
      </div>

      <div data-id="3gwcpll7e" data-path="components/LoginForm.js">
        <label htmlFor="login-password" className="block text-sm font-medium text-gray-300" data-id="s4wy8xr80" data-path="components/LoginForm.js">
          Password
        </label>
        <div className="mt-1 relative" data-id="nlbb5rbw" data-path="components/LoginForm.js">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-[#008C44] focus:border-[#008C44] sm:text-sm pr-10" data-id="jxegf8c71" data-path="components/LoginForm.js" />
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-300"
            onClick={() => setShowPassword(!showPassword)} data-id="bgz8ykb1n" data-path="components/LoginForm.js">

            <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} data-id="4kp1xrtsp" data-path="components/LoginForm.js"></i>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-end" data-id="wq4q104ns" data-path="components/LoginForm.js">
        <div className="text-sm" data-id="jdyvw4vm8" data-path="components/LoginForm.js">
          <button
            type="button"
            onClick={() => setForgotPassword(true)}
            className="font-medium text-[#008C44] hover:text-[#008C44]/80" data-id="3ptlphjdt" data-path="components/LoginForm.js">
            Forgot your password?
          </button>
        </div>
      </div>

      <div data-id="5a4xgyc8b" data-path="components/LoginForm.js">
        <button
          type="submit"
          disabled={loading}
          className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
          loading ? 'bg-[#008C44]/70 cursor-not-allowed' : 'bg-[#008C44] hover:bg-[#008C44]/90'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#008C44]`
          } data-id="spy04x2ia" data-path="components/LoginForm.js">
          {loading ?
          <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" data-id="794s9xhvj" data-path="components/LoginForm.js">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" data-id="e8yxce0ih" data-path="components/LoginForm.js"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" data-id="9480e0p19" data-path="components/LoginForm.js"></path>
              </svg>
              Signing in...
            </> :
          'Sign in'
          }
        </button>
      </div>
    </form>);
}