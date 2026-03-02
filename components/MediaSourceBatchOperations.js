// This component handles batch operations for media sources
function MediaSourceBatchOperations({ sources, onClose, onBatchComplete }) {
  const [selectedSources, setSelectedSources] = React.useState([]);
  const [selectAll, setSelectAll] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [successMessage, setSuccessMessage] = React.useState('');
  const [batchAction, setBatchAction] = React.useState(''); // '', 'delete', 'activate', 'deactivate'
  const [confirmationOpen, setConfirmationOpen] = React.useState(false);

  // Handle select all checkbox
  React.useEffect(() => {
    if (selectAll) {
      setSelectedSources(sources.map((source) => source.ID));
    } else if (selectedSources.length === sources.length) {
      // If all were individually selected and then selectAll unchecked
      setSelectedSources([]);
    }
  }, [selectAll, sources]);

  // Update selectAll when all sources get individually selected/deselected
  React.useEffect(() => {
    if (sources.length > 0 && selectedSources.length === sources.length) {
      setSelectAll(true);
    } else if (selectAll && selectedSources.length < sources.length) {
      setSelectAll(false);
    }
  }, [selectedSources, sources, selectAll]);

  // Handle selection of a single source
  const handleSourceSelection = (sourceId) => {
    setSelectedSources((prev) => {
      if (prev.includes(sourceId)) {
        return prev.filter((id) => id !== sourceId);
      } else {
        return [...prev, sourceId];
      }
    });
  };

  // Handle bulk delete
  const handleBulkDelete = async () => {
    if (selectedSources.length === 0) return;

    setLoading(true);
    setError(null);
    setSuccessMessage('');

    try {
      let successful = 0;
      let failed = 0;

      // Process deletions sequentially
      for (const sourceId of selectedSources) {
        try {
          const { error } = await window.ezsite.apis.tableDelete(1908, { ID: sourceId });
          if (error) throw error;
          successful++;
        } catch (err) {
          console.error(`Error deleting source ${sourceId}:`, err);
          failed++;
        }
      }

      if (failed === 0) {
        setSuccessMessage(`Successfully deleted ${successful} media sources.`);
      } else {
        setSuccessMessage(`Deleted ${successful} sources. Failed to delete ${failed} sources.`);
      }

      // Notify parent component to refresh data
      onBatchComplete();

      // Clear selections
      setSelectedSources([]);
      setSelectAll(false);

      // Close confirmation dialog
      setConfirmationOpen(false);
      setBatchAction('');

    } catch (err) {
      console.error('Error during bulk delete:', err);
      setError('Failed to complete bulk delete operation.');
    } finally {
      setLoading(false);
    }
  };

  // Handle bulk activation/deactivation
  const handleBulkStatusChange = async (activate) => {
    if (selectedSources.length === 0) return;

    setLoading(true);
    setError(null);
    setSuccessMessage('');

    try {
      let successful = 0;
      let failed = 0;

      // Get sources data to preserve other fields
      const sourcesToUpdate = sources.filter((source) => selectedSources.includes(source.ID));

      // Process updates sequentially
      for (const source of sourcesToUpdate) {
        try {
          const { error } = await window.ezsite.apis.tableUpdate(1908, {
            ...source,
            is_active: activate
          });

          if (error) throw error;
          successful++;
        } catch (err) {
          console.error(`Error updating source ${source.ID}:`, err);
          failed++;
        }
      }

      if (failed === 0) {
        setSuccessMessage(`Successfully ${activate ? 'activated' : 'deactivated'} ${successful} media sources.`);
      } else {
        setSuccessMessage(`${activate ? 'Activated' : 'Deactivated'} ${successful} sources. Failed to update ${failed} sources.`);
      }

      // Notify parent component to refresh data
      onBatchComplete();

      // Clear selections
      setSelectedSources([]);
      setSelectAll(false);

      // Close confirmation dialog
      setConfirmationOpen(false);
      setBatchAction('');

    } catch (err) {
      console.error(`Error during bulk ${activate ? 'activation' : 'deactivation'}:`, err);
      setError(`Failed to complete bulk ${activate ? 'activation' : 'deactivation'} operation.`);
    } finally {
      setLoading(false);
    }
  };

  // Confirm action with user before executing
  const confirmAction = (action) => {
    setBatchAction(action);
    setConfirmationOpen(true);
  };

  // Execute the confirmed action
  const executeAction = () => {
    switch (batchAction) {
      case 'delete':
        handleBulkDelete();
        break;
      case 'activate':
        handleBulkStatusChange(true);
        break;
      case 'deactivate':
        handleBulkStatusChange(false);
        break;
      default:
        setConfirmationOpen(false);
        setBatchAction('');
    }
  };

  // Cancel confirmation
  const cancelAction = () => {
    setConfirmationOpen(false);
    setBatchAction('');
  };

  // Get action details for confirmation dialog
  const getActionDetails = () => {
    switch (batchAction) {
      case 'delete':
        return {
          title: 'Confirm Deletion',
          message: `Are you sure you want to delete ${selectedSources.length} selected media sources? This action cannot be undone.`,
          icon: 'fa-trash-alt',
          buttonText: 'Delete',
          buttonClass: 'bg-red-600 hover:bg-red-700'
        };
      case 'activate':
        return {
          title: 'Confirm Activation',
          message: `Are you sure you want to activate ${selectedSources.length} selected media sources?`,
          icon: 'fa-check-circle',
          buttonText: 'Activate',
          buttonClass: 'bg-green-600 hover:bg-green-700'
        };
      case 'deactivate':
        return {
          title: 'Confirm Deactivation',
          message: `Are you sure you want to deactivate ${selectedSources.length} selected media sources?`,
          icon: 'fa-times-circle',
          buttonText: 'Deactivate',
          buttonClass: 'bg-yellow-600 hover:bg-yellow-700'
        };
      default:
        return {
          title: 'Confirm Action',
          message: 'Are you sure you want to proceed?',
          icon: 'fa-question-circle',
          buttonText: 'Proceed',
          buttonClass: 'bg-blue-600 hover:bg-blue-700'
        };
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70" data-id="kn1kya9sm" data-path="components/MediaSourceBatchOperations.js">
      <div className="bg-[#1E1E1E] rounded-xl border border-gray-700 w-full max-w-4xl max-h-[90vh] overflow-auto mx-4" data-id="h1x2pbb0x" data-path="components/MediaSourceBatchOperations.js">
        {/* Header with close button */}
        <div className="p-4 sm:p-6 border-b border-gray-700 sticky top-0 bg-[#1E1E1E] z-10 flex justify-between items-center" data-id="g5qg22zlr" data-path="components/MediaSourceBatchOperations.js">
          <div data-id="ssmftfj7o" data-path="components/MediaSourceBatchOperations.js">
            <h2 className="text-2xl font-bold text-white flex items-center" data-id="7mzw9zxp5" data-path="components/MediaSourceBatchOperations.js">
              <i className="fas fa-tasks mr-2 text-[#00E5FF]" data-id="fo5wrsd90" data-path="components/MediaSourceBatchOperations.js"></i>
              Batch Operations
            </h2>
            <p className="text-gray-400 mt-1" data-id="lgg7gp05g" data-path="components/MediaSourceBatchOperations.js">Manage multiple media sources at once</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-[#252525]" data-id="v30yjod9e" data-path="components/MediaSourceBatchOperations.js">

            <i className="fas fa-times text-xl" data-id="clncbz3ps" data-path="components/MediaSourceBatchOperations.js"></i>
          </button>
        </div>
        
        {/* Body content */}
        <div className="p-4 sm:p-6" data-id="dbw9uk7bk" data-path="components/MediaSourceBatchOperations.js">
          {/* Alerts */}
          {error &&
          <div className="mb-4 p-3 bg-red-900/30 border border-red-500 rounded-lg text-red-200" data-id="z5ic8a4yv" data-path="components/MediaSourceBatchOperations.js">
              <i className="fas fa-exclamation-circle mr-2" data-id="x0a4ekro0" data-path="components/MediaSourceBatchOperations.js"></i>
              {error}
            </div>
          }
          
          {successMessage &&
          <div className="mb-4 p-3 bg-green-900/30 border border-green-500 rounded-lg text-green-200" data-id="nr2bm9tbg" data-path="components/MediaSourceBatchOperations.js">
              <i className="fas fa-check-circle mr-2" data-id="g98np97nb" data-path="components/MediaSourceBatchOperations.js"></i>
              {successMessage}
            </div>
          }
          
          {/* Actions toolbar */}
          <div className="mb-6 flex flex-wrap gap-3 items-center justify-between bg-[#252525] p-3 rounded-lg border border-gray-700" data-id="xnndqr7tl" data-path="components/MediaSourceBatchOperations.js">
            <div className="flex items-center" data-id="fzx9mo8gu" data-path="components/MediaSourceBatchOperations.js">
              <input
                type="checkbox"
                id="selectAll"
                checked={selectAll}
                onChange={(e) => setSelectAll(e.target.checked)}
                className="form-checkbox h-5 w-5 text-[#00E5FF] rounded border-gray-600 bg-gray-700 focus:ring-[#00E5FF]" data-id="ixgwqq5l5" data-path="components/MediaSourceBatchOperations.js" />

              <label htmlFor="selectAll" className="ml-2 text-gray-300" data-id="1lw5tkka7" data-path="components/MediaSourceBatchOperations.js">
                Select All ({sources.length})
              </label>
            </div>
            
            <div className="flex flex-wrap gap-2" data-id="dpvz459hb" data-path="components/MediaSourceBatchOperations.js">
              <button
                onClick={() => confirmAction('delete')}
                disabled={selectedSources.length === 0 || loading}
                className={`px-3 py-1.5 rounded-lg flex items-center text-sm ${
                selectedSources.length === 0 || loading ?
                'bg-gray-700 text-gray-500 cursor-not-allowed' :
                'bg-red-600/80 text-white hover:bg-red-600'}`
                } data-id="9ccm31mi5" data-path="components/MediaSourceBatchOperations.js">

                <i className="fas fa-trash-alt mr-1.5" data-id="n0lphqnod" data-path="components/MediaSourceBatchOperations.js"></i>
                Delete
              </button>
              
              <button
                onClick={() => confirmAction('activate')}
                disabled={selectedSources.length === 0 || loading}
                className={`px-3 py-1.5 rounded-lg flex items-center text-sm ${
                selectedSources.length === 0 || loading ?
                'bg-gray-700 text-gray-500 cursor-not-allowed' :
                'bg-green-600/80 text-white hover:bg-green-600'}`
                } data-id="jtrkm7u00" data-path="components/MediaSourceBatchOperations.js">

                <i className="fas fa-check-circle mr-1.5" data-id="gffedm7bb" data-path="components/MediaSourceBatchOperations.js"></i>
                Activate
              </button>
              
              <button
                onClick={() => confirmAction('deactivate')}
                disabled={selectedSources.length === 0 || loading}
                className={`px-3 py-1.5 rounded-lg flex items-center text-sm ${
                selectedSources.length === 0 || loading ?
                'bg-gray-700 text-gray-500 cursor-not-allowed' :
                'bg-yellow-600/80 text-white hover:bg-yellow-600'}`
                } data-id="tmvlpvqs3" data-path="components/MediaSourceBatchOperations.js">

                <i className="fas fa-times-circle mr-1.5" data-id="e8gxn83uc" data-path="components/MediaSourceBatchOperations.js"></i>
                Deactivate
              </button>
            </div>
          </div>
          
          {/* Selection info */}
          <div className="mb-4 text-sm text-gray-400" data-id="ere7q9fx9" data-path="components/MediaSourceBatchOperations.js">
            {selectedSources.length > 0 ?
            `${selectedSources.length} of ${sources.length} sources selected` :
            'No sources selected'}
          </div>
          
          {/* Media sources list */}
          <div className="overflow-x-auto" data-id="9blptmjci" data-path="components/MediaSourceBatchOperations.js">
            <table className="min-w-full bg-[#252525] border border-gray-700 rounded-lg" data-id="3dpurb28t" data-path="components/MediaSourceBatchOperations.js">
              <thead data-id="j7lioxw25" data-path="components/MediaSourceBatchOperations.js">
                <tr className="bg-gray-800" data-id="14fim89c2" data-path="components/MediaSourceBatchOperations.js">
                  <th className="py-3 px-4 text-left text-sm font-medium text-gray-300 w-10" data-id="1o1sohqqa" data-path="components/MediaSourceBatchOperations.js"></th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-gray-300" data-id="gpphmo8rb" data-path="components/MediaSourceBatchOperations.js">Name</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-gray-300" data-id="5cithj8qf" data-path="components/MediaSourceBatchOperations.js">Type</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-gray-300" data-id="sdcp25szk" data-path="components/MediaSourceBatchOperations.js">Status</th>
                  <th className="py-3 px-4 text-left text-sm font-medium text-gray-300" data-id="gt0saoahm" data-path="components/MediaSourceBatchOperations.js">API Key</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700" data-id="tuc8vjt35" data-path="components/MediaSourceBatchOperations.js">
                {sources.map((source) =>
                <tr key={source.ID} className="hover:bg-gray-800" data-id="m1lo2vq1t" data-path="components/MediaSourceBatchOperations.js">
                    <td className="py-3 px-4" data-id="i6kjyngxx" data-path="components/MediaSourceBatchOperations.js">
                      <input
                      type="checkbox"
                      checked={selectedSources.includes(source.ID)}
                      onChange={() => handleSourceSelection(source.ID)}
                      className="form-checkbox h-5 w-5 text-[#00E5FF] rounded border-gray-600 bg-gray-700 focus:ring-[#00E5FF]" data-id="7z14zotgo" data-path="components/MediaSourceBatchOperations.js" />

                    </td>
                    <td className="py-3 px-4 flex items-center" data-id="c8zw05mq7" data-path="components/MediaSourceBatchOperations.js">
                      {source.logo && source.logo !== "" ?
                    <div className="w-8 h-8 rounded bg-gray-700 flex items-center justify-center overflow-hidden border border-gray-600 mr-3" data-id="n00nwb7r7" data-path="components/MediaSourceBatchOperations.js">
                          <img
                        src={`https://placekitten.com/100/100?image=${parseInt(source.logo) % 16}`}
                        alt="Logo"
                        className="max-w-full max-h-full object-contain" data-id="mckpyclwd" data-path="components/MediaSourceBatchOperations.js" />

                        </div> :

                    <div className="w-8 h-8 rounded bg-gray-700 flex items-center justify-center mr-3 text-[#00E5FF]" data-id="650zas9v2" data-path="components/MediaSourceBatchOperations.js">
                          <i className="fas fa-globe" data-id="3ynlutsao" data-path="components/MediaSourceBatchOperations.js"></i>
                        </div>
                    }
                      <span className="text-white" data-id="megykndx3" data-path="components/MediaSourceBatchOperations.js">{source.name}</span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-300" data-id="h605ckdxd" data-path="components/MediaSourceBatchOperations.js">{source.source_type}</td>
                    <td className="py-3 px-4" data-id="rxecnbf4b" data-path="components/MediaSourceBatchOperations.js">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    source.is_active ?
                    'bg-green-900/30 text-green-400' :
                    'bg-gray-700/30 text-gray-400'}`
                    } data-id="07j65pys2" data-path="components/MediaSourceBatchOperations.js">
                        <i className={`fas ${source.is_active ? 'fa-check-circle' : 'fa-times-circle'} mr-1.5`} data-id="do7e78gqx" data-path="components/MediaSourceBatchOperations.js"></i>
                        {source.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-300" data-id="v1mit8vcw" data-path="components/MediaSourceBatchOperations.js">
                      {source.api_key ?
                    <div className="flex items-center" data-id="udmjgpedn" data-path="components/MediaSourceBatchOperations.js">
                          <span className="truncate max-w-[150px]" data-id="ly9cgpsh6" data-path="components/MediaSourceBatchOperations.js">{source.api_key.substring(0, 8)}...</span>
                          <button className="ml-2 text-gray-400 hover:text-[#00E5FF]" data-id="vfkuzehb4" data-path="components/MediaSourceBatchOperations.js">
                            <i className="fas fa-copy" data-id="uyyxb3gxw" data-path="components/MediaSourceBatchOperations.js"></i>
                          </button>
                        </div> :

                    <span className="text-gray-500" data-id="qsok91pl8" data-path="components/MediaSourceBatchOperations.js">—</span>
                    }
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Empty state */}
          {sources.length === 0 &&
          <div className="text-center py-10 text-gray-400" data-id="u7qw4qmm3" data-path="components/MediaSourceBatchOperations.js">
              <i className="fas fa-newspaper text-5xl mb-4" data-id="pi3izdf2e" data-path="components/MediaSourceBatchOperations.js"></i>
              <p data-id="2umw4aow1" data-path="components/MediaSourceBatchOperations.js">No media sources available.</p>
            </div>
          }
        </div>
      </div>
      
      {/* Confirmation Dialog */}
      {confirmationOpen &&
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-70" data-id="w1i0yg7gh" data-path="components/MediaSourceBatchOperations.js">
          <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-700 w-full max-w-md mx-4 modal-container" data-id="6frgcekuw" data-path="components/MediaSourceBatchOperations.js">
            <h3 className="text-xl font-bold text-white mb-4" data-id="gdg72rrhx" data-path="components/MediaSourceBatchOperations.js">
              <i className={`fas ${getActionDetails().icon} text-yellow-500 mr-2`} data-id="k59grpsr4" data-path="components/MediaSourceBatchOperations.js"></i>
              {getActionDetails().title}
            </h3>
            <p className="text-gray-300 mb-6" data-id="tnfrxr227" data-path="components/MediaSourceBatchOperations.js">
              {getActionDetails().message}
            </p>
            <div className="flex justify-end space-x-3" data-id="4cvlkcngk" data-path="components/MediaSourceBatchOperations.js">
              <button
              onClick={cancelAction}
              className="px-4 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-700" data-id="kv0inc2am" data-path="components/MediaSourceBatchOperations.js">

                Cancel
              </button>
              <button
              onClick={executeAction}
              className={`px-4 py-2 ${getActionDetails().buttonClass} text-white rounded-lg flex items-center`} data-id="lslx3istq" data-path="components/MediaSourceBatchOperations.js">

                {loading ?
              <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent border-white mr-2" data-id="luc6bvr7p" data-path="components/MediaSourceBatchOperations.js"></div>
                    Processing...
                  </> :

              <>
                    <i className={`fas ${getActionDetails().icon} mr-2`} data-id="zztwjucjz" data-path="components/MediaSourceBatchOperations.js"></i>
                    {getActionDetails().buttonText}
                  </>
              }
              </button>
            </div>
          </div>
        </div>
      }
    </div>);

}