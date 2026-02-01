# Flask Application

A simple Flask web application with basic routing, templating, and API endpoints.

## Features
- Home page with index route
- About page
- REST API endpoint (`/api/hello`)
- Responsive UI with CSS styling
- JavaScript integration for API calls

## Installation

1. Install Python 3.8 or higher
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Running the Application

```bash
python app.py
```

The application will start at `http://localhost:5000`

## Project Structure

```
.
├── app.py                 # Main Flask application
├── requirements.txt       # Project dependencies
├── templates/             # HTML templates
│   ├── index.html        # Home page
│   └── about.html        # About page
└── static/               # Static files
    ├── style.css         # Stylesheet
    └── script.js         # Client-side JavaScript
```

## Routes

- `/` - Home page
- `/about` - About page
- `/api/hello` - JSON API endpoint

## Development

The application runs in debug mode, so changes to the code will automatically reload the server.
