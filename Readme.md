A small web application that fetches ethnicity data from a public API and displays it using a chart and a data table.

How to Run

Install dependencies:

npm install


Start the server:

npm start


Open the browser and go to:

http://localhost:3000

Project Structure
ethnicity-dashboard/
│
├── server.js
├── package.json
│
└── public/
    ├── index.html
    ├── style.css
    └── main.js

Description

server.js is a Node.js proxy server used to fetch data from the API.

Files in the public folder handle the frontend (HTML, CSS, and JavaScript).

The app loads ethnicity data, builds a chart, and shows all results in a table.