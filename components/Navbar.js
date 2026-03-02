function Navbar({ activeTab, setActiveTab }) {
  const navigate = ReactRouterDOM.useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [userName, setUserName] = React.useState('User');

  React.useEffect(() => {
    const getUserInfo = async () => {
      try {
        const { data, error } = await window.ezsite.apis.getUserInfo();
        if (error) return;

        if (data && data.Name) {
          setUserName(data.Name);
        } else if (data && data.Email) {
          setUserName(data.Email.split('@')[0]);
        }
      } catch (error) {
        console.error('Error fetching user info:', error);
      }
    };

    getUserInfo();
  }, []);

  const handleLogout = async () => {
    try {
      const { error } = await window.ezsite.apis.logout();
      if (error) {
        console.error('Logout error:', error);
        return;
      }
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#008C44] shadow-lg' : 'bg-[#008C44]'}`} data-id="q6pokak33" data-path="components/Navbar.js">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" data-id="p57ap2z0x" data-path="components/Navbar.js">
        <div className="flex justify-between items-center py-4" data-id="t3hppbvzz" data-path="components/Navbar.js">
          {/* Logo */}
          <div className="flex items-center" data-id="ii8iuuoe9" data-path="components/Navbar.js">
            <img src="./safaricom_log.png" alt="Safaricom Logo" className="h-10 w-auto mr-3" data-id="saf-logo-img" />
            <span className="text-2xl font-bold text-white" data-id="hi1t00njv" data-path="components/Navbar.js">Safaricom Feed Hub</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8" data-id="o8yiozfj7" data-path="components/Navbar.js">
            <div className="flex md:hidden" data-id="v1nhiijkn" data-path="components/Navbar.js">
              <button
                onClick={() => setActiveTab('dashboard')}
                className="text-white hover:text-white/80 transition-colors" data-id="ysyh6u7qy" data-path="components/Navbar.js">

                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('mediaSources')}
                className="text-white hover:text-white/80 transition-colors ml-4" data-id="22efzedbk" data-path="components/Navbar.js">

                Media Sources
              </button>
            </div>
            <div className="flex items-center" data-id="jxwko7lcv" data-path="components/Navbar.js">
              <button className="relative text-white hover:text-white/80 transition-colors" data-id="1j0wc7fcv" data-path="components/Navbar.js">
                <i className="fas fa-bell text-xl" data-id="t3d1tf7r6" data-path="components/Navbar.js"></i>
                <span className="absolute -top-1 -right-1 bg-[#E60000] rounded-full w-4 h-4 flex items-center justify-center text-xs" data-id="2blf5qmtv" data-path="components/Navbar.js">3</span>
              </button>
            </div>
            <div className="bg-[#007036] p-1 rounded-full flex items-center space-x-2 border border-[#00a34f]" data-id="zgra3lin3" data-path="components/Navbar.js">
              <img src="https://randomuser.me/api/portraits/women/32.jpg" alt="User" className="h-8 w-8 rounded-full" data-id="65g71zf2u" data-path="components/Navbar.js" />
              <span className="text-white pr-2" data-id="66unjm5zc" data-path="components/Navbar.js">{userName}</span>
              <button
                onClick={handleLogout}
                className="ml-2 text-white bg-[#E60000] hover:bg-[#cc0000] rounded-full p-1 transition duration-200"
                title="Logout" data-id="ralvnrgac" data-path="components/Navbar.js">

                <i className="fas fa-sign-out-alt" data-id="gfxs69shh" data-path="components/Navbar.js"></i>
              </button>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden" data-id="06udjp8ze" data-path="components/Navbar.js">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none" data-id="ay3k3y05l" data-path="components/Navbar.js">

              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`} data-id="hvd7gufv6" data-path="components/Navbar.js"></i>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen &&
        <div className="md:hidden bg-[#121212] rounded-b-lg shadow-xl animate-fade-in" data-id="v86pfu8nc" data-path="components/Navbar.js">
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3" data-id="ovz7ov4ik" data-path="components/Navbar.js">
              <button
              onClick={() => {
                setActiveTab('dashboard');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 text-white hover:bg-[#008C44]/20 rounded-md" data-id="qudq5dt1u" data-path="components/Navbar.js">

                <i className="fas fa-tachometer-alt mr-2" data-id="qlzy2nd1r" data-path="components/Navbar.js"></i> Dashboard
              </button>
              <button
              onClick={() => {
                setActiveTab('mediaSources');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 text-white hover:bg-[#008C44]/20 rounded-md" data-id="twgzoeohl" data-path="components/Navbar.js">

                <i className="fas fa-newspaper mr-2" data-id="8h23dnigj" data-path="components/Navbar.js"></i> Media Sources
              </button>
              <button
              onClick={() => {
                setActiveTab('sentiment');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 text-white hover:bg-[#008C44]/20 rounded-md" data-id="eepmbrrfp" data-path="components/Navbar.js">

                <i className="fas fa-chart-pie mr-2" data-id="avo2bx8wt" data-path="components/Navbar.js"></i> Sentiment Analysis
              </button>
              <button
              onClick={() => {
                setActiveTab('alerts');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 text-white hover:bg-[#008C44]/20 rounded-md" data-id="0vsb3jmyg" data-path="components/Navbar.js">

                <i className="fas fa-bell mr-2" data-id="fyojoa8u2" data-path="components/Navbar.js"></i> Alerts
              </button>
              <button
              onClick={() => {
                setActiveTab('reports');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 text-white hover:bg-[#008C44]/20 rounded-md" data-id="5rquqpw16" data-path="components/Navbar.js">

                <i className="fas fa-file-alt mr-2" data-id="jsxg9w58p" data-path="components/Navbar.js"></i> Reports
              </button>
              <button
              onClick={() => {
                setActiveTab('users');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 text-white hover:bg-[#008C44]/20 rounded-md" data-id="bxz5hwfpj" data-path="components/Navbar.js">

                <i className="fas fa-users mr-2" data-id="bjo33pr1y" data-path="components/Navbar.js"></i> User Management
              </button>
            </div>
          </div>
        }
      </div>
    </nav>);

}