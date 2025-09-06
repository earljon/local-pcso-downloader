# PCSO and BTC Price Downloader

## Description
A Node.js web application that:
- Downloads PCSO lottery results and stores them in AWS S3
- Fetches real-time BTC/PHP price from Coins.ph API
- Provides REST API endpoints for accessing the data

## Prerequisites
- Node.js 16+
- AWS Account with S3 access
- Chrome browser (for Playwright)
- PM2 (for production deployment)

## Setup Instructions
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd local-pcso-downloader
   ```

2. Install dependencies:r
   ```bash
   npm install
   ```

3. Create `.env` file in project root:
   ```
   AWS_ACCESS_KEY_ID=your_access_key
   AWS_SECRET_ACCESS_KEY=your_secret_key
   AWS_REGION=us-east-1
   ```

## API Endpoints

### PCSO Results
- `GET /pcso` - Downloads latest PCSO results and saves to S3
- Response: HTML content of results page

### BTC Price
- `GET /btc` - Fetches current BTC/PHP price
- Response: Current price as plain text
- Example: `6209714.6`

## Production Deployment with PM2

Start the application:
```bash
pm2 start index.js --name pcso-downloader
```

Useful PM2 commands:
```bash
pm2 restart pcso-downloader   # Restart app
pm2 logs pcso-downloader      # View logs
pm2 status                    # Check status
pm2 save                      # Save current apps
```

Configure PM2 startup on boot (MacOS):
```bash
pm2 startup launchd
```

Remove startup configuration:
```bash
pm2 unstartup launchd
```

## Development
Start the development server:
```bash
npm start
```
Server runs at `http://localhost:3000`

## License
MIT License