function SignupForm() {
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [phoneNumber, setPhoneNumber] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  // MFA will be setup after first login
  const [passwordStrength, setPasswordStrength] = React.useState({
    score: 0,
    feedback: ''
  });

  // Password strength requirements
  const requirements = [
  { regex: /.{8,}/, text: "At least 8 characters" },
  { regex: /[A-Z]/, text: "At least one uppercase letter" },
  { regex: /[a-z]/, text: "At least one lowercase letter" },
  { regex: /[0-9]/, text: "At least one number" },
  { regex: /[^A-Za-z0-9]/, text: "At least one special character" }];


  // Check password strength
  React.useEffect(() => {
    if (password) {
      let score = 0;
      let feedback = [];

      // Calculate score based on requirements
      requirements.forEach((requirement) => {
        if (requirement.regex.test(password)) {
          score++;
        } else {
          feedback.push(requirement.text);
        }
      });

      // Set strength message based on score
      let strengthMessage = '';
      if (score === 0) strengthMessage = 'Very weak';else
      if (score <= 2) strengthMessage = 'Weak';else
      if (score <= 3) strengthMessage = 'Moderate';else
      if (score <= 4) strengthMessage = 'Strong';else
      strengthMessage = 'Very strong';

      setPasswordStrength({
        score,
        message: strengthMessage,
        feedback: feedback
      });
    } else {
      setPasswordStrength({
        score: 0,
        message: '',
        feedback: []
      });
    }
  }, [password]);

  const validateForm = () => {
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError('All required fields must be filled');
      return false;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }

    if (passwordStrength.score < 3) {
      setError('Please create a stronger password');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) return;

    try {
      setLoading(true);
      const { error } = await window.ezsite.apis.register({
        email: email,
        password: password
        // Note: Additional fields like firstName, lastName, etc. would be handled by your backend
        // In a real application, you might need to update the API or create a user profile
      });

      if (error) throw error;

      // TFA setup will be required after first login, not during registration
      setSuccess('Registration successful! You can now log in with your credentials.');
      setLoading(false);
    } catch (err) {
      setError(err.toString());
      setLoading(false);
    }
  };

  // Reset form after successful signup
  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setPhoneNumber('');
  };

  React.useEffect(() => {
    if (success) {
      resetForm();
    }
  }, [success]);

  // Render password strength indicator
  const renderPasswordStrength = () => {
    if (!password) return null;

    const getColorClass = () => {
      if (passwordStrength.score <= 1) return "bg-red-500";
      if (passwordStrength.score === 2) return "bg-yellow-500";
      if (passwordStrength.score === 3) return "bg-yellow-300";
      if (passwordStrength.score === 4) return "bg-green-400";
      return "bg-green-500";
    };

    return (
      <div className="mt-1" data-id="abpe1s3rl" data-path="components/SignupForm.js">
        <div className="flex items-center mb-1" data-id="pj9reo25d" data-path="components/SignupForm.js">
          <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden" data-id="4frhpilew" data-path="components/SignupForm.js">
            <div
              className={`h-full ${getColorClass()}`}
              style={{ width: `${passwordStrength.score / 5 * 100}%` }} data-id="y81lzfy7c" data-path="components/SignupForm.js">
            </div>
          </div>
          <span className="ml-2 text-xs text-gray-400" data-id="ku04lgdzv" data-path="components/SignupForm.js">{passwordStrength.message}</span>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-2" data-id="x14c2xwxu" data-path="components/SignupForm.js">
          {requirements.map((req, index) =>
          <div
            key={index}
            className={`text-xs px-2 py-1 rounded ${
            req.regex.test(password) ?
            'bg-green-900 text-green-300' :
            'bg-gray-700 text-gray-400'}`
            } data-id="rqfve9k8m" data-path="components/SignupForm.js">

              {req.regex.test(password) &&
            <i className="fas fa-check mr-1" data-id="l5n59d6hz" data-path="components/SignupForm.js"></i>
            }
              {req.text}
            </div>
          )}
        </div>
      </div>);

  };

  // MFA setup moved to post-first-login flow

  return (
    <form className="space-y-6" onSubmit={handleSubmit} data-id="hc2hun3f3" data-path="components/SignupForm.js">
      {error &&
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert" data-id="fuh1773ip" data-path="components/SignupForm.js">
          <span className="block sm:inline" data-id="q1fo0juhj" data-path="components/SignupForm.js">{error}</span>
        </div>
      }
      
      {success &&
      <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert" data-id="3q64a98wm" data-path="components/SignupForm.js">
          <span className="block sm:inline" data-id="4p1jea703" data-path="components/SignupForm.js">{success}</span>
        </div>
      }

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" data-id="36sf85iz1" data-path="components/SignupForm.js">
        <div data-id="lvi5g9llh" data-path="components/SignupForm.js">
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-300" data-id="eie9l1bju" data-path="components/SignupForm.js">
            First Name <span className="text-red-500" data-id="obtnohtr9" data-path="components/SignupForm.js">*</span>
          </label>
          <div className="mt-1" data-id="axd9axalw" data-path="components/SignupForm.js">
            <input
              id="firstName"
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-[#008C44] focus:border-[#008C44] sm:text-sm" data-id="mskxpweoc" data-path="components/SignupForm.js" />

          </div>
        </div>

        <div data-id="pxv0bj2yg" data-path="components/SignupForm.js">
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-300" data-id="aylhgmgcy" data-path="components/SignupForm.js">
            Last Name <span className="text-red-500" data-id="rs1z8v6w4" data-path="components/SignupForm.js">*</span>
          </label>
          <div className="mt-1" data-id="vogqxkoiq" data-path="components/SignupForm.js">
            <input
              id="lastName"
              name="lastName"
              type="text"
              autoComplete="family-name"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-[#008C44] focus:border-[#008C44] sm:text-sm" data-id="f71ja8vpk" data-path="components/SignupForm.js" />

          </div>
        </div>
      </div>

      <div data-id="l2cmpzwj3" data-path="components/SignupForm.js">
        <label htmlFor="email" className="block text-sm font-medium text-gray-300" data-id="ehueioplt" data-path="components/SignupForm.js">
          Email address <span className="text-red-500" data-id="gntuagmf9" data-path="components/SignupForm.js">*</span>
        </label>
        <div className="mt-1" data-id="lyugwvbx3" data-path="components/SignupForm.js">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-[#008C44] focus:border-[#008C44] sm:text-sm" data-id="5hd4gbh1s" data-path="components/SignupForm.js" />

        </div>
      </div>

      <div data-id="s77v29g3r" data-path="components/SignupForm.js">
        <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-300" data-id="u7n8opya6" data-path="components/SignupForm.js">
          Phone Number
        </label>
        <div className="mt-1" data-id="zvq84rk32" data-path="components/SignupForm.js">
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            autoComplete="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-[#008C44] focus:border-[#008C44] sm:text-sm" data-id="rq41yd5gv" data-path="components/SignupForm.js" />

        </div>
      </div>

      <div data-id="80m8hdz8w" data-path="components/SignupForm.js">
        <label htmlFor="password" className="block text-sm font-medium text-gray-300" data-id="x84k83w5j" data-path="components/SignupForm.js">
          Password <span className="text-red-500" data-id="rz3dpo7wz" data-path="components/SignupForm.js">*</span>
        </label>
        <div className="mt-1 relative" data-id="bsi8eoums" data-path="components/SignupForm.js">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-[#008C44] focus:border-[#008C44] sm:text-sm pr-10" data-id="794b0kwhi" data-path="components/SignupForm.js" />

          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-300"
            onClick={() => setShowPassword(!showPassword)} data-id="7f70fk6id" data-path="components/SignupForm.js">

            <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} data-id="j2phoj6be" data-path="components/SignupForm.js"></i>
          </button>
        </div>
        {renderPasswordStrength()}
      </div>

      <div data-id="nkowz1rni" data-path="components/SignupForm.js">
        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300" data-id="awpnym4xd" data-path="components/SignupForm.js">
          Confirm Password <span className="text-red-500" data-id="mhthxl1xy" data-path="components/SignupForm.js">*</span>
        </label>
        <div className="mt-1 relative" data-id="mnxqd9edv" data-path="components/SignupForm.js">
          <input
            id="confirmPassword"
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-[#008C44] focus:border-[#008C44] sm:text-sm pr-10" data-id="69ug50rfe" data-path="components/SignupForm.js" />

          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-300"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)} data-id="sagskp72l" data-path="components/SignupForm.js">

            <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`} data-id="7lkcfylnx" data-path="components/SignupForm.js"></i>
          </button>
        </div>
      </div>

      <div data-id="zpf751t2i" data-path="components/SignupForm.js">
        <button
          type="submit"
          disabled={loading}
          className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
          loading ? 'bg-[#008C44]/70 cursor-not-allowed' : 'bg-[#008C44] hover:bg-[#008C44]/90'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#008C44]`
          } data-id="alri4vuru" data-path="components/SignupForm.js">

          {loading ?
          <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" data-id="oopb28a7d" data-path="components/SignupForm.js">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" data-id="dnubuemie" data-path="components/SignupForm.js"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" data-id="2cgrft96b" data-path="components/SignupForm.js"></path>
              </svg>
              Creating Account...
            </> :

          'Sign up'
          }
        </button>
      </div>
    </form>);
}