const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.url === '/') {
    res.end(JSON.stringify({ app: 'minimal-backend', version: '1.0.0' }));
  } else if (req.url === '/time') {
    res.end(JSON.stringify({ current_time: new Date().toISOString() }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(3000, () => console.log('Server running on http://localhost:3000'));
