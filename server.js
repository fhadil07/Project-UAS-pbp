const express = require('express');
const path = require('path');
const router = require('./router/router');
const logging = require('./middleware/logging');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logging);
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', router);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
