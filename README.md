# Node.js Website

A basic Node.js website built with Express.js, HTML, CSS, and JavaScript.

## Features

- Express.js backend server
- Static file serving
- API endpoint example
- Responsive design with gradient background
- Interactive button that fetches data from the API

## Project Structure

```
.
├── public/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## Requirements

- Node.js (v14 or higher)
- npm

## Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd webapp
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Development

### Start the server in development mode (with auto-reload):
```bash
npm run dev
```

### Start the server in production mode:
```bash
npm start
```

The server will run on `http://localhost:3000`

## How It Works

1. **Backend (server.js)**: 
   - Uses Express to create a web server
   - Serves static files from the `public` folder
   - Provides an API endpoint at `/api/hello`

2. **Frontend (public/)**:
   - `index.html`: Main HTML structure
   - `css/style.css`: Styling with gradient background
   - `js/script.js`: Client-side JavaScript for interactivity

3. **Interaction**: 
   - Click the button on the page to fetch a message from the API
   - The response is displayed below the button

## Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon (auto-reload on file changes)

## Technologies Used

- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **HTML5**: Frontend structure
- **CSS3**: Styling
- **Vanilla JavaScript**: Client-side interactivity

## License

MIT

## Author

Created with Node.js and Express.js
