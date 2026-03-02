// This component handles exporting media sources data to CSV or JSON formats
function MediaSourceExport({ sources, onClose }) {
  const [exportFormat, setExportFormat] = React.useState('csv');
  const [exportSelection, setExportSelection] = React.useState('all');
  const [selectedFields, setSelectedFields] = React.useState([
  'name', 'source_type', 'is_active', 'api_key', 'connection_details']
  );
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [exportPreview, setExportPreview] = React.useState('');

  // Field configuration for export options
  const availableFields = [
  { id: 'name', label: 'Source Name', checked: true },
  { id: 'source_type', label: 'Source Type', checked: true },
  { id: 'is_active', label: 'Active Status', checked: true },
  { id: 'api_key', label: 'API Key', checked: true },
  { id: 'connection_details', label: 'Connection Details', checked: true },
  { id: 'logo', label: 'Logo ID', checked: false },
  { id: 'user_id', label: 'User ID', checked: false },
  { id: 'ID', label: 'Source ID', checked: false }];


  // Toggle field selection
  const toggleField = (fieldId) => {
    setSelectedFields((prev) => {
      if (prev.includes(fieldId)) {
        return prev.filter((id) => id !== fieldId);
      } else {
        return [...prev, fieldId];
      }
    });
  };

  // Select or deselect all fields
  const toggleAllFields = (select) => {
    if (select) {
      setSelectedFields(availableFields.map((field) => field.id));
    } else {
      setSelectedFields([]);
    }
  };

  // Generate CSV data from sources
  const generateCSV = (data) => {
    if (!data || data.length === 0 || selectedFields.length === 0) {
      return '';
    }

    // Create header row
    const headers = selectedFields.map((field) => {
      const fieldConfig = availableFields.find((f) => f.id === field);
      return fieldConfig ? fieldConfig.label : field;
    });

    // Create CSV rows
    const rows = data.map((item) => {
      return selectedFields.map((field) => {
        let value = item[field];

        // Handle special cases
        if (field === 'is_active') {
          value = value ? 'Active' : 'Inactive';
        }

        // Handle values that need quoting (contain commas, quotes, or newlines)
        if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
          // Escape quotes by doubling them and wrap in quotes
          value = `"${value.replace(/"/g, '""')}"`;
        }

        return value !== undefined && value !== null ? value : '';
      }).join(',');
    });

    // Combine header and rows
    return [headers.join(','), ...rows].join('\n');
  };

  // Generate JSON data from sources
  const generateJSON = (data) => {
    if (!data || data.length === 0 || selectedFields.length === 0) {
      return '';
    }

    // Filter objects to only include selected fields
    const filteredData = data.map((item) => {
      const filteredItem = {};
      selectedFields.forEach((field) => {
        filteredItem[field] = item[field];
      });
      return filteredItem;
    });

    return JSON.stringify(filteredData, null, 2);
  };

  // Update preview when format or selections change
  React.useEffect(() => {
    if (!sources || sources.length === 0) {
      setExportPreview('No data available for preview');
      return;
    }

    try {
      // Limit preview to first 3 items
      const previewData = sources.slice(0, 3);

      if (exportFormat === 'csv') {
        setExportPreview(generateCSV(previewData));
      } else {
        setExportPreview(generateJSON(previewData));
      }
    } catch (err) {
      console.error('Error generating preview:', err);
      setExportPreview('Error generating preview');
    }
  }, [sources, exportFormat, selectedFields]);

  // Download the export file
  const handleExport = () => {
    setLoading(true);
    setError(null);

    try {
      // Generate export data
      let exportData;
      let mimeType;
      let fileExtension;

      if (exportFormat === 'csv') {
        exportData = generateCSV(sources);
        mimeType = 'text/csv';
        fileExtension = 'csv';
      } else {
        exportData = generateJSON(sources);
        mimeType = 'application/json';
        fileExtension = 'json';
      }

      if (!exportData) {
        throw new Error('No data to export');
      }

      // Create file for download
      const blob = new Blob([exportData], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      // Generate filename
      const date = new Date().toISOString().split('T')[0];
      link.download = `media-sources-export-${date}.${fileExtension}`;

      // Trigger download
      document.body.appendChild(link);
      link.click();

      // Clean up
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setLoading(false);
    } catch (err) {
      console.error('Error exporting data:', err);
      setError(`Failed to export data: ${err.message}`);
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70" data-id="yfearwbqq" data-path="components/MediaSourceExport.js">
      <div className="bg-[#1E1E1E] rounded-xl border border-gray-700 w-full max-w-4xl max-h-[90vh] overflow-auto mx-4" data-id="b1ca24e1p" data-path="components/MediaSourceExport.js">
        {/* Header with close button */}
        <div className="p-4 sm:p-6 border-b border-gray-700 sticky top-0 bg-[#1E1E1E] z-10 flex justify-between items-center" data-id="cjk88lcui" data-path="components/MediaSourceExport.js">
          <div data-id="0xygnewdl" data-path="components/MediaSourceExport.js">
            <h2 className="text-2xl font-bold text-white flex items-center" data-id="094hm0i4f" data-path="components/MediaSourceExport.js">
              <i className="fas fa-file-export mr-2 text-[#00E5FF]" data-id="h1u7rjf0b" data-path="components/MediaSourceExport.js"></i>
              Export Media Sources
            </h2>
            <p className="text-gray-400 mt-1" data-id="tp6zlsver" data-path="components/MediaSourceExport.js">Download your data for backup or reporting</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-[#252525]" data-id="48dy38lfr" data-path="components/MediaSourceExport.js">

            <i className="fas fa-times text-xl" data-id="zsggm4y9n" data-path="components/MediaSourceExport.js"></i>
          </button>
        </div>
        
        {/* Body content */}
        <div className="p-4 sm:p-6" data-id="6hc7ftve9" data-path="components/MediaSourceExport.js">
          {/* Alerts */}
          {error &&
          <div className="mb-4 p-3 bg-red-900/30 border border-red-500 rounded-lg text-red-200" data-id="0314zs67m" data-path="components/MediaSourceExport.js">
              <i className="fas fa-exclamation-circle mr-2" data-id="g3dera7z7" data-path="components/MediaSourceExport.js"></i>
              {error}
            </div>
          }
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-id="xqk4vmjke" data-path="components/MediaSourceExport.js">
            {/* Export options column */}
            <div className="md:col-span-1 space-y-6" data-id="kzmuc7su5" data-path="components/MediaSourceExport.js">
              {/* Format selection */}
              <div className="bg-[#252525] p-4 rounded-lg border border-gray-700" data-id="j874e72no" data-path="components/MediaSourceExport.js">
                <h3 className="text-lg font-semibold text-white mb-3" data-id="b1yfrpfti" data-path="components/MediaSourceExport.js">Export Format</h3>
                <div className="space-y-2" data-id="jb80adu9j" data-path="components/MediaSourceExport.js">
                  <label className="flex items-center" data-id="blue3adxl" data-path="components/MediaSourceExport.js">
                    <input
                      type="radio"
                      name="format"
                      value="csv"
                      checked={exportFormat === 'csv'}
                      onChange={() => setExportFormat('csv')}
                      className="form-radio h-4 w-4 text-[#00E5FF] focus:ring-[#00E5FF] bg-gray-700 border-gray-500" data-id="bp10jaggh" data-path="components/MediaSourceExport.js" />

                    <span className="ml-2 text-gray-300" data-id="b3u5ps5yg" data-path="components/MediaSourceExport.js">CSV (.csv)</span>
                  </label>
                  <label className="flex items-center" data-id="wwynoqmrh" data-path="components/MediaSourceExport.js">
                    <input
                      type="radio"
                      name="format"
                      value="json"
                      checked={exportFormat === 'json'}
                      onChange={() => setExportFormat('json')}
                      className="form-radio h-4 w-4 text-[#00E5FF] focus:ring-[#00E5FF] bg-gray-700 border-gray-500" data-id="phi5k0l5z" data-path="components/MediaSourceExport.js" />

                    <span className="ml-2 text-gray-300" data-id="4a4t5how3" data-path="components/MediaSourceExport.js">JSON (.json)</span>
                  </label>
                </div>
              </div>
              
              {/* Field selection */}
              <div className="bg-[#252525] p-4 rounded-lg border border-gray-700" data-id="ilamyr2cg" data-path="components/MediaSourceExport.js">
                <div className="flex justify-between items-center mb-3" data-id="j0emn0fmm" data-path="components/MediaSourceExport.js">
                  <h3 className="text-lg font-semibold text-white" data-id="nddr78q8l" data-path="components/MediaSourceExport.js">Fields to Export</h3>
                  <div className="flex space-x-2" data-id="o9ee6mcef" data-path="components/MediaSourceExport.js">
                    <button
                      onClick={() => toggleAllFields(true)}
                      className="text-xs px-2 py-1 text-[#00E5FF] hover:text-white" data-id="gjmjjjphy" data-path="components/MediaSourceExport.js">

                      Select All
                    </button>
                    <button
                      onClick={() => toggleAllFields(false)}
                      className="text-xs px-2 py-1 text-[#00E5FF] hover:text-white" data-id="ro3ig3vrr" data-path="components/MediaSourceExport.js">

                      Deselect All
                    </button>
                  </div>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-2" data-id="3hetnezzl" data-path="components/MediaSourceExport.js">
                  {availableFields.map((field) =>
                  <label key={field.id} className="flex items-center" data-id="3jw6wfbx4" data-path="components/MediaSourceExport.js">
                      <input
                      type="checkbox"
                      checked={selectedFields.includes(field.id)}
                      onChange={() => toggleField(field.id)}
                      className="form-checkbox h-4 w-4 text-[#00E5FF] focus:ring-[#00E5FF] bg-gray-700 border-gray-500 rounded" data-id="2wopftjwl" data-path="components/MediaSourceExport.js" />

                      <span className="ml-2 text-gray-300" data-id="uksj0xb4a" data-path="components/MediaSourceExport.js">{field.label}</span>
                    </label>
                  )}
                </div>
              </div>
              
              {/* Export button */}
              <button
                onClick={handleExport}
                disabled={loading || selectedFields.length === 0}
                className={`w-full px-4 py-3 rounded-lg font-medium flex items-center justify-center ${
                loading || selectedFields.length === 0 ?
                'bg-gray-700 text-gray-400 cursor-not-allowed' :
                'bg-gradient-to-r from-[#6200EA] to-[#00E5FF] text-white hover:opacity-90'}`
                } data-id="at42vmwzn" data-path="components/MediaSourceExport.js">

                {loading ?
                <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-t-transparent border-white mr-2" data-id="djev22av8" data-path="components/MediaSourceExport.js"></div>
                    Exporting...
                  </> :

                <>
                    <i className="fas fa-download mr-2" data-id="0xmola0cs" data-path="components/MediaSourceExport.js"></i>
                    Export {sources.length} Media Sources
                  </>
                }
              </button>
            </div>
            
            {/* Preview column */}
            <div className="md:col-span-2" data-id="xmxik5lsq" data-path="components/MediaSourceExport.js">
              <div className="bg-[#252525] p-4 rounded-lg border border-gray-700 h-full" data-id="l4047uhtt" data-path="components/MediaSourceExport.js">
                <h3 className="text-lg font-semibold text-white mb-3" data-id="5v43urcks" data-path="components/MediaSourceExport.js">Export Preview</h3>
                
                <div className="text-xs text-gray-400 mb-2" data-id="wksbd3yda" data-path="components/MediaSourceExport.js">
                  Preview of first 3 records (of {sources.length} total)
                </div>
                
                <div className="bg-gray-800 rounded-lg p-4 h-[350px] overflow-auto" data-id="4jnzme2fv" data-path="components/MediaSourceExport.js">
                  <pre className="text-gray-300 whitespace-pre-wrap" data-id="309beqqcb" data-path="components/MediaSourceExport.js">
                    {exportPreview || 'No data available for preview'}
                  </pre>
                </div>
                
                <div className="mt-4 text-sm text-gray-400" data-id="w1k7ymhj1" data-path="components/MediaSourceExport.js">
                  <p className="mb-2" data-id="kcw3yvvlt" data-path="components/MediaSourceExport.js">
                    <i className="fas fa-info-circle mr-1 text-[#00E5FF]" data-id="p0z5xokir" data-path="components/MediaSourceExport.js"></i>
                    {exportFormat === 'csv' ?
                    'CSV files can be opened in Excel, Google Sheets, or any spreadsheet software.' :

                    'JSON files are ideal for data interchange and can be imported into various systems.'
                    }
                  </p>
                  <p data-id="vhi9vnolg" data-path="components/MediaSourceExport.js">
                    {selectedFields.length === 0 ?
                    <span className="text-yellow-400" data-id="zz5agt87p" data-path="components/MediaSourceExport.js">
                        <i className="fas fa-exclamation-triangle mr-1" data-id="qd6gria70" data-path="components/MediaSourceExport.js"></i>
                        Please select at least one field to export.
                      </span> :

                    <span data-id="51l5pnrjw" data-path="components/MediaSourceExport.js">
                        The export will include {selectedFields.length} field{selectedFields.length !== 1 ? 's' : ''} for each record.
                      </span>
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}