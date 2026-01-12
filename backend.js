/*
 * File: backend.js
 * Created Date: Sunday January 11th 2026 05:38:32
 * Author: ristoxxx@github.com
 * -----
 * Last Modified: Sunday January 11th 2026 05:39:08
 * Modified By: ristoxxx@github.com
 * -----
 * Copyright (c) 2026 ristoxxx@github.com
 */
import express from 'express';
import fetch from 'node-fetch';

const app = express();

app.get('/check/opera/:id', async (req, res) => {
  const url = `https://addons.opera.com/en/extensions/details/${req.params.id}/`;

  try {
    const r = await fetch(url);
    res.json({ exists: r.status !== 404 });
  } catch {
    res.json({ exists: false });
  }
});

app.listen(3000);

console.log('Listening on port 3000');