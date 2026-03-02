function LanguageSelector({ selectedLanguage, setSelectedLanguage }) {
  const [showLanguageMenu, setShowLanguageMenu] = React.useState(false);

  const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'am', name: 'Amharic', flag: '🇪🇹' },
  { code: 'or', name: 'Afaan Oromoo', flag: '🇪🇹' },
  { code: 'ti', name: 'Tigrigna', flag: '🇪🇹' },
  { code: 'so', name: 'Af-Somali', flag: '🇪🇹' },
  { code: 'aa', name: 'Afar', flag: '🇪🇹' },
  { code: 'fr', name: 'French', flag: '🇫🇷' }];


  const currentLanguage = languages.find((lang) => lang.code === selectedLanguage) || languages[0];

  return (
    <div className="relative" data-id="hmncmhfow" data-path="components/LanguageSelector.js">
      <button
        className="flex items-center space-x-2 bg-[#252525] w-full px-3 py-2 rounded-lg hover:bg-[#333] transition-colors focus:outline-none"
        onClick={() => setShowLanguageMenu(!showLanguageMenu)} data-id="72zdovkoq" data-path="components/LanguageSelector.js">

        <span className="text-lg" data-id="3hgjug3ay" data-path="components/LanguageSelector.js">{currentLanguage.flag}</span>
        <span className="text-white" data-id="2p2wz9mfi" data-path="components/LanguageSelector.js">{currentLanguage.name}</span>
        <i className={`fas fa-chevron-${showLanguageMenu ? 'up' : 'down'} text-gray-400 ml-auto`} data-id="75ke4x8qz" data-path="components/LanguageSelector.js"></i>
      </button>
      
      {showLanguageMenu &&
      <div className="absolute bottom-full mb-2 left-0 w-full bg-[#252525] rounded-lg shadow-lg border border-gray-700 py-1 z-10" data-id="ctgef2oro" data-path="components/LanguageSelector.js">
          {languages.map((language) =>
        <button
          key={language.code}
          className={`flex items-center space-x-2 w-full px-3 py-2 text-left hover:bg-[#333] transition-colors ${selectedLanguage === language.code ? 'bg-[#333]' : ''}`}
          onClick={() => {
            setSelectedLanguage(language.code);
            setShowLanguageMenu(false);
          }} data-id="s2c1yyuxn" data-path="components/LanguageSelector.js">

              <span className="text-lg" data-id="w902yqxs5" data-path="components/LanguageSelector.js">{language.flag}</span>
              <span className="text-white" data-id="r64sjjsyz" data-path="components/LanguageSelector.js">{language.name}</span>
              {selectedLanguage === language.code &&
          <i className="fas fa-check text-[#00E5FF] ml-auto" data-id="8ad3cmbh1" data-path="components/LanguageSelector.js"></i>
          }
            </button>
        )}
        </div>
      }
    </div>);

}