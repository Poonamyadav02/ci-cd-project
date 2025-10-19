// super simple check (no test framework required)
const http = require('http');

http.get({ hostname: 'example.com', path: '/' }, res => {
  console.log('Test ok, got status:', res.statusCode);
  process.exit(0);
}).on('error', () => process.exit(1));
