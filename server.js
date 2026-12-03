'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data');

// Keep prices authoritative on the server; clients submit item names and quantities only.
const menu = [
  { name: 'Signature Espresso', category: 'Coffee', price: 180 },
  { name: 'Luxury Cappuccino', category: 'Coffee', price: 220 },
  { name: 'Caramel Latte', category: 'Coffee', price: 240 },
  { name: 'Belgian Mocha', category: 'Coffee', price: 260 },
  { name: 'Cold Brew Reserve', category: 'Coffee', price: 210 },
  { name: 'Vanilla Macchiato', category: 'Coffee', price: 200 },
  { name: 'Artisan Club Sandwich', category: 'Food', price: 350 },
  { name: 'Caesar Salad Royale', category: 'Food', price: 300 },
  { name: 'Truffle Penne Pasta', category: 'Food', price: 420 },
  { name: 'English Breakfast', category: 'Food', price: 380 },
  { name: 'Mediterranean Wrap', category: 'Food', price: 360 },
  { name: 'Chocolate Eclair', category: 'Pastries', price: 150 },
  { name: 'NY Cheesecake', category: 'Pastries', price: 180 },
  { name: 'Butter Croissant', category: 'Pastries', price: 120 },
  { name: 'Classic Tiramisu', category: 'Pastries', price: 200 },
  { name: 'Dark Chocolate Brownie', category: 'Pastries', price: 140 },
  { name: 'Berry Tart', category: 'Pastries', price: 170 },
  { name: 'Fresh Orange Juice', category: 'Beverages', price: 120 },
  { name: 'Iced Tea Selection', category: 'Beverages', price: 140 },
  { name: 'Hot Chocolate Luxe', category: 'Beverages', price: 180 },
  { name: 'Tropical Smoothie', category: 'Beverages', price: 160 },
  { name: 'Fresh Lemonade', category: 'Beverages', price: 100 }
];

fs.mkdirSync(DATA_DIR, { recursive: true });

// The current frontend contains inline scripts and third-party media embeds. Helmet's other
// security headers remain enabled; CSP should be tightened if the frontend is later externalized.
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '20kb', strict: true }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: 'draft-7', legacyHeaders: false }));

function cleanText(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function validEmail(value) {
  return typeof value === 'string' && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function persistRecord(filename, record) {
  const destination = path.join(DATA_DIR, filename);
  await fs.promises.appendFile(destination, `${JSON.stringify(record)}\n`, { encoding: 'utf8', mode: 0o600 });
}

function apiError(res, status, message) {
  return res.status(status).json({ error: message });
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'blends-brew', timestamp: new Date().toISOString() });
});

app.get('/api/menu', (_req, res) => {
  res.json({ currency: 'INR', items: menu });
});

app.post('/api/orders', async (req, res, next) => {
  try {
    const { items, customer } = req.body || {};
    if (!Array.isArray(items) || items.length < 1 || items.length > 30) {
      return apiError(res, 400, 'Add between 1 and 30 different menu items.');
    }

    const normalized = [];
    const seen = new Set();
    for (const entry of items) {
      const name = cleanText(entry?.name, 100);
      const quantity = Number(entry?.quantity);
      const product = menu.find((item) => item.name === name);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 50 || seen.has(name)) {
        return apiError(res, 400, 'One or more order items are invalid.');
      }
      seen.add(name);
      normalized.push({ name: product.name, quantity, unitPrice: product.price, lineTotal: product.price * quantity });
    }

    const order = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      items: normalized,
      total: normalized.reduce((sum, item) => sum + item.lineTotal, 0),
      customer: {
        name: cleanText(customer?.name, 100),
        phone: cleanText(customer?.phone, 30),
        email: validEmail(customer?.email) ? customer.email.trim().toLowerCase() : ''
      },
      status: 'received'
    };
    await persistRecord('orders.jsonl', order);
    return res.status(201).json({ message: 'Order received. The cafe team will contact you shortly.', order });
  } catch (error) {
    return next(error);
  }
});

app.post('/api/reservations', async (req, res, next) => {
  try {
    const body = req.body || {};
    const name = cleanText(body.name, 100);
    const email = cleanText(body.email, 254).toLowerCase();
    const phone = cleanText(body.phone, 30);
    const date = cleanText(body.date, 10);
    const time = cleanText(body.time, 5);
    const guests = Number(body.guests);
    const occasion = cleanText(body.occasion, 80);
    const requests = cleanText(body.requests, 1000);

    if (name.length < 2 || !validEmail(email)) return apiError(res, 400, 'Enter your name and a valid email address.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00`))) return apiError(res, 400, 'Choose a valid reservation date.');
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return apiError(res, 400, 'Choose a valid reservation time.');
    if (!Number.isInteger(guests) || guests < 1 || guests > 50) return apiError(res, 400, 'Guest count must be between 1 and 50.');

    const reservation = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      name,
      email,
      phone,
      date,
      time,
      guests,
      occasion,
      requests,
      status: 'received'
    };
    await persistRecord('reservations.jsonl', reservation);
    return res.status(201).json({ message: 'Reservation request received.', reservation: { id: reservation.id, status: reservation.status } });
  } catch (error) {
    return next(error);
  }
});

// Inject a tiny adapter into the existing static site so reservation and checkout submissions
// use these endpoints without changing the existing large frontend bundle.
app.get(['/', '/index.html'], (req, res, next) => {
  fs.promises.readFile(path.join(ROOT, 'index.html'), 'utf8')
    .then((html) => {
      const script = '<script src="/backend-client.js" defer></script>';
      const output = html.includes('/backend-client.js') ? html : html.replace('</body>', `${script}\n</body>`);
      res.type('html').send(output);
    })
    .catch(next);
});

app.use(express.static(ROOT, { dotfiles: 'ignore', index: false, maxAge: process.env.NODE_ENV === 'production' ? '1h' : 0 }));
app.use('/api', (_req, res) => apiError(res, 404, 'API endpoint not found.'));
app.use((error, _req, res, _next) => {
  console.error('Request failed:', error);
  if (res.headersSent) return;
  if (error instanceof SyntaxError && Object.hasOwn(error, 'body')) return apiError(res, 400, 'Request body must be valid JSON.');
  return apiError(res, 500, 'Something went wrong. Please try again.');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Blend & Brews server listening on port ${PORT}`);
});
