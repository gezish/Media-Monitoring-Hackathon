function MediaSources({ selectedLanguage }) {
  const [view, setView] = React.useState('list'); // 'list', 'register', 'edit', 'analytics', 'batch', 'export'
  const [activeTab, setActiveTab] = React.useState('all');
  const [selectedSource, setSelectedSource] = React.useState(null); // For analytics view
  const [searchTerm, setSearchTerm] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [successMessage, setSuccessMessage] = React.useState('');
  const [editingSource, setEditingSource] = React.useState(null);

  // Form state for registering data sources
  const [formData, setFormData] = React.useState({
    name: '',
    source_type: 'Social Media',
    api_key: '',
    connection_details: '',
    is_active: true,
    logo: null
  });

  // Media sources from database
  const [mediaSources, setMediaSources] = React.useState([]);

  // Sample media items for the tracking view (existing data)
  const [mediaItems, setMediaItems] = React.useState([

  {
    id: 1,
    type: 'social',
    platform: 'Twitter',
    source: '@EthioNewsUpdate',
    title: 'Safaricom Ethiopia expands coverage to 25 new cities #telecommunications',
    content: 'Breaking: Safaricom Ethiopia announces major network expansion, bringing coverage to 25 additional cities across the country. This move significantly increases their footprint in the growing Ethiopian telecom market.',
    date: '2023-06-12T09:45:00',
    sentiment: 'positive',
    reach: 15800,
    engagement: 742,
    language: 'en',
    url: '#'
  },
  {
    id: 2,
    type: 'news',
    platform: 'Addis Standard',
    source: 'Technology Reporter',
    title: 'Safaricom Ethiopia reports strong Q2 growth despite challenges',
    content: 'Safaricom Ethiopia has reported a 28% growth in subscriber numbers for Q2 2023, despite facing challenges in parts of the country. The company attributes the growth to their aggressive network expansion and competitive pricing strategy.',
    date: '2023-06-10T14:30:00',
    sentiment: 'positive',
    reach: 45000,
    engagement: 1200,
    language: 'en',
    url: '#'
  },
  {
    id: 3,
    type: 'tv',
    platform: 'EBC',
    source: 'Evening News',
    title: 'Customer complaints about Safaricom services addressed in press conference',
    content: 'Representatives from Safaricom Ethiopia held a press conference today to address growing customer complaints about service disruptions in the northern regions. The company acknowledged the issues and outlined a plan to improve infrastructure over the next three months.',
    date: '2023-06-09T19:15:00',
    sentiment: 'negative',
    reach: 180000,
    engagement: 0,
    language: 'am',
    url: '#'
  },
  {
    id: 4,
    type: 'radio',
    platform: 'Fana Broadcasting',
    source: 'Morning Business Report',
    title: 'Interview with Safaricom Ethiopia CEO on expansion plans',
    content: 'In an exclusive interview with our business correspondent, the CEO of Safaricom Ethiopia discussed the company\'s ambitious plans for market expansion and their commitment to investing in local talent and infrastructure.',
    date: '2023-06-08T08:20:00',
    sentiment: 'neutral',
    reach: 75000,
    engagement: 0,
    language: 'or',
    url: '#'
  },
  {
    id: 5,
    type: 'social',
    platform: 'Facebook',
    source: 'Tech Ethiopia Group',
    title: 'Discussion: Is Safaricom Ethiopia delivering on its promises?',
    content: 'Mixed reactions in this growing thread about Safaricom Ethiopia\'s service quality. Many users report satisfaction with the data speeds but concerns about pricing compared to Ethio Telecom persist.',
    date: '2023-06-07T16:45:00',
    sentiment: 'neutral',
    reach: 12300,
    engagement: 523,
    language: 'en',
    url: '#'
  },
  {
    id: 6,
    type: 'news',
    platform: 'The Reporter Ethiopia',
    source: 'Business Desk',
    title: 'Safaricom Ethiopia introduces new business packages targeting SMEs',
    content: 'Safaricom Ethiopia has unveiled a new suite of business connectivity solutions specifically designed for small and medium enterprises. The packages include dedicated internet, cloud services, and specialized customer support.',
    date: '2023-06-05T11:30:00',
    sentiment: 'positive',
    reach: 38000,
    engagement: 950,
    language: 'en',
    url: '#'
  },
  {
    id: 7,
    type: 'social',
    platform: 'Telegram',
    source: 'Ethiopian Tech Channel',
    title: 'Safaricom network issues reported in Addis Ababa',
    content: 'Multiple users reporting connectivity issues with Safaricom network in several parts of Addis Ababa since this morning. No official statement from the company yet. #SafaricomEthiopia #NetworkDown',
    date: '2023-06-04T10:15:00',
    sentiment: 'negative',
    reach: 9500,
    engagement: 312,
    language: 'am',
    url: '#'
  }]
  );

  const [filters, setFilters] = React.useState({
    dateRange: 'week',
    sentiment: 'all',
    language: 'all',
    sortBy: 'date'
  });

  // State for feedback and replies
  const [feedbacks, setFeedbacks] = React.useState([]);
  const [feedbackInput, setFeedbackInput] = React.useState('');
  const [replyInputs, setReplyInputs] = React.useState({});
  const [showRepliesFor, setShowRepliesFor] = React.useState({});
  const [replyToItem, setReplyToItem] = React.useState(null);
  const [loadingFeedback, setLoadingFeedback] = React.useState(false);

  // Fetch media sources from database
  const fetchMediaSources = async () => {
    setLoading(true);
    try {
      const { data, error } = await window.ezsite.apis.tablePage(1908, {
        PageNo: 1,
        PageSize: 100,
        OrderByField: "ID",
        IsAsc: false
      });

      if (error) throw error;
      setMediaSources(data.List || []);
    } catch (err) {
      console.error('Error fetching media sources:', err);
      setError('Failed to load media sources. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Create new media source
  const registerMediaSource = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let logoId = null;

      // Upload logo if provided
      if (formData.logo) {
        const { data: fileId, error: uploadError } = await window.ezsite.apis.upload({
          filename: formData.logo.name,
          file: formData.logo
        });

        if (uploadError) throw uploadError;
        logoId = fileId;
      }

      // Get current user info for user_id
      const { data: userData, error: userError } = await window.ezsite.apis.getUserInfo();
      if (userError) throw userError;

      // Create the media source
      const { error: createError } = await window.ezsite.apis.tableCreate(1908, {
        name: formData.name,
        source_type: formData.source_type,
        api_key: formData.api_key,
        connection_details: formData.connection_details,
        is_active: formData.is_active,
        logo: logoId ? logoId.toString() : "",
        user_id: userData.ID.toString()
      });

      if (createError) throw createError;

      setSuccessMessage('Media source registered successfully!');

      // Reset form
      setFormData({
        name: '',
        source_type: 'Social Media',
        api_key: '',
        connection_details: '',
        is_active: true,
        logo: null
      });

      // Refresh list and switch view
      fetchMediaSources();
      setTimeout(() => {
        setView('list');
        setSuccessMessage('');
      }, 2000);

    } catch (err) {
      console.error('Error registering media source:', err);
      setError(err.toString());
    } finally {
      setLoading(false);
    }
  };

  // Update media source
  const updateMediaSource = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let logoId = editingSource.logo;

      // Upload logo if provided and changed
      if (formData.logo && typeof formData.logo !== 'string') {
        const { data: fileId, error: uploadError } = await window.ezsite.apis.upload({
          filename: formData.logo.name,
          file: formData.logo
        });

        if (uploadError) throw uploadError;
        logoId = fileId;
      }

      // Update the media source
      const { error: updateError } = await window.ezsite.apis.tableUpdate(1908, {
        ID: editingSource.ID,
        name: formData.name,
        source_type: formData.source_type,
        api_key: formData.api_key,
        connection_details: formData.connection_details,
        is_active: formData.is_active,
        logo: logoId ? logoId.toString() : "",
        user_id: editingSource.user_id
      });

      if (updateError) throw updateError;

      setSuccessMessage('Media source updated successfully!');

      // Refresh list and switch view
      fetchMediaSources();
      setTimeout(() => {
        setView('list');
        setSuccessMessage('');
        setEditingSource(null);
      }, 2000);

    } catch (err) {
      console.error('Error updating media source:', err);
      setError(err.toString());
    } finally {
      setLoading(false);
    }
  };

  // Delete media source state management
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [sourceToDelete, setSourceToDelete] = React.useState(null);

  // Function to confirm delete
  const confirmDelete = (source) => {
    setSourceToDelete(source);
    setShowDeleteModal(true);
  };

  // Delete media source
  const deleteMediaSource = async () => {
    if (!sourceToDelete) return;

    setLoading(true);
    try {
      const { error } = await window.ezsite.apis.tableDelete(1908, { ID: sourceToDelete.ID });
      if (error) throw error;

      setSuccessMessage('Media source deleted successfully!');
      fetchMediaSources();
      setTimeout(() => {
        setSuccessMessage('');
      }, 2000);
    } catch (err) {
      console.error('Error deleting media source:', err);
      setError('Failed to delete media source: ' + err);
    } finally {
      setLoading(false);
      setShowDeleteModal(false);
      setSourceToDelete(null);
    }
  };

  // Cancel delete
  const cancelDelete = () => {
    setShowDeleteModal(false);
    setSourceToDelete(null);
  };

  // Handle file change for logo
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        logo: file
      });
    }
  };

  // Edit media source
  const handleEdit = (source) => {
    setEditingSource(source);
    setFormData({
      name: source.name,
      source_type: source.source_type,
      api_key: source.api_key,
      connection_details: source.connection_details,
      is_active: source.is_active,
      logo: source.logo
    });
    setView('edit');
  };

  // View analytics for a specific source
  const viewAnalytics = (source) => {
    setSelectedSource(source);
    setView('analytics');
  };

  // Open batch operations view
  const openBatchOperations = () => {
    setView('batch');
  };

  // Open export view
  const openExportView = () => {
    setView('export');
  };

  // Handle completion of batch operations
  const handleBatchComplete = () => {
    fetchMediaSources();
  };

  // Fetch feedbacks from database
  const fetchFeedbacks = async () => {
    setLoadingFeedback(true);
    try {
      const { data, error } = await window.ezsite.apis.tablePage(2934, {
        PageNo: 1,
        PageSize: 100,
        OrderByField: "created_at",
        IsAsc: false
      });

      if (error) throw error;
      setFeedbacks(data.List || []);
    } catch (err) {
      console.error('Error fetching feedbacks:', err);
      setError('Failed to load feedbacks. Please try again.');
    } finally {
      setLoadingFeedback(false);
    }
  };

  // Add new feedback
  const addFeedback = async (e) => {
    e.preventDefault();
    if (!feedbackInput.trim()) return;
    setLoadingFeedback(true);

    try {
      // Get user info
      const { data: userData, error: userError } = await window.ezsite.apis.getUserInfo();
      if (userError) throw userError;

      const newFeedback = {
        content: feedbackInput.trim(),
        user_id: userData.ID.toString(),
        media_source_id: 0, // Default value if not tied to specific source
        parent_id: 0, // It's a root feedback, not a reply
        created_at: new Date().toISOString(),
        is_reply: false,
        source_channel: 'internal' // Default for direct website feedback
      };

      const { error } = await window.ezsite.apis.tableCreate(2934, newFeedback);
      if (error) throw error;

      // Reset input and refresh feedbacks
      setFeedbackInput('');
      fetchFeedbacks();
    } catch (err) {
      console.error('Error adding feedback:', err);
      setError('Failed to add feedback: ' + err);
    } finally {
      setLoadingFeedback(false);
    }
  };

  // Add reply to feedback
  const addReply = async (feedbackId) => {
    const replyContent = replyInputs[feedbackId];
    if (!replyContent || !replyContent.trim()) return;
    setLoadingFeedback(true);

    try {
      // Get user info
      const { data: userData, error: userError } = await window.ezsite.apis.getUserInfo();
      if (userError) throw userError;

      // Get the parent feedback to determine its channel
      const parentFeedback = feedbacks.find((f) => f.ID === feedbackId);
      if (!parentFeedback) throw new Error('Parent feedback not found');

      // Use the same channel as the original feedback
      const sourceChannel = parentFeedback.source_channel || 'internal';
      const mediaSourceId = parentFeedback.media_source_id || 0;

      const newReply = {
        content: replyContent.trim(),
        user_id: userData.ID.toString(),
        media_source_id: mediaSourceId,
        parent_id: feedbackId, // Set parent_id to the feedback this is replying to
        created_at: new Date().toISOString(),
        is_reply: true,
        source_channel: sourceChannel // Use the same channel as the original feedback
      };

      const { error } = await window.ezsite.apis.tableCreate(2934, newReply);
      if (error) throw error;

      // If this is a reply to an external channel post, post back to that channel
      if (sourceChannel !== 'internal') {
        console.log(`Posting reply to ${sourceChannel} platform...`);
        // In a real implementation, we would integrate with the respective channel's API
        // For example: post a comment reply on Facebook, Twitter, etc.
        // This would require channel-specific API integration code
      }

      // Reset input and refresh feedbacks
      setReplyInputs((prev) => ({
        ...prev,
        [feedbackId]: ''
      }));
      setReplyToItem(null);
      fetchFeedbacks();
    } catch (err) {
      console.error('Error adding reply:', err);
      setError('Failed to add reply: ' + err);
    } finally {
      setLoadingFeedback(false);
    }
  };

  // Toggle show/hide replies
  const toggleReplies = (feedbackId) => {
    setShowRepliesFor((prev) => ({
      ...prev,
      [feedbackId]: !prev[feedbackId]
    }));
  };

  // Toggle reply form
  const toggleReplyForm = (feedbackId) => {
    setReplyToItem(replyToItem === feedbackId ? null : feedbackId);
  };

  // Handle reply input change
  const handleReplyInputChange = (feedbackId, value) => {
    setReplyInputs((prev) => ({
      ...prev,
      [feedbackId]: value
    }));
  };

  // Initialize by fetching media sources and feedbacks
  React.useEffect(() => {
    fetchMediaSources();
    fetchFeedbacks();
  }, []);

  // Filter media items based on active tab, search term, and filters
  const filteredMediaItems = React.useMemo(() => {
    return mediaItems.filter((item) => {
      // Filter by media type
      if (activeTab !== 'all' && item.type !== activeTab) {
        return false;
      }

      // Filter by search term
      if (searchTerm && !item.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !item.content.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      // Filter by sentiment
      if (filters.sentiment !== 'all' && item.sentiment !== filters.sentiment) {
        return false;
      }

      // Filter by language
      if (filters.language !== 'all' && item.language !== filters.language) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      // Sort by selected option
      if (filters.sortBy === 'date') {
        return new Date(b.date) - new Date(a.date);
      } else if (filters.sortBy === 'reach') {
        return b.reach - a.reach;
      } else if (filters.sortBy === 'engagement') {
        return b.engagement - a.engagement;
      }
      return 0;
    });
  }, [mediaItems, activeTab, searchTerm, filters]);

  const getMediaTypeIcon = (type) => {
    switch (type) {
      case 'social':return 'fa-hashtag';
      case 'news':return 'fa-newspaper';
      case 'tv':return 'fa-tv';
      case 'radio':return 'fa-broadcast-tower';
      default:return 'fa-globe';
    }
  };

  const getMediaTypeColor = (type) => {
    switch (type) {
      case 'social':return 'bg-[#008C44]/20 text-[#008C44]';
      case 'news':return 'bg-[#E60000]/20 text-[#E60000]';
      case 'tv':return 'bg-[#008C44]/20 text-[#008C44]';
      case 'radio':return 'bg-amber-500/20 text-amber-500';
      default:return 'bg-gray-500/20 text-gray-500';
    }
  };

  const getSentimentBadge = (sentiment) => {
    switch (sentiment) {
      case 'positive':return 'bg-green-500/20 text-green-500';
      case 'negative':return 'bg-red-500/20 text-red-500';
      default:return 'bg-yellow-500/20 text-yellow-500';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive':return 'fa-smile';
      case 'negative':return 'fa-frown';
      default:return 'fa-meh';
    }
  };

  const getLanguageName = (code) => {
    const languages = {
      'en': 'English',
      'am': 'Amharic',
      'or': 'Afaan Oromoo',
      'ti': 'Tigrigna',
      'so': 'Af-Somali',
      'aa': 'Afar',
      'fr': 'French'
    };
    return languages[code] || code;
  };

  // Get appropriate icon for social media channel
  const getChannelIcon = (channel) => {
    switch (channel?.toLowerCase()) {
      case 'facebook':return 'facebook-f';
      case 'twitter':return 'twitter';
      case 'instagram':return 'instagram';
      case 'linkedin':return 'linkedin-in';
      case 'youtube':return 'youtube';
      case 'telegram':return 'telegram';
      case 'whatsapp':return 'whatsapp';
      default:return 'comment';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const sourceTypeOptions = [
  'Social Media',
  'News Website',
  'TV Channel',
  'Radio Station',
  'Blog',
  'Forum',
  'Government Website',
  'Other'];


  // Render source registration form
  const renderSourceForm = () => {
    return (
      <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="s5q8sdjrt" data-path="components/MediaSources.js">
        <h2 className="text-2xl font-bold text-white mb-6" data-id="wv1fvfohj" data-path="components/MediaSources.js">
          {view === 'edit' ? 'Edit Media Source' : 'Register New Media Source'}
        </h2>
        
        {error &&
        <div className="mb-4 p-3 bg-red-900/30 border border-red-500 rounded-lg text-red-200" data-id="1wfsh16q7" data-path="components/MediaSources.js">
            <i className="fas fa-exclamation-circle mr-2" data-id="5q4pv89r7" data-path="components/MediaSources.js"></i>
            {error}
          </div>
        }
        
        {successMessage &&
        <div className="mb-4 p-3 bg-green-900/30 border border-green-500 rounded-lg text-green-200" data-id="ay7gwmi9c" data-path="components/MediaSources.js">
            <i className="fas fa-check-circle mr-2" data-id="auhe7mjdm" data-path="components/MediaSources.js"></i>
            {successMessage}
          </div>
        }
        
        <form onSubmit={view === 'edit' ? updateMediaSource : registerMediaSource} data-id="fsdw43kcm" data-path="components/MediaSources.js">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6" data-id="ehtfqugdd" data-path="components/MediaSources.js">
            <div className="space-y-4" data-id="ksxk4zx7g" data-path="components/MediaSources.js">
              <div data-id="vaz5d6xfj" data-path="components/MediaSources.js">
                <label className="block text-gray-400 mb-2" data-id="h6j3kep5g" data-path="components/MediaSources.js">Source Name*</label>
                <input
                  type="text"
                  className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#008C44]"
                  placeholder="e.g., Facebook, CNN, BBC"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required data-id="3ezrj3rfl" data-path="components/MediaSources.js" />

              </div>
              
              <div data-id="pf6dwpdi5" data-path="components/MediaSources.js">
                <label className="block text-gray-400 mb-2" data-id="s7m0mjx1z" data-path="components/MediaSources.js">Source Type*</label>
                <select
                  className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#008C44]"
                  value={formData.source_type}
                  onChange={(e) => setFormData({ ...formData, source_type: e.target.value })}
                  required data-id="wfzyf1qym" data-path="components/MediaSources.js">

                  {sourceTypeOptions.map((type) =>
                  <option key={type} value={type} data-id="imhxti3mf" data-path="components/MediaSources.js">{type}</option>
                  )}
                </select>
              </div>
              
              <div data-id="ehay0amwd" data-path="components/MediaSources.js">
                <label className="block text-gray-400 mb-2" data-id="kolrhxwba" data-path="components/MediaSources.js">API Key (if applicable)</label>
                <input
                  type="text"
                  className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#008C44]"
                  placeholder="API key for accessing this source"
                  value={formData.api_key}
                  onChange={(e) => setFormData({ ...formData, api_key: e.target.value })} data-id="bfjehiwmy" data-path="components/MediaSources.js" />

              </div>
            </div>
            
            <div className="space-y-4" data-id="xi3g7w43l" data-path="components/MediaSources.js">
              <div data-id="urd85e9ji" data-path="components/MediaSources.js">
                <label className="block text-gray-400 mb-2" data-id="bywtyaj88" data-path="components/MediaSources.js">Connection Details</label>
                <textarea
                  className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#008C44] min-h-[100px]"
                  placeholder="Additional details needed for connecting to this source"
                  value={formData.connection_details}
                  onChange={(e) => setFormData({ ...formData, connection_details: e.target.value })} data-id="twqlkjx7c" data-path="components/MediaSources.js">
                </textarea>
              </div>
              
              <div data-id="az1stg6y3" data-path="components/MediaSources.js">
                <label className="block text-gray-400 mb-2" data-id="uw7jlkgjr" data-path="components/MediaSources.js">Source Logo</label>
                <input
                  type="file"
                  accept="image/*"
                  className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#008C44]"
                  onChange={handleFileChange} data-id="xk1d4avv2" data-path="components/MediaSources.js" />

                {formData.logo && typeof formData.logo === 'string' && formData.logo !== "" &&
                <div className="mt-3 flex flex-col items-center" data-id="io2bij0xm" data-path="components/MediaSources.js">
                    <div className="w-20 h-20 rounded-md bg-gray-700 flex items-center justify-center overflow-hidden border border-gray-600 mb-2" data-id="60emkt004" data-path="components/MediaSources.js">
                      <img
                      src={`https://placekitten.com/100/100?image=${parseInt(formData.logo) % 16}`}
                      alt="Logo preview"
                      className="max-w-full max-h-full object-contain" data-id="kpyc89qxl" data-path="components/MediaSources.js" />

                    </div>
                    <div className="text-gray-400 text-sm" data-id="cv53kbct3" data-path="components/MediaSources.js">
                      <span data-id="ayhrch7lf" data-path="components/MediaSources.js">Current logo ID: </span>
                      <span className="text-[#008C44]" data-id="xz03ofa3g" data-path="components/MediaSources.js">{formData.logo}</span>
                    </div>
                  </div>
                }
                
                {formData.logo && typeof formData.logo !== 'string' &&
                <div className="mt-3 flex flex-col items-center" data-id="x6xwqrg21" data-path="components/MediaSources.js">
                    <div className="w-20 h-20 rounded-md bg-gray-700 flex items-center justify-center overflow-hidden border border-gray-600 mb-2" data-id="wrz0l9fog" data-path="components/MediaSources.js">
                      <img
                      src={URL.createObjectURL(formData.logo)}
                      alt="Logo preview"
                      className="max-w-full max-h-full object-contain" data-id="j8aogkl0d" data-path="components/MediaSources.js" />

                    </div>
                    <div className="text-gray-400 text-sm" data-id="947uzpyw1" data-path="components/MediaSources.js">
                      <span data-id="qy1zunajr" data-path="components/MediaSources.js">Selected file: </span>
                      <span className="text-[#008C44]" data-id="zqi9iwvr5" data-path="components/MediaSources.js">{formData.logo.name}</span>
                    </div>
                  </div>
                }
              </div>
              
              <div className="flex items-center mt-4" data-id="spek2f1w7" data-path="components/MediaSources.js">
                <label className="relative inline-flex items-center cursor-pointer" data-id="zhj2yobt1" data-path="components/MediaSources.js">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })} data-id="pwh8c4rb7" data-path="components/MediaSources.js" />

                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#008C44]" data-id="8vb58nite" data-path="components/MediaSources.js"></div>
                  <span className="ml-3 text-gray-300" data-id="9nmswcb5e" data-path="components/MediaSources.js">Active</span>
                </label>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end space-x-3" data-id="2v00g1xio" data-path="components/MediaSources.js">
            <button
              type="button"
              className="px-6 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-700"
              onClick={() => {
                setView('list');
                setError(null);
                setSuccessMessage('');
                if (view === 'edit') setEditingSource(null);
              }} data-id="mt0ti2mow" data-path="components/MediaSources.js">

              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-[#008C44] to-[#E60000] text-white rounded-lg flex items-center"
              disabled={loading} data-id="no4jeez7z" data-path="components/MediaSources.js">

              {loading ?
              <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent border-white mr-2" data-id="67631j2r6" data-path="components/MediaSources.js"></div>
                  Processing...
                </> :

              view === 'edit' ? 'Update Source' : 'Register Source'
              }
            </button>
          </div>
        </form>
      </div>);

  };

  // Render feedback items and replies
  const renderFeedbacks = () => {
    // Group replies with their parent feedbacks
    const feedbacksWithReplies = {};
    const rootFeedbacks = [];

    feedbacks.forEach((feedback) => {
      if (!feedback.is_reply) {
        rootFeedbacks.push(feedback);
        feedbacksWithReplies[feedback.ID] = [];
      } else {
        if (feedbacksWithReplies[feedback.parent_id]) {
          feedbacksWithReplies[feedback.parent_id].push(feedback);
        }
      }
    });

    return (
      <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800 mb-6" data-id="vqsuy13wo" data-path="components/MediaSources.js">
        <h2 className="text-2xl font-bold text-white mb-4" data-id="td0qas73d" data-path="components/MediaSources.js">Feedback</h2>
        
        {/* Feedback form */}
        <form onSubmit={addFeedback} className="mb-6" data-id="er8ym0m4g" data-path="components/MediaSources.js">
          <div className="flex flex-col space-y-2" data-id="7v49ydvpb" data-path="components/MediaSources.js">
            <label className="block text-gray-400 text-sm font-medium" data-id="l9b9u3wzc" data-path="components/MediaSources.js">Add Feedback</label>
            <textarea
              className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#008C44]"
              rows="3"
              placeholder="Share your thoughts or ask a question..."
              value={feedbackInput}
              onChange={(e) => setFeedbackInput(e.target.value)}
              required data-id="vrs5y7bb2" data-path="components/MediaSources.js" />

          </div>
          <div className="mt-2 flex justify-end" data-id="0pjcmapbr" data-path="components/MediaSources.js">
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-[#008C44] to-[#E60000] text-white rounded-lg flex items-center"
              disabled={loadingFeedback} data-id="cm9ay7qv2" data-path="components/MediaSources.js">

              {loadingFeedback ?
              <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent border-white mr-2" data-id="frth8cdxb" data-path="components/MediaSources.js"></div>
                  Submitting...
                </> :

              <>
                  <i className="fas fa-paper-plane mr-2" data-id="xcu51uqfx" data-path="components/MediaSources.js"></i>
                  Submit Feedback
                </>
              }
            </button>
          </div>
        </form>
        
        {/* Display feedbacks */}
        {loadingFeedback && feedbacks.length === 0 ?
        <div className="flex justify-center items-center py-10" data-id="0nqx16g4u" data-path="components/MediaSources.js">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#008C44]" data-id="dte5d2262" data-path="components/MediaSources.js"></div>
          </div> :
        feedbacks.length === 0 ?
        <div className="text-center py-10 text-gray-400" data-id="6lts3f950" data-path="components/MediaSources.js">
            <i className="fas fa-comments text-4xl mb-3" data-id="2fxl7h00e" data-path="components/MediaSources.js"></i>
            <p data-id="ahyoyzd95" data-path="components/MediaSources.js">No feedbacks yet. Be the first to share your thoughts!</p>
          </div> :

        <div className="space-y-4" data-id="zrxaq4nf7" data-path="components/MediaSources.js">
            {rootFeedbacks.map((feedback) => {
            const replies = feedbacksWithReplies[feedback.ID] || [];
            return (
              <div key={feedback.ID} className="feedback-item" data-id="17mdpkeoc" data-path="components/MediaSources.js">
                  <div className="flex justify-between" data-id="ajaerj0vy" data-path="components/MediaSources.js">
                    <div className="flex items-center space-x-2" data-id="4a13f7oj3" data-path="components/MediaSources.js">
                      <div className="w-8 h-8 bg-[#008C44] rounded-full flex items-center justify-center" data-id="6jrlx7nj6" data-path="components/MediaSources.js">
                        <span className="text-white text-sm font-bold" data-id="jc5bx9y1p" data-path="components/MediaSources.js">{feedback.user_id.substring(0, 2)}</span>
                      </div>
                      <div className="flex flex-col" data-id="r0gzdbklp" data-path="components/MediaSources.js">
                        <div className="text-white font-medium" data-id="cf354trgv" data-path="components/MediaSources.js">User {feedback.user_id}</div>
                        {feedback.source_channel && feedback.source_channel !== 'internal' &&
                      <div className="mt-1 px-2 py-0.5 rounded-full text-xs bg-blue-900/30 text-blue-400 self-start flex items-center" data-id="ha8niuh8d" data-path="components/MediaSources.js">
                            <i className={`fab fa-${getChannelIcon(feedback.source_channel)} mr-1`} data-id="dgka2h9m0" data-path="components/MediaSources.js"></i>
                            {feedback.source_channel}
                          </div>
                      }
                      </div>
                    </div>
                    <div className="text-gray-400 text-sm" data-id="buc9pgvyb" data-path="components/MediaSources.js">
                      {new Date(feedback.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                    </div>
                  </div>
                  
                  <div className="mt-3 text-gray-200" data-id="pfgdhult4" data-path="components/MediaSources.js">{feedback.content}</div>
                  
                  <div className="mt-3 flex justify-between items-center" data-id="az3s2me8j" data-path="components/MediaSources.js">
                    <button
                    className="reply-button"
                    onClick={() => toggleReplyForm(feedback.ID)} data-id="3okdcmwv4" data-path="components/MediaSources.js">

                      <i className="fas fa-reply" data-id="ur20iybyw" data-path="components/MediaSources.js"></i>
                      Reply
                    </button>
                    
                    {replies.length > 0 &&
                  <div
                    className={`view-replies-toggle ${showRepliesFor[feedback.ID] ? 'expanded' : ''}`}
                    onClick={() => toggleReplies(feedback.ID)} data-id="ida89p912" data-path="components/MediaSources.js">

                        <i className="fas fa-chevron-right" data-id="9sery97xi" data-path="components/MediaSources.js"></i>
                        {showRepliesFor[feedback.ID] ? 'Hide' : 'View'} {replies.length} {replies.length === 1 ? 'reply' : 'replies'}
                      </div>
                  }
                  </div>
                  
                  {/* Reply form */}
                  {replyToItem === feedback.ID &&
                <div className="reply-form" data-id="z3rhxf84m" data-path="components/MediaSources.js">
                      <textarea
                    className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#008C44]"
                    rows="2"
                    placeholder="Write your reply..."
                    value={replyInputs[feedback.ID] || ''}
                    onChange={(e) => handleReplyInputChange(feedback.ID, e.target.value)} data-id="2pjm4d0y0" data-path="components/MediaSources.js" />

                      <div className="mt-2 flex justify-end space-x-2" data-id="hvpznw49g" data-path="components/MediaSources.js">
                        <button
                      type="button"
                      className="px-3 py-1 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700"
                      onClick={() => setReplyToItem(null)} data-id="pd6qlm4kj" data-path="components/MediaSources.js">

                          Cancel
                        </button>
                        <button
                      type="button"
                      className="px-3 py-1 bg-gradient-to-r from-[#008C44] to-[#E60000] text-white rounded-lg flex items-center"
                      onClick={() => addReply(feedback.ID)}
                      disabled={!replyInputs[feedback.ID] || loadingFeedback} data-id="vkkfdxnx4" data-path="components/MediaSources.js">

                          {loadingFeedback ?
                      <>
                              <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent border-white mr-2" data-id="ei6mbxlfk" data-path="components/MediaSources.js"></div>
                              Posting...
                            </> :
                      'Post Reply'}
                        </button>
                      </div>
                    </div>
                }
                  
                  {/* Display replies */}
                  {showRepliesFor[feedback.ID] && replies.length > 0 &&
                <div className="mt-4 space-y-3" data-id="ms7bxzxvw" data-path="components/MediaSources.js">
                      {replies.map((reply) =>
                  <div key={reply.ID} className="reply-item" data-id="zil1zlk1g" data-path="components/MediaSources.js">
                          <div className="flex justify-between" data-id="uzu6jz6g9" data-path="components/MediaSources.js">
                            <div className="flex items-center space-x-2" data-id="0oecaijoi" data-path="components/MediaSources.js">
                              <div className="w-6 h-6 bg-[#E60000] rounded-full flex items-center justify-center" data-id="q84rxxqua" data-path="components/MediaSources.js">
                                <span className="text-white text-xs font-bold" data-id="easg1ymng" data-path="components/MediaSources.js">{reply.user_id.substring(0, 2)}</span>
                              </div>
                              <div className="flex flex-col xs:flex-row xs:items-center gap-1" data-id="n8kic0ih7" data-path="components/MediaSources.js">
                                <div className="text-white text-sm font-medium" data-id="7fdy1dy97" data-path="components/MediaSources.js">User {reply.user_id}</div>
                                {reply.source_channel && reply.source_channel !== 'internal' &&
                          <div className="px-2 py-0.5 rounded-full text-xs bg-blue-900/30 text-blue-400 flex items-center" data-id="mpnitp9gr" data-path="components/MediaSources.js">
                                    <i className={`fab fa-${getChannelIcon(reply.source_channel)} mr-1`} data-id="tgsfu9hu3" data-path="components/MediaSources.js"></i>
                                    {reply.source_channel}
                                  </div>
                          }
                              </div>
                            </div>
                            <div className="text-gray-400 text-xs" data-id="uwl3tztve" data-path="components/MediaSources.js">
                              {new Date(reply.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                            </div>
                          </div>
                          <div className="mt-2 text-gray-300 text-sm" data-id="s4vii0q95" data-path="components/MediaSources.js">{reply.content}</div>
                        </div>
                  )}
                    </div>
                }
                </div>);

          })}
          </div>
        }
      </div>);

  };

  // Render registered sources
  const renderRegisteredSources = () => {
    return (
      <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800 mb-6" data-id="31t3wy90j" data-path="components/MediaSources.js">
        <div className="flex justify-between items-center mb-6" data-id="g7rouju4k" data-path="components/MediaSources.js">
          <h2 className="text-2xl font-bold text-white" data-id="057spfl65" data-path="components/MediaSources.js">Registered Media Sources</h2>
          <div className="flex space-x-2" data-id="7mnqbw31b" data-path="components/MediaSources.js">  
            <button
              onClick={openBatchOperations}
              className="px-4 py-2 bg-[#252525] text-white rounded-lg flex items-center hover:bg-gray-700" data-id="l7bbhfy87" data-path="components/MediaSources.js">

              <i className="fas fa-tasks mr-2" data-id="rpqpb1lyf" data-path="components/MediaSources.js"></i>
              Batch Operations
            </button>
            
            <button
              onClick={openExportView}
              className="px-4 py-2 bg-[#252525] text-white rounded-lg flex items-center hover:bg-gray-700" data-id="ub53nmgmj" data-path="components/MediaSources.js">

              <i className="fas fa-file-export mr-2" data-id="qx2huoa09" data-path="components/MediaSources.js"></i>
              Export
            </button>
            
            <button
              onClick={() => {
                setView('register');
                setFormData({
                  name: '',
                  source_type: 'Social Media',
                  api_key: '',
                  connection_details: '',
                  is_active: true,
                  logo: null
                });
              }}
              className="px-4 py-2 bg-gradient-to-r from-[#6200EA] to-[#00E5FF] text-white rounded-lg flex items-center" data-id="9ac95cadf" data-path="components/MediaSources.js">

              <i className="fas fa-plus mr-2" data-id="fs3q4fygb" data-path="components/MediaSources.js"></i>
              Add New Source
            </button>
          </div>
        </div>
        
        {error &&
        <div className="mb-4 p-3 bg-red-900/30 border border-red-500 rounded-lg text-red-200" data-id="1zvdax58e" data-path="components/MediaSources.js">
            <i className="fas fa-exclamation-circle mr-2" data-id="c4mduqo62" data-path="components/MediaSources.js"></i>
            {error}
          </div>
        }
        
        {successMessage &&
        <div className="mb-4 p-3 bg-green-900/30 border border-green-500 rounded-lg text-green-200" data-id="x2v121hgo" data-path="components/MediaSources.js">
            <i className="fas fa-check-circle mr-2" data-id="4vuiyswon" data-path="components/MediaSources.js"></i>
            {successMessage}
          </div>
        }
        
        {loading ?
        <div className="flex justify-center items-center py-20" data-id="0zogijeez" data-path="components/MediaSources.js">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#00E5FF]" data-id="1ti7l0unr" data-path="components/MediaSources.js"></div>
          </div> :
        mediaSources.length === 0 ?
        <div className="text-center py-10 text-gray-400" data-id="7k4em8gzg" data-path="components/MediaSources.js">
            <i className="fas fa-newspaper text-5xl mb-4" data-id="odqiq84jk" data-path="components/MediaSources.js"></i>
            <p data-id="uloh7hc44" data-path="components/MediaSources.js">No media sources registered yet. Add your first source to start tracking.</p>
          </div> :

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-id="j5grlxgwk" data-path="components/MediaSources.js">
            {mediaSources.map((source) =>
          <div key={source.ID} className="border border-gray-700 rounded-lg p-4 hover:border-[#00E5FF] transition-colors" data-id="z9auwomc7" data-path="components/MediaSources.js">
                <div className="flex justify-between items-start mb-2" data-id="zya1sm550" data-path="components/MediaSources.js">
                  <h3 className="text-xl font-medium text-white" data-id="mysrhh4ma" data-path="components/MediaSources.js">{source.name}</h3>
                  <div className="flex space-x-2" data-id="fc7jmasbf" data-path="components/MediaSources.js">
                    <button
                  onClick={() => viewAnalytics(source)}
                  className="p-2 text-gray-400 hover:text-[#00E5FF] rounded-full hover:bg-[#252525]" data-id="qc5btqwsy" data-path="components/MediaSources.js">
                      <i className="fas fa-chart-line" data-id="shqi64nfi" data-path="components/MediaSources.js"></i>
                    </button>
                    <button
                  onClick={() => handleEdit(source)}
                  className="p-2 text-gray-400 hover:text-[#00E5FF] rounded-full hover:bg-[#252525]" data-id="zldcixqpa" data-path="components/MediaSources.js">
                      <i className="fas fa-edit" data-id="9pg7ovk49" data-path="components/MediaSources.js"></i>
                    </button>
                    <button
                  onClick={() => confirmDelete(source)}
                  className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-[#252525]" data-id="9005sta80" data-path="components/MediaSources.js">
                      <i className="fas fa-trash-alt" data-id="j1tksbr4s" data-path="components/MediaSources.js"></i>
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mb-3" data-id="w7ypkux3d" data-path="components/MediaSources.js">
                  <span className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm" data-id="hv8jv0inf" data-path="components/MediaSources.js">
                    {source.source_type}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm ${source.is_active ? 'bg-green-900/30 text-green-400' : 'bg-gray-700/30 text-gray-400'}`} data-id="i6nhy1zj5" data-path="components/MediaSources.js">
                    {source.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                
                {source.connection_details &&
            <p className="text-gray-400 text-sm mb-3 line-clamp-2" data-id="7xxc3mufh" data-path="components/MediaSources.js">
                    {source.connection_details}
                  </p>
            }
                
                {source.logo && source.logo !== "" &&
            <div className="flex items-center mt-2" data-id="5z3m4t05h" data-path="components/MediaSources.js">
                    <div className="w-10 h-10 rounded bg-gray-700 flex items-center justify-center overflow-hidden border border-gray-600 mr-2" data-id="4s7mrj1ot" data-path="components/MediaSources.js">
                      <img
                  src={`https://placekitten.com/100/100?image=${parseInt(source.logo) % 16}`}
                  alt="Logo"
                  className="max-w-full max-h-full object-contain" data-id="e4uzp97cw" data-path="components/MediaSources.js" />

                    </div>
                    <div className="text-gray-400 text-sm" data-id="xuhwurvbf" data-path="components/MediaSources.js">
                      <span data-id="aj9x8io1r" data-path="components/MediaSources.js">Logo ID: </span>
                      <span className="text-[#00E5FF]" data-id="04ezg8gee" data-path="components/MediaSources.js">{source.logo}</span>
                    </div>
                  </div>
            }
              </div>
          )}
          </div>
        }
      </div>);

  };

  // Delete Confirmation Modal
  const renderDeleteModal = () => {
    if (!showDeleteModal) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70" data-id="ni3y61gim" data-path="components/MediaSources.js">
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-700 w-full max-w-md mx-4 modal-container" data-id="dqtjg4syd" data-path="components/MediaSources.js">
          <h3 className="text-xl font-bold text-white mb-4" data-id="fivy9uvlt" data-path="components/MediaSources.js">
            <i className="fas fa-exclamation-triangle text-yellow-500 mr-2" data-id="qhpqm20ul" data-path="components/MediaSources.js"></i>
            Confirm Deletion
          </h3>
          <p className="text-gray-300 mb-6" data-id="uxlddnjlb" data-path="components/MediaSources.js">
            Are you sure you want to delete the media source "{sourceToDelete?.name}"? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-3" data-id="z9kti23h8" data-path="components/MediaSources.js">
            <button
              onClick={cancelDelete}
              className="px-4 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-700" data-id="5mzgpsa3w" data-path="components/MediaSources.js">
              Cancel
            </button>
            <button
              onClick={deleteMediaSource}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center" data-id="sqor98azb" data-path="components/MediaSources.js">
              {loading ?
              <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent border-white mr-2" data-id="ucl73wk9h" data-path="components/MediaSources.js"></div>
                  Deleting...
                </> :

              <>
                  <i className="fas fa-trash-alt mr-2" data-id="whjd56wgg" data-path="components/MediaSources.js"></i>
                  Delete
                </>
              }
            </button>
          </div>
        </div>
      </div>);

  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 bg-[#121212] min-h-screen" data-id="cxxgjpck6" data-path="components/MediaSources.js">
      {renderDeleteModal()}
      {view === 'analytics' && selectedSource &&
      <MediaSourceAnalytics
        sourceData={selectedSource}
        onClose={() => setView('list')} />

      }
      {view === 'batch' &&
      <MediaSourceBatchOperations
        sources={mediaSources}
        onClose={() => setView('list')}
        onBatchComplete={handleBatchComplete} />

      }
      {view === 'export' &&
      <MediaSourceExport
        sources={mediaSources}
        onClose={() => setView('list')} />

      }
      <div className="mb-8" data-id="d0ny1il6v" data-path="components/MediaSources.js">
        <h1 className="text-3xl font-bold text-white" data-id="m1k8hsrpr" data-path="components/MediaSources.js">Media Sources</h1>
        <p className="text-gray-400 mt-1" data-id="98e4d9wkt" data-path="components/MediaSources.js">Monitor and analyze content from various media channels</p>
      </div>
      
      {/* Page tabs */}
      <div className="flex border-b border-gray-800 mb-6" data-id="o7d16lhy4" data-path="components/MediaSources.js">
        <button
          className={`px-4 py-2 font-medium ${view === 'list' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
          onClick={() => setView('list')} data-id="n9eapcji7" data-path="components/MediaSources.js">

          Tracking
        </button>
        <button
          className={`px-4 py-2 font-medium ${view === 'register' || view === 'edit' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
          onClick={() => setView('register')} data-id="37slvv2fr" data-path="components/MediaSources.js">

          Manage Sources
        </button>
      </div>
      
      {view === 'register' || view === 'edit' ?
      renderSourceForm() :
      view === 'list' ?
      <>
          {/* Sources management section */}
          {renderRegisteredSources()}
          
          {/* Feedback section */}
          {renderFeedbacks()}
          
          {/* Search and Filter */}
          <div className="bg-[#1E1E1E] rounded-xl p-5 border border-gray-800 mb-6" data-id="a7u6vjryj" data-path="components/MediaSources.js">
            <div className="flex flex-col md:flex-row gap-4" data-id="6ft4xkubj" data-path="components/MediaSources.js">
              <div className="flex-1" data-id="c965b77f6" data-path="components/MediaSources.js">
                <div className="relative" data-id="40coomgas" data-path="components/MediaSources.js">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3" data-id="jr8cl0xcs" data-path="components/MediaSources.js">
                    <i className="fas fa-search text-gray-400" data-id="0izw305tc" data-path="components/MediaSources.js"></i>
                  </span>
                  <input
                  type="text"
                  className="bg-[#252525] border border-gray-700 rounded-lg pl-10 pr-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
                  placeholder="Search for keywords, sources, or content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)} data-id="kl2f28pgh" data-path="components/MediaSources.js" />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3" data-id="q6iw5dhxi" data-path="components/MediaSources.js">
                <select
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#00E5FF]"
                value={filters.dateRange}
                onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })} data-id="uingx3cog" data-path="components/MediaSources.js">
                  <option value="day" data-id="r4s0412w5" data-path="components/MediaSources.js">Last 24 hours</option>
                  <option value="week" data-id="0j5g7q6hm" data-path="components/MediaSources.js">Last 7 days</option>
                  <option value="month" data-id="xfip1ywzf" data-path="components/MediaSources.js">Last 30 days</option>
                  <option value="custom" data-id="hyj7kjab8" data-path="components/MediaSources.js">Custom range</option>
                </select>
                
                <select
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#00E5FF]"
                value={filters.sentiment}
                onChange={(e) => setFilters({ ...filters, sentiment: e.target.value })} data-id="jstvzkqmp" data-path="components/MediaSources.js">
                  <option value="all" data-id="vqbjz75jw" data-path="components/MediaSources.js">All Sentiment</option>
                  <option value="positive" data-id="lp39ja0se" data-path="components/MediaSources.js">Positive</option>
                  <option value="neutral" data-id="0o8dx62jz" data-path="components/MediaSources.js">Neutral</option>
                  <option value="negative" data-id="vv9hhg0vw" data-path="components/MediaSources.js">Negative</option>
                </select>
                
                <select
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#00E5FF]"
                value={filters.language}
                onChange={(e) => setFilters({ ...filters, language: e.target.value })} data-id="naxp5e0rc" data-path="components/MediaSources.js">
                  <option value="all" data-id="qb6zxrlrx" data-path="components/MediaSources.js">All Languages</option>
                  <option value="en" data-id="2qv14b1wg" data-path="components/MediaSources.js">English</option>
                  <option value="am" data-id="pw8fhi5oc" data-path="components/MediaSources.js">Amharic</option>
                  <option value="or" data-id="04njqizjv" data-path="components/MediaSources.js">Afaan Oromoo</option>
                  <option value="ti" data-id="6xtr33che" data-path="components/MediaSources.js">Tigrigna</option>
                  <option value="so" data-id="3onuclxxj" data-path="components/MediaSources.js">Af-Somali</option>
                  <option value="aa" data-id="ypc0rczsj" data-path="components/MediaSources.js">Afar</option>
                  <option value="fr" data-id="3k9godwtq" data-path="components/MediaSources.js">French</option>
                </select>
                
                <select
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#00E5FF]"
                value={filters.sortBy}
                onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })} data-id="1ii994y0h" data-path="components/MediaSources.js">
                  <option value="date" data-id="dja8rni5b" data-path="components/MediaSources.js">Sort by: Latest</option>
                  <option value="reach" data-id="cggkysw9n" data-path="components/MediaSources.js">Sort by: Reach</option>
                  <option value="engagement" data-id="b8jdm99e9" data-path="components/MediaSources.js">Sort by: Engagement</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Media Type Tabs */}
          <div className="flex border-b border-gray-800 mb-6" data-id="22ods0c1j" data-path="components/MediaSources.js">
            <button
            className={`px-4 py-2 font-medium ${activeTab === 'all' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('all')} data-id="vgy9lb8v7" data-path="components/MediaSources.js">
              All Sources
            </button>
            <button
            className={`px-4 py-2 font-medium ${activeTab === 'social' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('social')} data-id="aebh2l376" data-path="components/MediaSources.js">
              Social Media
            </button>
            <button
            className={`px-4 py-2 font-medium ${activeTab === 'news' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('news')} data-id="p68wx0drh" data-path="components/MediaSources.js">
              News
            </button>
            <button
            className={`px-4 py-2 font-medium ${activeTab === 'tv' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('tv')} data-id="hkiph5q4q" data-path="components/MediaSources.js">
              TV
            </button>
            <button
            className={`px-4 py-2 font-medium ${activeTab === 'radio' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('radio')} data-id="pnnhmgp3h" data-path="components/MediaSources.js">
              Radio
            </button>
          </div>
          
          {/* Results Stats */}
          <div className="mb-4 text-gray-400" data-id="vie3ell93" data-path="components/MediaSources.js">
            Showing {filteredMediaItems.length} results
          </div>
          
          {/* Media Items List */}
          <div className="space-y-4" data-id="rxcw9v0kb" data-path="components/MediaSources.js">
            {filteredMediaItems.length > 0 ?
          filteredMediaItems.map((item) =>
          <div key={item.id} className="bg-[#1E1E1E] rounded-xl p-5 border border-gray-800 hover:border-[#00E5FF] transition-colors" data-id="b3dza1can" data-path="components/MediaSources.js">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-3" data-id="lztk8r6rb" data-path="components/MediaSources.js">
                    <div className="flex items-center mb-2 md:mb-0" data-id="hp4s92wz3" data-path="components/MediaSources.js">
                      <span className={`px-3 py-1 rounded-full text-sm flex items-center ${getMediaTypeColor(item.type)}`} data-id="4m0200exf" data-path="components/MediaSources.js">
                        <i className={`fas ${getMediaTypeIcon(item.type)} mr-2`} data-id="40tgjaz8j" data-path="components/MediaSources.js"></i>
                        {item.platform}
                      </span>
                      <span className="text-gray-400 mx-3" data-id="ltb7fxitp" data-path="components/MediaSources.js">•</span>
                      <span className="text-gray-400" data-id="zl1ymhxds" data-path="components/MediaSources.js">{item.source}</span>
                      <span className="text-gray-400 mx-3" data-id="adxdpdv99" data-path="components/MediaSources.js">•</span>
                      <span className="text-gray-400 text-sm" data-id="3i9tplpn8" data-path="components/MediaSources.js">{formatDate(item.date)}</span>
                    </div>
                    <div className="flex space-x-2" data-id="cbbv168mz" data-path="components/MediaSources.js">
                      <span className={`px-3 py-1 rounded-full text-xs flex items-center ${getSentimentBadge(item.sentiment)}`} data-id="td5vt6i0a" data-path="components/MediaSources.js">
                        <i className={`far ${getSentimentIcon(item.sentiment)} mr-2`} data-id="5natpgui8" data-path="components/MediaSources.js"></i>
                        {item.sentiment.charAt(0).toUpperCase() + item.sentiment.slice(1)}
                      </span>
                      <span className="px-3 py-1 bg-gray-700/30 text-gray-300 rounded-full text-xs" data-id="vvqyimv64" data-path="components/MediaSources.js">
                        {getLanguageName(item.language)}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-medium text-white mb-2" data-id="ihapxxfez" data-path="components/MediaSources.js">{item.title}</h3>
                  <p className="text-gray-300 mb-4" data-id="9fsrir8wl" data-path="components/MediaSources.js">{item.content}</p>
                  
                  <div className="flex flex-wrap justify-between items-center" data-id="qo66epc9r" data-path="components/MediaSources.js">
                    <div className="flex space-x-4" data-id="mfv55l6cn" data-path="components/MediaSources.js">
                      <div className="text-gray-400 flex items-center" data-id="l77jcgojf" data-path="components/MediaSources.js">
                        <i className="fas fa-users mr-2" data-id="vsblo783n" data-path="components/MediaSources.js"></i>
                        <span data-id="opv43zw6d" data-path="components/MediaSources.js">Reach: {item.reach.toLocaleString()}</span>
                      </div>
                      {item.type === 'social' &&
                <div className="text-gray-400 flex items-center" data-id="avv5suu3k" data-path="components/MediaSources.js">
                          <i className="fas fa-comments mr-2" data-id="u0695x0xj" data-path="components/MediaSources.js"></i>
                          <span data-id="mnwloddv6" data-path="components/MediaSources.js">Engagement: {item.engagement.toLocaleString()}</span>
                        </div>
                }
                    </div>
                    <div className="flex space-x-2 mt-2 sm:mt-0" data-id="z4bs0hr9w" data-path="components/MediaSources.js">
                      <button className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-[#252525]" data-id="0907fm3y6" data-path="components/MediaSources.js">
                        <i className="fas fa-star" data-id="pwhihpw8t" data-path="components/MediaSources.js"></i>
                      </button>
                      <button className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-[#252525]" data-id="c1h70eipi" data-path="components/MediaSources.js">
                        <i className="fas fa-share-alt" data-id="bw7zw05q1" data-path="components/MediaSources.js"></i>
                      </button>
                      <button className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-[#252525]" data-id="txqlxfxrn" data-path="components/MediaSources.js">
                        <i className="fas fa-ellipsis-h" data-id="k20q0binv" data-path="components/MediaSources.js"></i>
                      </button>
                    </div>
                  </div>
                </div>
          ) :

          <div className="bg-[#1E1E1E] rounded-xl p-8 border border-gray-800 text-center" data-id="gibze1grd" data-path="components/MediaSources.js">
                <i className="fas fa-search text-5xl text-gray-600 mb-4" data-id="tnkhq7z1i" data-path="components/MediaSources.js"></i>
                <h3 className="text-xl font-medium text-white mb-2" data-id="ecihjxl1h" data-path="components/MediaSources.js">No results found</h3>
                <p className="text-gray-400" data-id="v43k5v416" data-path="components/MediaSources.js">Try adjusting your search or filters to find what you're looking for.</p>
              </div>
          }
          </div>
          
          {/* Pagination */}
          {filteredMediaItems.length > 0 &&
        <div className="mt-8 flex justify-center" data-id="3rptia8ow" data-path="components/MediaSources.js">
              <nav className="flex items-center space-x-2" data-id="abceilb03" data-path="components/MediaSources.js">
                <button className="px-4 py-2 rounded-lg border border-gray-700 text-gray-400 hover:bg-[#252525]" data-id="ygasift8c" data-path="components/MediaSources.js">
                  <i className="fas fa-chevron-left mr-1" data-id="1s8u1psqj" data-path="components/MediaSources.js"></i> Previous
                </button>
                <button className="px-3 py-2 rounded-lg bg-[#00E5FF] text-[#121212] font-medium" data-id="e901la6yg" data-path="components/MediaSources.js">1</button>
                <button className="px-3 py-2 rounded-lg border border-gray-700 text-gray-400 hover:bg-[#252525]" data-id="ea0mrhuum" data-path="components/MediaSources.js">2</button>
                <button className="px-3 py-2 rounded-lg border border-gray-700 text-gray-400 hover:bg-[#252525]" data-id="f7dl79zxs" data-path="components/MediaSources.js">3</button>
                <span className="text-gray-400" data-id="0gt5do0i9" data-path="components/MediaSources.js">...</span>
                <button className="px-3 py-2 rounded-lg border border-gray-700 text-gray-400 hover:bg-[#252525]" data-id="uzm2nvp3s" data-path="components/MediaSources.js">8</button>
                <button className="px-4 py-2 rounded-lg border border-gray-700 text-gray-400 hover:bg-[#252525]" data-id="m96lka6c4" data-path="components/MediaSources.js">
                  Next <i className="fas fa-chevron-right ml-1" data-id="67v1wueiy" data-path="components/MediaSources.js"></i>
                </button>
              </nav>
            </div>
        }
        </> :
      null}
    </div>);

}