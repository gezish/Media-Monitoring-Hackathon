# Media Monitoring Platform - Local Development Guide

This document provides instructions for setting up and running the Media Monitoring Platform locally and integrating it with the backend services.

## Project Overview

This platform provides media monitoring capabilities including:
- Media source management
- Sentiment analysis
- Alerts system
- Report generation
- User management
- Feedback system
- Chatbot support

## Prerequisites

- Node.js (v14 or later)
- npm (v6 or later)
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Git

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd media-monitoring-platform
```

### 2. Install Dependencies

Since this project uses CDN-loaded libraries (React, React Router, TailwindCSS), you don't need to install them locally. However, you might want to install a lightweight development server:

```bash
npm install -g live-server
```

### 3. Run the Project Locally

```bash
live-server --port=3000
```

This will start a development server at http://localhost:3000

Alternatively, you can use any static file server of your choice.

## Backend Integration

The project is already configured to work with the backend APIs. Here's how the integration works:

### Authentication

Authentication APIs are provided through `window.ezsite.apis`:

```javascript
// Register a new user
const { error } = await window.ezsite.apis.register({
  email: 'user@example.com', 
  password: 'securePassword'
});

// Login
const { error } = await window.ezsite.apis.login({
  email: 'user@example.com', 
  password: 'securePassword'
});

// Get current user info
const { data, error } = await window.ezsite.apis.getUserInfo();

// Logout
const { error } = await window.ezsite.apis.logout();
```

### Database Operations

The application interacts with these database tables:
- Media Sources (ID: 1908)
- Feedbacks (ID: 2934)
- Notifications (ID: 2935)
- Sentiment Alerts (ID: 3136)

Example API usage:

```javascript
// Query data
const { data, error } = await window.ezsite.apis.tablePage(tableId, {
  "PageNo": 1,
  "PageSize": 10,
  "OrderByField": "ID",
  "IsAsc": false,
  "Filters": [
    {
      "name": "user_id",
      "op": "Equal",
      "value": "current_user_id"
    }
  ]
});

// Create new record
const { error } = await window.ezsite.apis.tableCreate(tableId, {
  "name": "New Media Source",
  "source_type": "Social Media",
  "is_active": true,
  // other fields...
});

// Update record
const { error } = await window.ezsite.apis.tableUpdate(tableId, {
  "ID": 1,
  "name": "Updated Name",
  // other fields to update...
});

// Delete record
const { error } = await window.ezsite.apis.tableDelete(tableId, { "ID": 1 });
```

### File Uploads

For uploading logos or other files:

```javascript
// Upload file
const fileInput = document.getElementById('fileInput');
const file = fileInput.files[0];
const { data: storeFileId, error } = await window.ezsite.apis.upload({
  "filename": file.name,
  "file": file
});
```

## Error Handling

The application uses a standardized error handling pattern:

```javascript
try {
  const { data, error } = await window.ezsite.apis.tablePage(tableId, queryParams);
  if (error) throw error;
  // Process data
} catch (error) {
  console.error('Error:', error);
  // Show error to user
}
```

## Environment Configuration

The application automatically detects the current environment:
- Local development: Uses the origin URL for API calls
- Production: Uses the deployed backend URL

## Testing

For local testing, ensure your browser allows cookies for localhost. The authentication system relies on HTTP-only cookies for session management.

## Extending the Platform

### Adding New Features

1. Create new component files in the `/components` directory
2. Update `app.js` to include the new components
3. Add appropriate CSS in the `/styles` directory
4. Link any required tables via appropriate tableId references

### Creating New Tables

If you need additional tables:
1. Determine the table structure (fields, types, relationships)
2. Use the `CreateOrUpdateTable` API to create the table
3. Note the tableId returned for use in your components

## Troubleshooting

- **API Errors**: Check browser console for detailed error messages
- **CORS Issues**: Ensure you're using the correct API endpoints
- **Authentication Problems**: Verify cookies are enabled and tokens are being properly managed