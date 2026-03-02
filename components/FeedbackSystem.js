// FeedbackSystem.js - Component for displaying and managing user feedback with enhanced features

const { useState, useEffect, useCallback } = React;
const { useParams, useNavigate } = ReactRouterDOM;

const FeedbackSystem = ({ mediaSourceId = null }) => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newFeedback, setNewFeedback] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [replyContent, setReplyContent] = useState({});
  const [replyOpen, setReplyOpen] = useState({});
  const [editMode, setEditMode] = useState({});
  const [editContent, setEditContent] = useState({});
  const [notifications, setNotifications] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [filterOptions, setFilterOptions] = useState({
    dateRange: 'all',
    user: 'all',
    sortBy: 'newest'
  });

  // Table IDs
  const FEEDBACKS_TABLE_ID = 2934;
  const NOTIFICATIONS_TABLE_ID = 2935;

  // Fetch current user info on component mount
  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const { data, error } = await window.ezsite.apis.getUserInfo();
        if (error) throw error;
        setCurrentUser(data);
      } catch (err) {
        console.error('Error fetching user info:', err);
      }
    };

    fetchUserInfo();
  }, []);

  // Fetch notifications for current user
  const fetchNotifications = useCallback(async () => {
    if (!currentUser) return;

    try {
      const { data, error } = await window.ezsite.apis.tablePage(NOTIFICATIONS_TABLE_ID, {
        PageNo: 1,
        PageSize: 50,
        OrderByField: "created_at",
        IsAsc: false,
        Filters: [
        {
          name: "user_id",
          op: "Equal",
          value: currentUser.ID
        },
        {
          name: "is_read",
          op: "Equal",
          value: false
        }]

      });

      if (error) throw error;

      setNotifications(data.List || []);
      setNotificationCount(data.List?.length || 0);
    } catch (err) {
      console.error('Error fetching notifications:', err);
    }
  }, [currentUser]);

  // Mark notification as read
  const markNotificationAsRead = async (notificationId) => {
    try {
      const notification = notifications.find((n) => n.ID === notificationId);
      if (!notification) return;

      const { error } = await window.ezsite.apis.tableUpdate(NOTIFICATIONS_TABLE_ID, {
        ID: notificationId,
        is_read: true
      });

      if (error) throw error;

      // Update notifications in state
      fetchNotifications();
    } catch (err) {
      console.error('Error marking notification as read:', err);
    }
  };

  // Fetch feedbacks with applied filters
  const fetchFeedbacks = useCallback(async () => {
    setLoading(true);

    try {
      // Build filters
      const filters = [];

      if (mediaSourceId) {
        filters.push({
          name: "media_source_id",
          op: "Equal",
          value: mediaSourceId
        });
      }

      // Only get top-level feedbacks (not replies)
      filters.push({
        name: "is_reply",
        op: "Equal",
        value: false
      });

      // Apply user filter if selected
      if (filterOptions.user !== 'all' && currentUser) {
        filters.push({
          name: "user_id",
          op: "Equal",
          value: filterOptions.user === 'mine' ? currentUser.ID : filterOptions.user
        });
      }

      // Date range filter
      if (filterOptions.dateRange !== 'all') {
        const now = new Date();
        let startDate = new Date();

        if (filterOptions.dateRange === 'today') {
          startDate.setHours(0, 0, 0, 0);
        } else if (filterOptions.dateRange === 'week') {
          startDate.setDate(now.getDate() - 7);
        } else if (filterOptions.dateRange === 'month') {
          startDate.setMonth(now.getMonth() - 1);
        }

        filters.push({
          name: "created_at",
          op: "GreaterThanOrEqual",
          value: startDate.toISOString()
        });
      }

      // Determine sort order
      let orderByField = "created_at";
      let isAsc = false;

      if (filterOptions.sortBy === 'oldest') {
        isAsc = true;
      } else if (filterOptions.sortBy === 'popularity') {
        orderByField = "popularity"; // Assuming we have a field for this or could add it
      }

      const { data, error } = await window.ezsite.apis.tablePage(FEEDBACKS_TABLE_ID, {
        PageNo: 1,
        PageSize: 100,
        OrderByField: orderByField,
        IsAsc: isAsc,
        Filters: filters
      });

      if (error) throw error;

      // Process feedbacks to include replies
      const mainFeedbacks = data.List || [];
      const processedFeedbacks = [];

      for (const feedback of mainFeedbacks) {
        // Add default source channel if not present
        if (!feedback.source_channel) {
          feedback.source_channel = 'internal';
        }

        // Fetch replies for this feedback
        const { data: repliesData, error: repliesError } = await window.ezsite.apis.tablePage(FEEDBACKS_TABLE_ID, {
          PageNo: 1,
          PageSize: 100,
          OrderByField: "created_at",
          IsAsc: true,
          Filters: [
          {
            name: "parent_id",
            op: "Equal",
            value: feedback.ID
          },
          {
            name: "is_reply",
            op: "Equal",
            value: true
          }]

        });

        if (repliesError) throw repliesError;

        processedFeedbacks.push({
          ...feedback,
          replies: repliesData.List || []
        });
      }

      setFeedbacks(processedFeedbacks);
    } catch (err) {
      console.error('Error fetching feedbacks:', err);
      setError('Failed to load feedbacks. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [mediaSourceId, filterOptions, currentUser]);

  // Fetch feedbacks and notifications on component mount and when dependencies change
  useEffect(() => {
    fetchFeedbacks();
  }, [fetchFeedbacks]);

  useEffect(() => {
    if (currentUser) {
      fetchNotifications();
    }
  }, [currentUser, fetchNotifications]);

  // Submit new feedback
  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    if (!newFeedback.trim() || !currentUser) return;

    try {
      const { error } = await window.ezsite.apis.tableCreate(FEEDBACKS_TABLE_ID, {
        content: newFeedback,
        user_id: currentUser.ID,
        media_source_id: mediaSourceId || 0,
        created_at: new Date().toISOString(),
        is_reply: false,
        source_channel: 'internal' // Default channel for direct website feedback
      });

      if (error) throw error;

      setNewFeedback('');
      fetchFeedbacks();
    } catch (err) {
      console.error('Error submitting feedback:', err);
      setError('Failed to submit feedback. Please try again.');
    }
  };

  // Toggle reply form visibility
  const toggleReply = (feedbackId) => {
    setReplyOpen((prev) => ({
      ...prev,
      [feedbackId]: !prev[feedbackId]
    }));

    // Initialize reply content for this feedback if not already set
    if (!replyContent[feedbackId]) {
      setReplyContent((prev) => ({
        ...prev,
        [feedbackId]: ''
      }));
    }
  };

  // Submit reply to feedback
  const handleSubmitReply = async (parentId) => {
    if (!replyContent[parentId]?.trim() || !currentUser) return;

    try {
      // Find the parent feedback to determine the original channel
      const parentFeedback = feedbacks.find((f) => f.ID === parentId);
      if (!parentFeedback) throw new Error('Parent feedback not found');

      // Determine the source channel from parent feedback
      const sourceChannel = parentFeedback.source_channel || 'internal';

      const { error } = await window.ezsite.apis.tableCreate(FEEDBACKS_TABLE_ID, {
        content: replyContent[parentId],
        user_id: currentUser.ID,
        media_source_id: mediaSourceId || parentFeedback.media_source_id || 0,
        parent_id: parentId,
        created_at: new Date().toISOString(),
        is_reply: true,
        source_channel: sourceChannel // Use the same channel as the original post
      });

      if (error) throw error;

      // Reset reply state
      setReplyContent((prev) => ({
        ...prev,
        [parentId]: ''
      }));
      setReplyOpen((prev) => ({
        ...prev,
        [parentId]: false
      }));

      // Create notification for feedback owner
      if (parentFeedback && parentFeedback.user_id !== currentUser.ID) {
        await window.ezsite.apis.tableCreate(NOTIFICATIONS_TABLE_ID, {
          user_id: parentFeedback.user_id,
          message: `${currentUser.Name || 'Someone'} replied to your feedback on ${sourceChannel}`,
          feedback_id: parentId,
          created_at: new Date().toISOString(),
          is_read: false,
          type: 'reply'
        });
      }

      // If this is replying to a post from an external channel, post it back to that channel
      if (sourceChannel !== 'internal') {
        console.log(`Posting reply to ${sourceChannel} channel...`);
        // In a real implementation, this would integrate with the respective API
        // For example, posting back to Facebook, Twitter, etc.
        // This would require API-specific integration code
      }

      fetchFeedbacks();
    } catch (err) {
      console.error('Error submitting reply:', err);
      setError('Failed to submit reply. Please try again.');
    }
  };

  // Enable edit mode for a feedback
  const enableEditMode = (feedback) => {
    setEditMode((prev) => ({
      ...prev,
      [feedback.ID]: true
    }));

    setEditContent((prev) => ({
      ...prev,
      [feedback.ID]: feedback.content
    }));
  };

  // Cancel edit mode
  const cancelEdit = (feedbackId) => {
    setEditMode((prev) => ({
      ...prev,
      [feedbackId]: false
    }));
  };

  // Save edited feedback
  const saveEditedFeedback = async (feedback) => {
    if (!editContent[feedback.ID]?.trim()) return;

    try {
      const { error } = await window.ezsite.apis.tableUpdate(FEEDBACKS_TABLE_ID, {
        ID: feedback.ID,
        content: editContent[feedback.ID]
      });

      if (error) throw error;

      setEditMode((prev) => ({
        ...prev,
        [feedback.ID]: false
      }));

      fetchFeedbacks();
    } catch (err) {
      console.error('Error updating feedback:', err);
      setError('Failed to update feedback. Please try again.');
    }
  };

  // Delete feedback
  const deleteFeedback = async (feedbackId) => {
    if (!window.confirm('Are you sure you want to delete this feedback?')) return;

    try {
      const { error } = await window.ezsite.apis.tableDelete(FEEDBACKS_TABLE_ID, {
        ID: feedbackId
      });

      if (error) throw error;

      fetchFeedbacks();
    } catch (err) {
      console.error('Error deleting feedback:', err);
      setError('Failed to delete feedback. Please try again.');
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  // Get appropriate icon for channel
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

  // Generate user avatar or initials
  const UserAvatar = ({ userId, userName }) => {
    // Default avatar colors
    const colors = [
    '#FFC107', '#FF9800', '#FF5722', '#F44336',
    '#E91E63', '#9C27B0', '#673AB7', '#3F51B5',
    '#2196F3', '#03A9F4', '#00BCD4', '#009688',
    '#4CAF50', '#8BC34A', '#CDDC39', '#FFEB3B'];


    // Get consistent color based on user ID
    const colorIndex = userId ? userId.toString().charCodeAt(0) % colors.length : 0;
    const bgColor = colors[colorIndex];

    // Extract initials from name
    const getInitials = (name) => {
      if (!name) return '?';
      return name.split(' ').map((n) => n[0]).join('').toUpperCase();
    };

    return (
      <div
        className="user-avatar"
        style={{
          backgroundColor: bgColor,
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontWeight: 'bold',
          fontSize: '16px'
        }} data-id="t626ddumr" data-path="components/FeedbackSystem.js">

        {getInitials(userName)}
      </div>);

  };

  // Render notifications dropdown
  const renderNotifications = () => {
    if (notifications.length === 0) {
      return <div className="empty-notifications" data-id="lw47wmmq2" data-path="components/FeedbackSystem.js">No new notifications</div>;
    }

    return (
      <div className="notifications-list" data-id="ro3147qbj" data-path="components/FeedbackSystem.js">
        {notifications.map((notification) =>
        <div
          key={notification.ID}
          className="notification-item"
          onClick={() => markNotificationAsRead(notification.ID)} data-id="iftuicw8n" data-path="components/FeedbackSystem.js">

            <p data-id="ib43st565" data-path="components/FeedbackSystem.js">{notification.message}</p>
            <small data-id="qkt7y3k9p" data-path="components/FeedbackSystem.js">{formatDate(notification.created_at)}</small>
          </div>
        )}
      </div>);

  };

  // Render feedback filters
  const renderFilters = () => {
    return (
      <div className="feedback-filters" data-id="2ljkdbo9o" data-path="components/FeedbackSystem.js">
        <div className="filter-group" data-id="98dakd38b" data-path="components/FeedbackSystem.js">
          <label data-id="wiw0n31le" data-path="components/FeedbackSystem.js">Time Period:</label>
          <select
            value={filterOptions.dateRange}
            onChange={(e) => setFilterOptions((prev) => ({ ...prev, dateRange: e.target.value }))} data-id="ac5we0vjy" data-path="components/FeedbackSystem.js">

            <option value="all" data-id="gifd28ec4" data-path="components/FeedbackSystem.js">All Time</option>
            <option value="today" data-id="ruzqhylzy" data-path="components/FeedbackSystem.js">Today</option>
            <option value="week" data-id="7zj908uxf" data-path="components/FeedbackSystem.js">Past Week</option>
            <option value="month" data-id="h0v1jli79" data-path="components/FeedbackSystem.js">Past Month</option>
          </select>
        </div>
        
        <div className="filter-group" data-id="esy1uqhyv" data-path="components/FeedbackSystem.js">
          <label data-id="sf5zyn4jt" data-path="components/FeedbackSystem.js">User:</label>
          <select
            value={filterOptions.user}
            onChange={(e) => setFilterOptions((prev) => ({ ...prev, user: e.target.value }))} data-id="m1qfh1l03" data-path="components/FeedbackSystem.js">

            <option value="all" data-id="azbo2qbb2" data-path="components/FeedbackSystem.js">All Users</option>
            {currentUser && <option value="mine" data-id="6makx3djp" data-path="components/FeedbackSystem.js">My Feedbacks</option>}
          </select>
        </div>
        
        <div className="filter-group" data-id="tpbu7h2em" data-path="components/FeedbackSystem.js">
          <label data-id="hcqspn3pi" data-path="components/FeedbackSystem.js">Sort By:</label>
          <select
            value={filterOptions.sortBy}
            onChange={(e) => setFilterOptions((prev) => ({ ...prev, sortBy: e.target.value }))} data-id="wmcp1oqht" data-path="components/FeedbackSystem.js">

            <option value="newest" data-id="32kiqatha" data-path="components/FeedbackSystem.js">Newest First</option>
            <option value="oldest" data-id="zahox4rjy" data-path="components/FeedbackSystem.js">Oldest First</option>
          </select>
        </div>
      </div>);

  };

  // Render feedback item with replies
  const renderFeedbackItem = (feedback, isReply = false) => {
    return (
      <div key={feedback.ID} className={`feedback-item ${isReply ? 'feedback-reply' : ''}`} data-id="9kxtxwnhx" data-path="components/FeedbackSystem.js">
        <div className="feedback-header" data-id="kjwideoj4" data-path="components/FeedbackSystem.js">
          <div className="user-info" data-id="pwtq0uxtm" data-path="components/FeedbackSystem.js">
            <UserAvatar userId={feedback.user_id} userName={feedback.user_name || 'User'} />
            <div data-id="14pl4uwv2" data-path="components/FeedbackSystem.js">
              <h4 data-id="60iczzhit" data-path="components/FeedbackSystem.js">{feedback.user_name || 'Anonymous'}</h4>
              <div className="feedback-meta" data-id="u6yzukal8" data-path="components/FeedbackSystem.js">
                <small data-id="w1r7i2y84" data-path="components/FeedbackSystem.js">{formatDate(feedback.created_at)}</small>
                {feedback.source_channel && feedback.source_channel !== 'internal' &&
                <span className="source-channel-badge" title={`Posted from ${feedback.source_channel}`} data-id="y9mgz8sic" data-path="components/FeedbackSystem.js">
                    <i className={`fab fa-${getChannelIcon(feedback.source_channel)} mr-1`} data-id="52e6ng6un" data-path="components/FeedbackSystem.js"></i>
                    {feedback.source_channel}
                  </span>
                }
              </div>
            </div>
          </div>
          
          {currentUser && currentUser.ID === feedback.user_id &&
          <div className="feedback-actions" data-id="x54l2p9tr" data-path="components/FeedbackSystem.js">
              <button
              onClick={() => enableEditMode(feedback)}
              className="action-btn edit-btn" data-id="7fitfwtsv" data-path="components/FeedbackSystem.js">

                <i className="fas fa-edit" data-id="87y7s0dyb" data-path="components/FeedbackSystem.js"></i>
              </button>
              <button
              onClick={() => deleteFeedback(feedback.ID)}
              className="action-btn delete-btn" data-id="o5oh5xvti" data-path="components/FeedbackSystem.js">

                <i className="fas fa-trash" data-id="ygz0udolz" data-path="components/FeedbackSystem.js"></i>
              </button>
            </div>
          }
        </div>
        
        <div className="feedback-content" data-id="dzg4yarqo" data-path="components/FeedbackSystem.js">
          {editMode[feedback.ID] ?
          <div className="edit-feedback-form" data-id="3vnv25njn" data-path="components/FeedbackSystem.js">
              <textarea
              value={editContent[feedback.ID]}
              onChange={(e) => setEditContent((prev) => ({
                ...prev,
                [feedback.ID]: e.target.value
              }))}
              rows="3" data-id="8l9wbwhfb" data-path="components/FeedbackSystem.js" />

              <div className="edit-actions" data-id="39ao3e4lu" data-path="components/FeedbackSystem.js">
                <button onClick={() => saveEditedFeedback(feedback)} className="save-btn" data-id="shkao5wqi" data-path="components/FeedbackSystem.js">
                  Save
                </button>
                <button onClick={() => cancelEdit(feedback.ID)} className="cancel-btn" data-id="fb38a5l1e" data-path="components/FeedbackSystem.js">
                  Cancel
                </button>
              </div>
            </div> :

          <p data-id="qrtv9xua4" data-path="components/FeedbackSystem.js">{feedback.content}</p>
          }
        </div>
        
        {!isReply &&
        <div className="feedback-footer" data-id="qml7vunyz" data-path="components/FeedbackSystem.js">
            <button
            className="reply-btn"
            onClick={() => toggleReply(feedback.ID)} data-id="06fs7oarj" data-path="components/FeedbackSystem.js">

              {replyOpen[feedback.ID] ? 'Cancel Reply' : 'Reply'}
            </button>
          </div>
        }
        
        {!isReply && replyOpen[feedback.ID] &&
        <div className="reply-form" data-id="wv0jpp6no" data-path="components/FeedbackSystem.js">
            <textarea
            placeholder="Write your reply..."
            value={replyContent[feedback.ID] || ''}
            onChange={(e) => setReplyContent((prev) => ({
              ...prev,
              [feedback.ID]: e.target.value
            }))}
            rows="2" data-id="j6dufhokg" data-path="components/FeedbackSystem.js" />

            <button onClick={() => handleSubmitReply(feedback.ID)} className="reply-submit-btn" data-id="s016stzjq" data-path="components/FeedbackSystem.js">
              Post Reply
            </button>
          </div>
        }
        
        {!isReply && feedback.replies && feedback.replies.length > 0 &&
        <div className="feedback-replies" data-id="rai79lpk3" data-path="components/FeedbackSystem.js">
            {feedback.replies.map((reply) => renderFeedbackItem(reply, true))}
          </div>
        }
      </div>);

  };

  return (
    <div className="feedback-system" data-id="tx6ppujdj" data-path="components/FeedbackSystem.js">
      <div className="feedback-header-container" data-id="zthfuvg4d" data-path="components/FeedbackSystem.js">
        <h2 data-id="xwf93krlh" data-path="components/FeedbackSystem.js">Feedback</h2>
        
        {currentUser &&
        <div className="notifications-container" data-id="jzhrt06ck" data-path="components/FeedbackSystem.js">
            <button
            className="notifications-btn"
            onClick={() => setShowNotifications(!showNotifications)} data-id="c3dpn2c1d" data-path="components/FeedbackSystem.js">

              <i className="fas fa-bell" data-id="7rxidbb3o" data-path="components/FeedbackSystem.js"></i>
              {notificationCount > 0 &&
            <span className="notification-badge" data-id="po1o2n3x6" data-path="components/FeedbackSystem.js">{notificationCount}</span>
            }
            </button>
            
            {showNotifications &&
          <div className="notifications-dropdown" data-id="u5a9uzszk" data-path="components/FeedbackSystem.js">
                <h3 data-id="ypp4mwul3" data-path="components/FeedbackSystem.js">Notifications</h3>
                {renderNotifications()}
              </div>
          }
          </div>
        }
      </div>
      
      {renderFilters()}
      
      {error && <div className="error-message" data-id="6opn9ndai" data-path="components/FeedbackSystem.js">{error}</div>}
      
      {currentUser ?
      <form onSubmit={handleSubmitFeedback} className="feedback-form" data-id="ojk9mf0x0" data-path="components/FeedbackSystem.js">
          <div className="form-group" data-id="tkxjpfam7" data-path="components/FeedbackSystem.js">
            <textarea
            placeholder="Share your feedback..."
            value={newFeedback}
            onChange={(e) => setNewFeedback(e.target.value)}
            rows="3"
            required data-id="5i5rj0gut" data-path="components/FeedbackSystem.js" />

          </div>
          <button type="submit" className="submit-btn" data-id="sim9hj9jq" data-path="components/FeedbackSystem.js">Post Feedback</button>
        </form> :

      <div className="login-prompt" data-id="a15g1dtlg" data-path="components/FeedbackSystem.js">
          <p data-id="nxax0t4mf" data-path="components/FeedbackSystem.js">Please log in to post feedback</p>
        </div>
      }
      
      <div className="feedbacks-container" data-id="rk97ua8ig" data-path="components/FeedbackSystem.js">
        {loading ?
        <div className="loading" data-id="l0mw6xmmh" data-path="components/FeedbackSystem.js">Loading feedbacks...</div> :
        feedbacks.length === 0 ?
        <div className="empty-state" data-id="wptqen8bw" data-path="components/FeedbackSystem.js">No feedbacks yet. Be the first to comment!</div> :

        feedbacks.map((feedback) => renderFeedbackItem(feedback))
        }
      </div>
    </div>);

};