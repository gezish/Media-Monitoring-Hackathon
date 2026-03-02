function MFASetup({ onComplete, onCancel, userId }) {
  // For first-time login flow, userId might be 'current', meaning we need to fetch the current user ID
  const [actualUserId, setActualUserId] = React.useState(userId);

  // If userId is 'current', fetch the current user's ID
  React.useEffect(() => {
    const getCurrentUserId = async () => {
      if (userId === 'current') {
        try {
          const { data, error } = await window.ezsite.apis.getUserInfo();
          if (error) throw error;
          if (data) {
            setActualUserId(data.ID);
          }
        } catch (err) {
          console.error('Error getting user info:', err);
          setError('Failed to get user information. Please try again.');
        }
      }
    };

    getCurrentUserId();
  }, [userId]);
  const [step, setStep] = React.useState(1); // 1: select method, 2: setup, 3: verify
  const [method, setMethod] = React.useState('app'); // 'app', 'sms', 'email'
  const [phoneNumber, setPhoneNumber] = React.useState('');
  const [verificationCode, setVerificationCode] = React.useState('');
  const [qrCode, setQrCode] = React.useState('');
  const [secret, setSecret] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');

  // Generate MFA credentials and save to database when setup is complete
  const generateMfaCredentials = async () => {
    // In a real app, this would make an API call to generate MFA credentials
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock response
      const mockSecret = 'ABCDEFGHIJKLMNOP';
      const mockQrCode = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=otpauth://totp/MediaMonitorApp:' + actualUserId + '?secret=' + mockSecret + '&issuer=MediaMonitorApp';

      setQrCode(mockQrCode);
      setSecret(mockSecret);
      setLoading(false);
      return { secret: mockSecret, qrCode: mockQrCode };
    } catch (err) {
      setError('Failed to generate MFA credentials. Please try again.');
      setLoading(false);
      throw err;
    }
  };

  // Mock function to simulate verifying an OTP code
  const verifyOtp = async (code) => {
    // In a real app, this would make an API call to verify the OTP
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock verification (in real app would be server-side)
      // For testing purposes, accept 000000 as a valid code
      // Or any other 6-digit code
      const isValid = code === '000000' || /^\d{6}$/.test(code);

      if (!isValid) {
        setError('Invalid verification code. Please try again.');
        setLoading(false);
        return false;
      }

      setLoading(false);
      // Save MFA settings to the database
      try {
        // Table ID for user_mfa is 3151
        const { error: saveError } = await window.ezsite.apis.tableCreate(3151, {
          user_id: actualUserId,
          mfa_type: method,
          mfa_secret: secret,
          phone_number: method === 'sms' ? phoneNumber : '',
          is_enabled: true,
          created_at: new Date().toISOString(),
          last_used: new Date().toISOString()
        });

        if (saveError) throw saveError;
        setSuccess('MFA setup successful!');
        return true;
      } catch (dbErr) {
        console.error('Failed to save MFA settings:', dbErr);
        setError('Failed to save MFA settings. Please try again.');
        return false;
      }
    } catch (err) {
      setError('Failed to verify code. Please try again.');
      setLoading(false);
      return false;
    }
  };

  const handleMethodSelect = async (selectedMethod) => {
    setMethod(selectedMethod);

    if (selectedMethod === 'app') {
      try {
        await generateMfaCredentials();
        setStep(2);
      } catch (err) {
        setError('Failed to set up authenticator. Please try again.');
      }
    } else if (selectedMethod === 'sms' || selectedMethod === 'email') {
      setStep(2);
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    setError('');

    // For quick testing, if code is 000000, accept it immediately
    if (verificationCode === '000000') {
      setSuccess('MFA setup successful!');
      // Save MFA settings to the database for 000000 code
      try {
        const { error: saveError } = await window.ezsite.apis.tableCreate(3151, {
          user_id: actualUserId,
          mfa_type: method,
          mfa_secret: secret || 'TESTSECRET000000',
          phone_number: method === 'sms' ? phoneNumber : '',
          is_enabled: true,
          created_at: new Date().toISOString(),
          last_used: new Date().toISOString()
        });

        if (saveError) throw saveError;

        setTimeout(() => {
          onComplete(method);
        }, 1500);
      } catch (dbErr) {
        console.error('Failed to save MFA settings:', dbErr);
        setError('Failed to save MFA settings. Please try again.');
      }
      return;
    }

    if (!verificationCode || verificationCode.length !== 6) {
      setError('Please enter a valid 6-digit verification code');
      return;
    }

    const verified = await verifyOtp(verificationCode);
    if (verified) {
      setTimeout(() => {
        onComplete(method);
      }, 1500);
    }
  };

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError('');

    if (method === 'sms' && !phoneNumber) {
      setError('Please enter a valid phone number');
      return;
    }

    setLoading(true);
    // Simulate sending code
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Reduced wait time
    setLoading(false);
    setSuccess(`Verification code sent to your ${method === 'sms' ? 'phone' : 'email'}. For testing, use 000000`);
    setStep(3);
  };

  const renderMethodSelection = () =>
  <div className="space-y-6" data-id="eab43vhh2" data-path="components/MFASetup.js">
      <h3 className="text-lg font-medium text-gray-200" data-id="qzi1wn9gr" data-path="components/MFASetup.js">Choose Authentication Method</h3>
      <p className="text-sm text-gray-400" data-id="0nzs8vume" data-path="components/MFASetup.js">
        Adding a second authentication method helps keep your account secure.
      </p>
      
      <div className="space-y-4" data-id="2whjo3wdw" data-path="components/MFASetup.js">
        <button
        onClick={() => handleMethodSelect('app')}
        className="w-full flex items-center justify-between p-4 bg-gray-700 hover:bg-gray-600 rounded-md transition" data-id="egzu1oju2" data-path="components/MFASetup.js">

          <div className="flex items-center" data-id="5c7zuf575" data-path="components/MFASetup.js">
            <i className="fas fa-mobile-alt text-xl text-blue-400 mr-3" data-id="lihuh2lkh" data-path="components/MFASetup.js"></i>
            <div className="text-left" data-id="6169rnsn2" data-path="components/MFASetup.js">
              <div className="font-medium text-white" data-id="9papdchph" data-path="components/MFASetup.js">Authenticator App</div>
              <div className="text-sm text-gray-400" data-id="q4d2iv4hl" data-path="components/MFASetup.js">Google Authenticator, Authy, or similar</div>
            </div>
          </div>
          <i className="fas fa-chevron-right text-gray-500" data-id="175fo0eog" data-path="components/MFASetup.js"></i>
        </button>
        
        <button
        onClick={() => handleMethodSelect('sms')}
        className="w-full flex items-center justify-between p-4 bg-gray-700 hover:bg-gray-600 rounded-md transition" data-id="2nzhmsi15" data-path="components/MFASetup.js">

          <div className="flex items-center" data-id="g2xgpw168" data-path="components/MFASetup.js">
            <i className="fas fa-sms text-xl text-green-400 mr-3" data-id="ffx7tgpji" data-path="components/MFASetup.js"></i>
            <div className="text-left" data-id="57i74lrl5" data-path="components/MFASetup.js">
              <div className="font-medium text-white" data-id="jxd6y669n" data-path="components/MFASetup.js">SMS Verification</div>
              <div className="text-sm text-gray-400" data-id="c1gqt0ncq" data-path="components/MFASetup.js">Receive codes via text message</div>
            </div>
          </div>
          <i className="fas fa-chevron-right text-gray-500" data-id="ucuigilla" data-path="components/MFASetup.js"></i>
        </button>
        
        <button
        onClick={() => handleMethodSelect('email')}
        className="w-full flex items-center justify-between p-4 bg-gray-700 hover:bg-gray-600 rounded-md transition" data-id="ulpnocs9o" data-path="components/MFASetup.js">

          <div className="flex items-center" data-id="ss18ybug7" data-path="components/MFASetup.js">
            <i className="fas fa-envelope text-xl text-yellow-400 mr-3" data-id="rfd0tld0i" data-path="components/MFASetup.js"></i>
            <div className="text-left" data-id="ucvk9ab7w" data-path="components/MFASetup.js">
              <div className="font-medium text-white" data-id="1yar6dp96" data-path="components/MFASetup.js">Email Verification</div>
              <div className="text-sm text-gray-400" data-id="9fhxz2ek1" data-path="components/MFASetup.js">Receive codes via email</div>
            </div>
          </div>
          <i className="fas fa-chevron-right text-gray-500" data-id="swfxchj6x" data-path="components/MFASetup.js"></i>
        </button>
      </div>
      
      <div className="pt-4" data-id="ts73c0g8m" data-path="components/MFASetup.js">
        <button
        onClick={onCancel}
        className="w-full px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800 border border-gray-600 rounded-md hover:bg-gray-700" data-id="z27bz9gua" data-path="components/MFASetup.js">

          Skip for now
        </button>
      </div>
    </div>;


  const renderAppSetup = () =>
  <div className="space-y-6" data-id="egassou6t" data-path="components/MFASetup.js">
      <div className="flex justify-between items-center" data-id="4oix35m54" data-path="components/MFASetup.js">
        <h3 className="text-lg font-medium text-gray-200" data-id="0z8fcqikz" data-path="components/MFASetup.js">Set Up Authenticator App</h3>
        <button
        onClick={() => setStep(1)}
        className="text-sm text-blue-400 hover:text-blue-300" data-id="x7tzxxguw" data-path="components/MFASetup.js">

          Back
        </button>
      </div>
      
      <ol className="list-decimal list-inside space-y-4 text-sm text-gray-300" data-id="u3jqi0wxu" data-path="components/MFASetup.js">
        <li data-id="8t4qkas2t" data-path="components/MFASetup.js">Install an authenticator app like Google Authenticator or Authy</li>
        <li data-id="sf40y0pci" data-path="components/MFASetup.js">Scan the QR code with your authenticator app</li>
        <li data-id="xitkhcjbi" data-path="components/MFASetup.js">Enter the 6-digit code from your app (for testing, use 000000)</li>
      </ol>
      
      {loading ?
    <div className="flex justify-center my-6" data-id="mz7ov7wl5" data-path="components/MFASetup.js">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" data-id="t8zzp9s9j" data-path="components/MFASetup.js"></div>
        </div> :

    <div className="flex flex-col items-center space-y-4" data-id="w8074c9c1" data-path="components/MFASetup.js">
          {qrCode &&
      <div className="p-2 bg-white rounded-md" data-id="r0sejbsek" data-path="components/MFASetup.js">
              <img src={qrCode} alt="QR Code" className="w-48 h-48" data-id="596aq0kdq" data-path="components/MFASetup.js" />
            </div>
      }
          
          {secret &&
      <div className="text-center" data-id="uxswx7qtw" data-path="components/MFASetup.js">
              <p className="text-sm text-gray-400" data-id="daw4ji0il" data-path="components/MFASetup.js">Or enter this code manually:</p>
              <p className="font-mono text-lg tracking-wide bg-gray-700 px-4 py-2 rounded mt-1" data-id="9hw5i7g1e" data-path="components/MFASetup.js">
                {secret.match(/.{1,4}/g).join(' ')}
              </p>
            </div>
      }
        </div>
    }
      
      <form onSubmit={handleVerifySubmit} className="space-y-4" data-id="mub6qszpw" data-path="components/MFASetup.js">
        <div data-id="1758ndntn" data-path="components/MFASetup.js">
          <label htmlFor="verificationCode" className="block text-sm font-medium text-gray-300" data-id="5ij8iiav0" data-path="components/MFASetup.js">
            Verification Code
          </label>
          <div className="mt-1" data-id="gbhktipai" data-path="components/MFASetup.js">
            <input
            id="verificationCode"
            name="verificationCode"
            type="text"
            maxLength="6"
            pattern="[0-9]{6}"
            placeholder="For testing, use 000000"
            required
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').substring(0, 6))}
            className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" data-id="pfdu832zo" data-path="components/MFASetup.js" />

          </div>
        </div>
        
        {error &&
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert" data-id="0gilw99pb" data-path="components/MFASetup.js">
            <span className="block sm:inline" data-id="dkwz137gn" data-path="components/MFASetup.js">{error}</span>
          </div>
      }
        
        {success &&
      <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert" data-id="uhtu9uvjb" data-path="components/MFASetup.js">
            <span className="block sm:inline" data-id="p5u3hsypd" data-path="components/MFASetup.js">{success}</span>
          </div>
      }
        
        <button
        type="submit"
        disabled={loading || verificationCode.length !== 6}
        className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
        loading || verificationCode.length !== 6 ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`
        } data-id="f3gp748d2" data-path="components/MFASetup.js">

          {loading ?
        <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" data-id="egzqp6kbl" data-path="components/MFASetup.js">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" data-id="n9vl2weep" data-path="components/MFASetup.js"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" data-id="zy38gecqy" data-path="components/MFASetup.js"></path>
              </svg>
              Verifying...
            </> :

        'Verify & Enable'
        }
        </button>
      </form>
    </div>;


  const renderSmsOrEmailSetup = () =>
  <div className="space-y-6" data-id="dm6l5rsus" data-path="components/MFASetup.js">
      <div className="flex justify-between items-center" data-id="ot8rpsius" data-path="components/MFASetup.js">
        <h3 className="text-lg font-medium text-gray-200" data-id="nom0dpc5r" data-path="components/MFASetup.js">
          {method === 'sms' ? 'Set Up SMS Verification' : 'Set Up Email Verification'}
        </h3>
        <button
        onClick={() => setStep(1)}
        className="text-sm text-blue-400 hover:text-blue-300" data-id="p7pfcqok3" data-path="components/MFASetup.js">

          Back
        </button>
      </div>
      
      <p className="text-sm text-gray-400" data-id="dxc8iljre" data-path="components/MFASetup.js">
        {method === 'sms' ?
      "We'll send a verification code to your phone number each time you sign in." :
      "We'll send a verification code to your email address each time you sign in."}
      </p>
      
      <form onSubmit={handleSendCode} className="space-y-4" data-id="qlfoe9agr" data-path="components/MFASetup.js">
        {method === 'sms' &&
      <div data-id="p9hhi8vu1" data-path="components/MFASetup.js">
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-300" data-id="97h4l8g2z" data-path="components/MFASetup.js">
              Phone Number
            </label>
            <div className="mt-1" data-id="ni17c66i7" data-path="components/MFASetup.js">
              <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            placeholder="+1 (555) 123-4567"
            required
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" data-id="llcaynedd" data-path="components/MFASetup.js" />

            </div>
          </div>
      }
        
        {error &&
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert" data-id="9a3iuyg6v" data-path="components/MFASetup.js">
            <span className="block sm:inline" data-id="rjen6t079" data-path="components/MFASetup.js">{error}</span>
          </div>
      }
        
        <button
        type="submit"
        disabled={loading || method === 'sms' && !phoneNumber}
        className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
        loading || method === 'sms' && !phoneNumber ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`
        } data-id="sy9p6dlb8" data-path="components/MFASetup.js">

          {loading ?
        <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" data-id="9ycq9tdcr" data-path="components/MFASetup.js">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" data-id="1rkgtqdvt" data-path="components/MFASetup.js"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" data-id="e3qjer6ah" data-path="components/MFASetup.js"></path>
              </svg>
              Sending...
            </> :

        'Send Verification Code'
        }
        </button>
      </form>
    </div>;


  const renderVerifyCode = () =>
  <div className="space-y-6" data-id="lqgxcj7xu" data-path="components/MFASetup.js">
      <div className="flex justify-between items-center" data-id="w7v4tukhm" data-path="components/MFASetup.js">
        <h3 className="text-lg font-medium text-gray-200" data-id="iblfjpmur" data-path="components/MFASetup.js">Verify Your Code</h3>
        <button
        onClick={() => setStep(2)}
        className="text-sm text-blue-400 hover:text-blue-300" data-id="ugicqz7z0" data-path="components/MFASetup.js">

          Back
        </button>
      </div>
      
      {success &&
    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert" data-id="l32vxig1w" data-path="components/MFASetup.js">
          <span className="block sm:inline" data-id="ppolhsdzy" data-path="components/MFASetup.js">{success}</span>
        </div>
    }
      
      <p className="text-sm text-gray-400" data-id="jigv5fj2j" data-path="components/MFASetup.js">
        {`Enter the 6-digit verification code we sent to your ${method === 'sms' ? 'phone' : 'email'}. For testing, use 000000.`}
      </p>
      
      <form onSubmit={handleVerifySubmit} className="space-y-4" data-id="7tl20cgso" data-path="components/MFASetup.js">
        <div data-id="7jk6nkuww" data-path="components/MFASetup.js">
          <label htmlFor="verificationCode" className="block text-sm font-medium text-gray-300" data-id="wuyvk9ttk" data-path="components/MFASetup.js">
            Verification Code
          </label>
          <div className="mt-1" data-id="tg8lzpw1w" data-path="components/MFASetup.js">
            <input
            id="verificationCode"
            name="verificationCode"
            type="text"
            maxLength="6"
            pattern="[0-9]{6}"
            placeholder="For testing, use 000000"
            required
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').substring(0, 6))}
            className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" data-id="bcsifa5gx" data-path="components/MFASetup.js" />

          </div>
        </div>
        
        {error &&
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert" data-id="lg3o81b7j" data-path="components/MFASetup.js">
            <span className="block sm:inline" data-id="1t5esagxx" data-path="components/MFASetup.js">{error}</span>
          </div>
      }
        
        <button
        type="submit"
        disabled={loading || verificationCode.length !== 6}
        className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
        loading || verificationCode.length !== 6 ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`
        } data-id="2pwet4owx" data-path="components/MFASetup.js">

          {loading ?
        <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" data-id="eq28hzzt4" data-path="components/MFASetup.js">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" data-id="j4xgm9fuh" data-path="components/MFASetup.js"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" data-id="ffh5nzbj1" data-path="components/MFASetup.js"></path>
              </svg>
              Verifying...
            </> :

        'Verify & Enable'
        }
        </button>
      </form>
    </div>;


  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg" data-id="pcmm2tp2r" data-path="components/MFASetup.js">
      {step === 1 && renderMethodSelection()}
      {step === 2 && (method === 'app' ? renderAppSetup() : renderSmsOrEmailSetup())}
      {step === 3 && renderVerifyCode()}
    </div>);

}