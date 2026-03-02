// Chatbot.js - A simple chatbot component to view feedback details about specific products

const { useState, useEffect, useRef } = React;

const Chatbot = ({ mediaSourceId = null }) => {
  const [messages, setMessages] = useState([
  {
    type: 'bot',
    content: 'Hello! I can help you find feedback about specific products. What would you like to know about?'
  }]
  );
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [feedbackData, setFeedbackData] = useState([]);
  const messagesEndRef = useRef(null);

  const FEEDBACKS_TABLE_ID = 2934;

  // Fetch all feedback data when component mounts
  useEffect(() => {
    const fetchFeedbackData = async () => {
      try {
        const { data, error } = await window.ezsite.apis.tablePage(FEEDBACKS_TABLE_ID, {
          PageNo: 1,
          PageSize: 100,
          OrderByField: "created_at",
          IsAsc: false,
          Filters: mediaSourceId ? [
          {
            name: "media_source_id",
            op: "Equal",
            value: mediaSourceId
          }] :
          []
        });

        if (error) throw error;
        setFeedbackData(data.List || []);
      } catch (err) {
        console.error('Error fetching feedback data:', err);
      }
    };

    fetchFeedbackData();
  }, [mediaSourceId]);

  // Scroll to bottom of messages when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage = { type: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);

    // Process the query and generate a response
    processQuery(input);

    // Clear input
    setInput('');
  };

  const processQuery = async (query) => {
    setIsLoading(true);

    // Simulate a short delay for processing
    setTimeout(() => {
      const response = generateResponse(query);
      setMessages((prev) => [...prev, { type: 'bot', content: response.message }]);

      // If there are feedback results, add them as separate messages
      if (response.results && response.results.length > 0) {
        response.results.forEach((feedback) => {
          setMessages((prev) => [...prev, {
            type: 'feedback',
            content: feedback.content,
            metadata: {
              user: feedback.user_id,
              date: new Date(feedback.created_at).toLocaleString(),
              source: feedback.source_channel || 'internal'
            }
          }]);
        });
      }

      setIsLoading(false);
    }, 1000);
  };

  const generateResponse = (query) => {
    query = query.toLowerCase();

    // Check if query is about specific products or topics
    const keywords = extractKeywords(query);

    if (keywords.length === 0) {
      return {
        message: "I couldn't identify a specific product or topic in your question. Please be more specific, for example 'Show me feedback about network coverage' or 'What do people say about the app?'"
      };
    }

    // Filter feedback based on keywords
    const relevantFeedback = feedbackData.filter((feedback) => {
      if (!feedback.content) return false;
      const content = feedback.content.toLowerCase();
      return keywords.some((keyword) => content.includes(keyword));
    });

    if (relevantFeedback.length === 0) {
      return {
        message: `I couldn't find any feedback about "${keywords.join(', ')}". Would you like to try another topic?`
      };
    }

    return {
      message: `Here's what people are saying about "${keywords.join(', ')}" (${relevantFeedback.length} results):`,
      results: relevantFeedback.slice(0, 3) // Limit to 3 results to avoid cluttering the chat
    };
  };

  const extractKeywords = (query) => {
    // List of common products or topics that might be in feedback
    const productKeywords = [
    'network', 'coverage', 'internet', 'data', 'call', 'service',
    'customer service', 'pricing', 'cost', 'price', 'app', 'application',
    'website', 'download', 'speed', 'connection', 'support', 'billing',
    'payment', 'recharge', 'package', 'plan', 'offer', 'promotion'];


    return productKeywords.filter((keyword) => query.includes(keyword));
  };

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  const renderMessage = (message, index) => {
    switch (message.type) {
      case 'user':
        return (
          <div key={index} className="flex justify-end mb-4" data-id="tmup6p21b" data-path="components/Chatbot.js">
            <div className="bg-blue-500 text-white rounded-lg py-2 px-4 max-w-[80%]" data-id="dyla0ksvk" data-path="components/Chatbot.js">
              {message.content}
            </div>
          </div>);

      case 'bot':
        return (
          <div key={index} className="flex justify-start mb-4" data-id="g17n01xum" data-path="components/Chatbot.js">
            <div className="bg-gray-700 text-white rounded-lg py-2 px-4 max-w-[80%]" data-id="va1uxyteo" data-path="components/Chatbot.js">
              {message.content}
            </div>
          </div>);

      case 'feedback':
        return (
          <div key={index} className="flex justify-start mb-4" data-id="x9iupdsku" data-path="components/Chatbot.js">
            <div className="bg-gray-800 border border-gray-600 text-white rounded-lg py-2 px-4 max-w-[80%]" data-id="b6c17977p" data-path="components/Chatbot.js">
              <div className="text-sm text-gray-400 mb-1" data-id="pbkwav212" data-path="components/Chatbot.js">
                <span className="mr-2" data-id="37hmstej6" data-path="components/Chatbot.js">
                  <i className={`fas fa-${message.metadata.source === 'internal' ? 'comment' : message.metadata.source.toLowerCase()}`} data-id="f7d0ut6yl" data-path="components/Chatbot.js"></i>
                  {' '}{message.metadata.source}
                </span>
                <span data-id="iuj484ceb" data-path="components/Chatbot.js">{message.metadata.date}</span>
              </div>
              <p data-id="pe6hr9f92" data-path="components/Chatbot.js">{message.content}</p>
            </div>
          </div>);

      default:
        return null;
    }
  };

  return (
    <>
      {/* Chatbot toggle button */}
      <button
        onClick={toggleChatbot}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg z-50" data-id="cnqw9d85n" data-path="components/Chatbot.js">

        {isOpen ?
        <i className="fas fa-times text-xl" data-id="adbx8maob" data-path="components/Chatbot.js"></i> :

        <i className="fas fa-comment-dots text-xl" data-id="dpfgckobm" data-path="components/Chatbot.js"></i>
        }
      </button>
      
      {/* Chatbot window */}
      {isOpen &&
      <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-gray-900 rounded-lg shadow-xl overflow-hidden z-50 border border-gray-700 flex flex-col" style={{ maxHeight: '500px' }} data-id="no18jk19j" data-path="components/Chatbot.js">
          <div className="bg-gray-800 p-3 flex justify-between items-center border-b border-gray-700" data-id="bx1rod13b" data-path="components/Chatbot.js">
            <h3 className="text-white font-medium" data-id="dul0bg28l" data-path="components/Chatbot.js">Feedback Assistant</h3>
            <button
            onClick={toggleChatbot}
            className="text-gray-400 hover:text-white" data-id="6n2ma21t6" data-path="components/Chatbot.js">

              <i className="fas fa-times" data-id="zbhlbafvl" data-path="components/Chatbot.js"></i>
            </button>
          </div>
          
          <div className="flex-grow p-4 overflow-y-auto bg-gray-900" style={{ maxHeight: '400px' }} data-id="owty7c4f3" data-path="components/Chatbot.js">
            {messages.map((message, index) => renderMessage(message, index))}
            {isLoading &&
          <div className="flex justify-start mb-4" data-id="k5ajc28r2" data-path="components/Chatbot.js">
                <div className="bg-gray-700 text-white rounded-lg py-2 px-4" data-id="hztgzi2nw" data-path="components/Chatbot.js">
                  <div className="flex space-x-2" data-id="4al2qxhqa" data-path="components/Chatbot.js">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" data-id="omoy2cuw6" data-path="components/Chatbot.js"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} data-id="7jun2q5wq" data-path="components/Chatbot.js"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} data-id="xrmw7o0jf" data-path="components/Chatbot.js"></div>
                  </div>
                </div>
              </div>
          }
            <div ref={messagesEndRef} data-id="ipxijym71" data-path="components/Chatbot.js" />
          </div>
          
          <form onSubmit={handleSubmit} className="border-t border-gray-700 p-3 bg-gray-800" data-id="f8t489312" data-path="components/Chatbot.js">
            <div className="flex" data-id="zhk7v4kva" data-path="components/Chatbot.js">
              <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about product feedback..."
              className="flex-grow bg-gray-700 text-white rounded-l-lg p-2 outline-none border border-gray-600" data-id="znx284fuq" data-path="components/Chatbot.js" />

              <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-r-lg px-4" data-id="6zhmg3m6j" data-path="components/Chatbot.js">

                <i className="fas fa-paper-plane" data-id="yv7507ddt" data-path="components/Chatbot.js"></i>
              </button>
            </div>
          </form>
        </div>
      }
    </>);

};