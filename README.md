# Bank Statement Analyzer Frontend

A React single-page application for uploading bank statements, converting PDF statements into CSV, checking the backend connection, and reviewing categorized debit transactions by date.

The frontend is designed to work with a Spring Boot backend available at `http://localhost:8080/api/v1`.

## Features

- **Dashboard** - checks backend availability through the `/test` endpoint
- **CSV upload** - sends a bank statement CSV to the transaction import API
- **PDF conversion** - uploads a PDF statement and downloads the converted CSV file
- **Transaction analysis** - searches transactions within a date range and totals debit transactions
- **Category breakdown** - groups expenses by category and displays expandable transaction details
- **Responsive Bootstrap styling** - uses Bootstrap 5 components and custom application styles

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Build tool | Vite 8 |
| HTTP client | Axios |
| Styling | Bootstrap 5.3 and custom CSS |
| Linting | Oxlint |
| Module format | ECMAScript modules |

## Architecture

The application uses React state for page navigation rather than a separate router.

```text
src/
├── components/
│   ├── Navbar.jsx
│   └── Sidebar.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   ├── UploadPdf.jsx
│   └── UploadStatement.jsx
├── services/
│   └── api.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

- `App.jsx` owns the active page and renders the selected screen.
- `Sidebar.jsx` provides the navigation controls.
- `pages/` contains feature-level React components.
- `services/api.js` centralizes Axios configuration and backend calls.
- `main.jsx` mounts the React application and imports Bootstrap.

## Prerequisites

- Node.js
- npm
- The Spring Boot backend running on port `8080`
- Backend CORS support for the frontend origin, typically `http://localhost:5173`

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/vhalili-dev/bank-statement-analyzer-frontend.git
   cd bank-statement-analyzer-frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Spring Boot backend at:

   ```text
   http://localhost:8080
   ```

4. Start the Vite development server:

   ```bash
   npm run dev
   ```

5. Open the URL printed by Vite, normally:

   ```text
   http://localhost:5173
   ```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot module replacement |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs Oxlint |

## Backend API

The base URL is defined in `src/services/api.js`:

```text
http://localhost:8080/api/v1
```

| Method | Endpoint | Purpose | Request / response |
| --- | --- | --- | --- |
| `GET` | `/test` | Backend health check | Expects a JSON object containing `message` |
| `POST` | `/transactions/upload` | Imports a CSV statement | Multipart field: `file`; expects transaction import results |
| `POST` | `/pdftocsv` | Converts a PDF statement | Multipart field: `file`; returns a CSV blob |
| `GET` | `/analyzer/byDate` | Retrieves transactions in a date range | Query parameters: `fromDate`, `toDate` |

For CSV uploads, the frontend supports `.csv` files. The PDF flow supports `.pdf` files and downloads the returned data as `bank-statement.csv`.

### Transaction Response

The CSV upload screen expects an import result shaped like:

```json
{
  "successfulTransactions": 42,
  "errors": []
}
```

The date-range screen consumes transactions and uses the following fields:

```text
id
transactionDate
description
amount
transactionType
category
```

Only transactions with `transactionType: "DEBIT"` are included in expense totals and category summaries.

## Configuration

The API URL is currently hard-coded in `src/services/api.js`. There is no environment-file configuration yet.

To use a different backend, update:

```js
const api = axios.create({
  baseURL: 'http://localhost:8080/api/v1'
});
```

Axios is also used for all backend communication, so this file is the central integration point.

## Build and Deployment

Create an optimized static build:

```bash
npm run build
```

Deploy the contents of `dist/` to a static web host. Configure the backend URL before deployment because the application currently uses a fixed local API address.

If the frontend and backend are hosted on different origins, enable CORS on the backend for the deployed frontend origin.

## Known Limitations

- The **Reports** sidebar item is not implemented. Selecting it references an undefined `Reports` component.
- No environment-based API configuration is provided.
- The upload pages do not disable submission while requests are in progress.
- PDF and CSV upload responses have limited user-facing error handling.
- Transaction fetching state and error handling are not fully used on the Transactions page.
- There is no automated test suite in the current repository.

## License

No license file is currently included in this repository.
