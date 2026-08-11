const express  = require('express');
const cors     = require('cors');
const crypto   = require('crypto');
const Razorpay = require('razorpay');
require('dotenv').config();

const pool = require('./db');
const app  = express();

// ─────────────────────────────────────────────
// Razorpay instance (test or live keys from .env)
// ─────────────────────────────────────────────
const razorpay = (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET)
  ? new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    })
  : null;

app.use(cors());
app.use(express.json());

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────
function cleanUrl(url) {
  if (!url) return null;
  return String(url).replace(/^'+|'+$/g, '').trim() || null;
}

function makeSlug(name) {
  return name.toLowerCase().replace(/\s+/g, '-');
}

const https = require('https');

// ─────────────────────────────────────────────
// Fast2SMS Integration (Real-time OTP)
// ─────────────────────────────────────────────
async function sendDeliveryOTP(mobileNumber, otp, orderRef) {
  // TODO: PASTE YOUR FAST2SMS API KEY HERE
  const apiKey = process.env.FAST2SMS_API_KEY || 'YOUR_FAST2SMS_API_KEY_HERE';
  
  if (!apiKey || apiKey === 'YOUR_FAST2SMS_API_KEY_HERE') {
    console.log('[Fast2SMS] API key not configured. Skipping real SMS.');
    console.log(`[Fast2SMS] TEST MODE OTP - Mobile: ${mobileNumber} | OTP: ${otp} | Order: ${orderRef}`);
    return;
  }
  
  if (!mobileNumber) {
    console.log('[Fast2SMS] No mobile number provided. Skipping real SMS.');
    return;
  }
  
  try {
    const message = `Your AssistiveKart delivery OTP for order ${orderRef} is ${otp}. Please share this with the delivery agent to receive your package.`;
    const url = `https://www.fast2sms.com/dev/bulkV2?authorization=${apiKey}&message=${encodeURIComponent(message)}&language=english&route=q&numbers=${mobileNumber}`;
    
    https.get(url, (resp) => {
      let data = '';
      resp.on('data', (chunk) => { data += chunk; });
      resp.on('end', () => {
        console.log('[Fast2SMS] SMS Sent Response:', data);
      });
    }).on("error", (err) => {
      console.error('[Fast2SMS] Failed to send SMS:', err.message);
    });
  } catch (error) {
    console.error('[Fast2SMS] Unexpected error:', error);
  }
}

// ─────────────────────────────────────────────
// Static metadata keyed by EXACT category slug
// (slug = LOWER(REPLACE(category_name,' ','-')))
// ─────────────────────────────────────────────
const CAT_META = {
  'mobility-aids': {
    icon: 'PersonStanding',
    image: 'https://ik.imagekit.io/stringStackDivya/Mobility%20Aids/Manual%20wheelchairs.jpg',
    description: 'Wheelchairs, walkers, crutches and rollators for everyday independence',
  },
  'prosthetics-and-orthotics': {
    icon: 'Shield',
    image: 'https://ik.imagekit.io/StringStackPrasanna/below_prosthleg.png',
    description: 'Artificial limbs, braces, supports and orthopedic insoles',
  },
  'hearing-assistance': {
    icon: 'Ear',
    image: 'https://ik.imagekit.io/StringStackPrasanna/behideear.jpg',
    description: 'Hearing aids, amplifiers, batteries and ear protection',
  },
  'vision-assistance': {
    icon: 'Eye',
    image: 'https://ik.imagekit.io/Stringstackpratt/pics/flodable_cane.jpg',
    description: 'White canes, braille tools, magnifiers and talking watches',
  },
  'daily-living-aids': {
    icon: 'Hand',
    image: 'https://ik.imagekit.io/Stringstackpratt/pics/adaptive_curved_spoon.jpg',
    description: 'Adaptive cutlery, reachers, dressing aids and jar openers',
  },
  'bathroom-safty': {
    icon: 'ShowerHead',
    image: 'https://ik.imagekit.io/Stringstackpratt/pics/showerchair_backrest.webp',
    description: 'Shower chairs, toilet rails, grab bars and non-slip mats',
  },
  'bedroom-and-patient-care': {
    icon: 'BedDouble',
    image: 'https://ik.imagekit.io/StringStackPrasanna/manualhospitalbed.webp',
    description: 'Hospital beds, bed rails, patient lifts and commodes',
  },
  'exercise-and-rehabilitation': {
    icon: 'Dumbbell',
    image: 'https://ik.imagekit.io/StringStackPrasanna/mediumreistanceband.jpeg',
    description: 'Therapy bands, hand exercisers, balance boards and pedal exercisers',
  },
  'cushions-and-comforts': {
    icon: 'Sofa',
    image: 'https://ik.imagekit.io/StringStackPrasanna/memoryfoamcushion.jpeg',
    description: 'Wheelchair cushions, seat cushions, neck pillows and lumbar supports',
  },
  'smart-assistive-devices': {
    icon: 'Cpu',
    image: 'https://ik.imagekit.io/StringStackPrasanna/smartgpswithsim.webp',
    description: 'GPS trackers, SOS pendants, voice assistants and smart wheelchairs',
  },
  'kids-assistive-products': {
    icon: 'Baby',
    image: 'https://ik.imagekit.io/StringStackPrasanna/pediatricwheelchair.jpg',
    description: 'Pediatric wheelchairs, kids walkers, orthopedic shoes and therapy toys',
  },
  'medical-supplies': {
    icon: 'Activity',
    image: 'https://ik.imagekit.io/StringStackPrasanna/digitalbloodpressuremonitor.jpeg',
    description: 'Blood pressure monitors, glucometers, thermometers and first aid kits',
  },
};

// ─────────────────────────────────────────────
// Base JOIN query – one row per product
// ─────────────────────────────────────────────
const BASE_SELECT = `
  SELECT
    p.product_id,
    p.name,
    p.description,
    p.price,
    p.stock,
    p.sub_category_id,
    p.created_at,
    s.sub_category_name,
    LOWER(REPLACE(s.sub_category_name, ' ', '-')) AS sub_category_slug,
    c.category_id,
    c.category_name,
    LOWER(REPLACE(c.category_name, ' ', '-'))     AS category_slug,
    d.brand,
    d.mrp,
    d.discount,
    d.rating,
    d.rating_count,
    d.sales_count,
    d.is_trending,
    d.is_new,
    d.is_bestseller,
    d.warranty,
    d.return_policy,
    d.delivery_info,
    d.keywords
  FROM products p
  JOIN sub_category   s ON p.sub_category_id = s.sub_category_id
  JOIN categories     c ON s.category_id     = c.category_id
  LEFT JOIN product_details d ON p.product_id = d.product_id
`;

// ─────────────────────────────────────────────
// Build product response object (fetches images separately)
// ─────────────────────────────────────────────
async function buildProduct(row) {
  if (!row) return null;

  const [imgRows] = await pool.query(
    'SELECT img_url FROM productimages WHERE product_id = ? ORDER BY imageid ASC',
    [row.product_id]
  );

  const images    = imgRows.map(r => cleanUrl(r.img_url)).filter(Boolean);
  const mainImage = images[0] || null;

  return {
    id:              row.product_id,
    title:           row.name,
    price:           Number(row.price    || 0),
    mrp:             Number(row.mrp      || row.price || 0),
    discount:        Number(row.discount || 0),
    rating:          Number(row.rating   || 0),
    ratingCount:     Number(row.rating_count || 0),
    salesCount:      Number(row.sales_count  || 0),
    category:        row.category_name       || null,
    categorySlug:    row.category_slug       || null,
    subCategory:     row.sub_category_name   || null,
    subCategorySlug: row.sub_category_slug   || null,
    subCategoryId:   row.sub_category_id,
    image:           mainImage,
    imageUrl:        mainImage,
    images:          images.length ? images : [],
    description:     row.description || '',
    brand:           row.brand        || 'AssistiveKart',
    isNew:           Boolean(row.is_new),
    isTrending:      Boolean(row.is_trending),
    isBestseller:    Boolean(row.is_bestseller),
    stock:           Number(row.stock || 0),
    warranty:        row.warranty      || null,
    returnPolicy:    row.return_policy || null,
    deliveryInfo:    row.delivery_info || null,
    keywords:        row.keywords      || null,
    features:        [],
    specifications:  {},
  };
}

// ─────────────────────────────────────────────
// PRODUCTS
// ─────────────────────────────────────────────

// GET /api/products
// Query params: category (slug), subcategory (slug), search, sort, minPrice, maxPrice
app.get('/api/products', async (req, res) => {
  try {
    const { category, subcategory, search, sort, minPrice, maxPrice } = req.query;

    let sql    = BASE_SELECT + ' WHERE 1=1';
    const params = [];

    if (category) {
      sql += ' AND LOWER(REPLACE(c.category_name, \' \', \'-\')) = ?';
      params.push(category.toLowerCase());
    }
    if (subcategory) {
      sql += ' AND LOWER(REPLACE(s.sub_category_name, \' \', \'-\')) = ?';
      params.push(subcategory.toLowerCase());
    }
    if (search) {
      sql += ' AND (p.name LIKE ? OR p.description LIKE ? OR d.brand LIKE ? OR d.keywords LIKE ? OR s.sub_category_name LIKE ? OR c.category_name LIKE ?)';
      const like = `%${search}%`;
      params.push(like, like, like, like, like, like);
    }
    if (minPrice) { sql += ' AND p.price >= ?'; params.push(Number(minPrice)); }
    if (maxPrice) { sql += ' AND p.price <= ?'; params.push(Number(maxPrice)); }

    if      (sort === 'price_asc')  sql += ' ORDER BY p.price ASC';
    else if (sort === 'price_desc') sql += ' ORDER BY p.price DESC';
    else if (sort === 'price-low')  sql += ' ORDER BY p.price ASC';
    else if (sort === 'price-high') sql += ' ORDER BY p.price DESC';
    else if (sort === 'rating')     sql += ' ORDER BY d.rating DESC';
    else if (sort === 'newest')     sql += ' ORDER BY p.created_at DESC';
    else                            sql += ' ORDER BY p.product_id ASC';

    const [rows] = await pool.query(sql, params);
    const products = await Promise.all(rows.map(buildProduct));
    res.json(products);
  } catch (err) {
    console.error('GET /api/products error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/trending
app.get('/api/products/trending', async (req, res) => {
  try {
    const [rows] = await pool.query(BASE_SELECT + ' WHERE d.is_trending = 1 ORDER BY d.rating DESC LIMIT 8');
    res.json(await Promise.all(rows.map(buildProduct)));
  } catch (err) {
    console.error('GET /api/products/trending error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/new
app.get('/api/products/new', async (req, res) => {
  try {
    const [rows] = await pool.query(BASE_SELECT + ' WHERE d.is_new = 1 ORDER BY p.created_at DESC LIMIT 8');
    res.json(await Promise.all(rows.map(buildProduct)));
  } catch (err) {
    console.error('GET /api/products/new error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/:id/related
app.get('/api/products/:id/related', async (req, res) => {
  try {
    const [base] = await pool.query('SELECT sub_category_id FROM products WHERE product_id = ?', [req.params.id]);
    if (!base.length) return res.json([]);
    const [rows] = await pool.query(
      BASE_SELECT + ' WHERE p.sub_category_id = ? AND p.product_id != ? ORDER BY d.rating DESC LIMIT 4',
      [base[0].sub_category_id, req.params.id]
    );
    res.json(await Promise.all(rows.map(buildProduct)));
  } catch (err) {
    console.error('GET /api/products/:id/related error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/:id
app.get('/api/products/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(BASE_SELECT + ' WHERE p.product_id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Product not found' });
    res.json(await buildProduct(rows[0]));
  } catch (err) {
    console.error('GET /api/products/:id error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ─────────────────────────────────────────────
// CATEGORIES  (with subcategories nested)
// ─────────────────────────────────────────────

// GET /api/categories
// Returns each category with its subcategories array and real product images
app.get('/api/categories', async (req, res) => {
  try {
    // 1. Fetch all categories with product counts
    const [catRows] = await pool.query(`
      SELECT
        c.category_id                                         AS id,
        c.category_name                                       AS name,
        LOWER(REPLACE(c.category_name, ' ', '-'))             AS slug,
        COUNT(DISTINCT p.product_id)                          AS productCount
      FROM categories c
      LEFT JOIN sub_category s ON s.category_id     = c.category_id
      LEFT JOIN products     p ON p.sub_category_id = s.sub_category_id
      WHERE c.category_id != 13          -- exclude test category
      GROUP BY c.category_id, c.category_name
      ORDER BY c.category_id ASC
    `);

    // 2. Fetch all subcategories with counts + first product image
    const [subRows] = await pool.query(`
      SELECT
        s.sub_category_id                                       AS id,
        s.sub_category_name                                     AS name,
        LOWER(REPLACE(s.sub_category_name, ' ', '-'))           AS slug,
        s.category_id,
        COUNT(DISTINCT p.product_id)                            AS productCount,
        (SELECT REPLACE(REPLACE(pi2.img_url, '''', ''), ' ', '')
         FROM productimages pi2
         JOIN products p2 ON pi2.product_id = p2.product_id
         WHERE p2.sub_category_id = s.sub_category_id
         ORDER BY pi2.imageid ASC LIMIT 1)                      AS image
      FROM sub_category s
      LEFT JOIN products p ON p.sub_category_id = s.sub_category_id
      WHERE s.category_id != 13
      GROUP BY s.sub_category_id, s.sub_category_name, s.category_id
      ORDER BY s.sub_category_id ASC
    `);

    // 3. Merge into nested structure
    const subMap = {};
    for (const s of subRows) {
      if (!subMap[s.category_id]) subMap[s.category_id] = [];
      subMap[s.category_id].push({
        id:           s.id,
        name:         s.name,
        slug:         s.slug,
        categoryId:   s.category_id,
        productCount: s.productCount,
        image:        cleanUrl(s.image) || null,
      });
    }

    const result = catRows.map(c => {
      const meta = CAT_META[c.slug] || {};
      return {
        id:            c.id,
        name:          c.name,
        slug:          c.slug,
        icon:          meta.icon        || 'Package',
        image:         meta.image       || null,
        imageUrl:      meta.image       || null,
        description:   meta.description || null,
        productCount:  c.productCount,
        subcategories: subMap[c.id]     || [],
      };
    });

    res.json(result);
  } catch (err) {
    console.error('GET /api/categories error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/categories/:slug/products
app.get('/api/categories/:slug/products', async (req, res) => {
  try {
    const [rows] = await pool.query(
      BASE_SELECT + ' WHERE LOWER(REPLACE(c.category_name, \' \', \'-\')) = ? ORDER BY p.product_id ASC',
      [req.params.slug.toLowerCase()]
    );
    res.json(await Promise.all(rows.map(buildProduct)));
  } catch (err) {
    console.error('GET /api/categories/:slug/products error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ─────────────────────────────────────────────
// SUBCATEGORIES
// ─────────────────────────────────────────────

// GET /api/subcategories
// Optional ?category=<categorySlug> to filter
app.get('/api/subcategories', async (req, res) => {
  try {
    const { category } = req.query;
    let sql = `
      SELECT
        s.sub_category_id                                     AS id,
        s.sub_category_name                                   AS name,
        LOWER(REPLACE(s.sub_category_name, ' ', '-'))         AS slug,
        s.category_id,
        c.category_name,
        LOWER(REPLACE(c.category_name, ' ', '-'))             AS categorySlug,
        COUNT(DISTINCT p.product_id)                          AS productCount,
        (SELECT REPLACE(REPLACE(pi2.img_url, '''', ''), ' ', '')
         FROM productimages pi2
         JOIN products p2 ON pi2.product_id = p2.product_id
         WHERE p2.sub_category_id = s.sub_category_id
         ORDER BY pi2.imageid ASC LIMIT 1)                    AS image
      FROM sub_category s
      JOIN categories c ON s.category_id = c.category_id
      LEFT JOIN products p ON p.sub_category_id = s.sub_category_id
      WHERE s.category_id != 13
    `;
    const params = [];
    if (category) {
      sql += ' AND LOWER(REPLACE(c.category_name, \' \', \'-\')) = ?';
      params.push(category.toLowerCase());
    }
    sql += ' GROUP BY s.sub_category_id, s.sub_category_name, s.category_id, c.category_name ORDER BY s.category_id ASC, s.sub_category_id ASC';

    const [rows] = await pool.query(sql, params);
    res.json(rows.map(r => ({
      id:           r.id,
      name:         r.name,
      slug:         r.slug,
      categoryId:   r.category_id,
      categoryName: r.category_name,
      categorySlug: r.categorySlug,
      productCount: r.productCount,
      image:        cleanUrl(r.image) || null,
    })));
  } catch (err) {
    console.error('GET /api/subcategories error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ─────────────────────────────────────────────
// RAZORPAY PAYMENTS
// ─────────────────────────────────────────────

// GET /api/payment/key — expose the *public* key id to the frontend
app.get('/api/payment/key', (_req, res) => {
  if (!process.env.RAZORPAY_KEY_ID) {
    return res.status(500).json({ error: 'Razorpay key not configured on server' });
  }
  res.json({ keyId: process.env.RAZORPAY_KEY_ID });
});

// POST /api/payment/create-order — body: { amount } (amount in rupees)
app.post('/api/payment/create-order', async (req, res) => {
  try {
    if (!razorpay) {
      return res.status(500).json({ error: 'Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to backend/.env' });
    }
    const { amount } = req.body;
    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ error: 'A valid amount is required' });
    }

    const order = await razorpay.orders.create({
      amount: Math.round(Number(amount) * 100), // Razorpay expects paise
      currency: 'INR',
      receipt: 'rcpt_' + Date.now(),
    });

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error('POST /api/payment/create-order error:', err);
    res.status(500).json({ error: 'Failed to create Razorpay order' });
  }
});

// POST /api/payment/verify — body: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
app.post('/api/payment/verify', (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Missing payment verification fields' });
    }

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Payment verification failed' });
    }

    res.json({ success: true, message: 'Payment verified successfully' });
  } catch (err) {
    console.error('POST /api/payment/verify error:', err);
    res.status(500).json({ success: false, message: 'Verification error' });
  }
});

// ─────────────────────────────────────────────
// ORDERS
// ─────────────────────────────────────────────

// Synthetic tracking timeline — each step "unlocks" either because enough
// time has passed since the order was placed, or because someone has
// manually advanced orders.status further in the database.
const TRACKING_STEPS = [
  { key: 'placed',           label: 'Order Placed',     offsetHours: 0  },
  { key: 'confirmed',        label: 'Order Confirmed',  offsetHours: 1  },
  { key: 'shipped',          label: 'Shipped',          offsetHours: 24 },
  { key: 'out_for_delivery', label: 'Out for Delivery', offsetHours: 48 },
  { key: 'delivered',        label: 'Delivered',        offsetHours: 72 },
];

const STATUS_RANK = {
  pending: 0, confirmed: 1, processing: 1,
  shipped: 2, out_for_delivery: 3, delivered: 4,
};

function normalizeTrackingStatus(rawStatus) {
  const value = String(rawStatus || 'PLACED').toLowerCase();
  const statusMap = {
    pending: 'placed',
    placed: 'placed',
    confirmed: 'confirmed',
    success: 'delivered',
    successful: 'delivered',
    completed: 'delivered',
    processing: 'confirmed',
    shipped: 'shipped',
    out_for_delivery: 'out_for_delivery',
    outfordelivery: 'out_for_delivery',
    delivered: 'delivered',
    cancelled: 'cancelled',
    failed: 'cancelled',
    return_requested: 'return_requested',
    returned: 'returned',
    exchange_requested: 'exchange_requested',
    exchanged: 'exchanged',
  };
  return statusMap[value] || 'placed';
}

function getTrackingTimeline(order) {
  const createdAt = new Date(order.created_at);
  const rawStatus = normalizeTrackingStatus(order.tracking_status || order.status || 'PLACED');
  const status = rawStatus;

  if (status === 'cancelled') {
    return {
      status,
      steps: TRACKING_STEPS.map((s, i) => ({
        key: s.key,
        label: s.label,
        completed: i === 0,
        date: i === 0 ? createdAt.toISOString() : null,
      })),
    };
  }

  const isReturn = status === 'return_requested' || status === 'returned';
  const isExchange = status === 'exchange_requested' || status === 'exchanged';
  const rank = (isReturn || isExchange) ? 4 : (STATUS_RANK[status] ?? 0);

  const steps = TRACKING_STEPS.map((s, i) => {
    const scheduled = new Date(createdAt.getTime() + s.offsetHours * 3600 * 1000);
    const completed = i <= rank;
    return { key: s.key, label: s.label, completed, date: completed ? scheduled.toISOString() : null };
  });

  if (isReturn) {
    steps.push({ key: 'return_requested', label: 'Return Requested', completed: true, date: null });
    steps.push({ key: 'returned', label: 'Returned Successfully', completed: status === 'returned', date: null });
  } else if (isExchange) {
    steps.push({ key: 'exchange_requested', label: 'Exchange Requested', completed: true, date: null });
    steps.push({ key: 'exchanged', label: 'Exchanged Successfully', completed: status === 'exchanged', date: null });
  }

  return { status, steps };
}

async function buildOrderSummary(row) {
  let items = [];
  let address = {};

  try { address = JSON.parse(row.shipping_address_snapshot || '{}'); } catch { /* ignore */ }

  const [itemRows] = await pool.query('SELECT * FROM order_items WHERE order_id = ? ORDER BY id ASC', [row.order_id]);
  if (itemRows.length) {
    const productIds = [...new Set(itemRows.map(item => Number(item.product_id)).filter(Boolean))];
    let productMap = {};
    if (productIds.length) {
      const placeholders = productIds.map(() => '?').join(',');
      const [productRows] = await pool.query(`SELECT product_id, name, price FROM products WHERE product_id IN (${placeholders})`, productIds);
      productRows.forEach(product => {
        productMap[product.product_id] = product;
      });
    }

    items = await Promise.all(itemRows.map(async (item) => {
      const product = productMap[Number(item.product_id)] || null;
      const quantity = Number(item.quantity || 1);
      const unitPrice = Number(item.price_per_unit || product?.price || 0);
      let image = null;

      if (product?.product_id) {
        const [imageRows] = await pool.query(
          'SELECT img_url FROM productimages WHERE product_id = ? ORDER BY imageid ASC LIMIT 1',
          [product.product_id]
        );
        const rawImage = imageRows?.[0]?.img_url || null;
        image = String(rawImage || '').replace(/^'+|'+$/g, '').trim() || null;
      }

      return {
        id: product?.product_id || item.product_id,
        title: product?.name || `Product ${item.product_id || 'Unknown'}`,
        price: unitPrice,
        quantity,
        totalPrice: Number(item.total_price || unitPrice * quantity),
        image,
      };
    }));
  }

  const tracking = getTrackingTimeline({
    created_at: row.created_at,
    tracking_status: row.tracking_status,
    status: row.status,
  });

  return {
    orderRef: row.order_id,
    createdAt: row.created_at,
    subtotal: Number(row.subtotal || row.total_amount || 0),
    discount: Number(row.discount || 0),
    delivery: Number(row.shipping || 0),
    total: Number(row.total || row.total_amount || 0),
    couponCode: row.coupon_code || null,
    items,
    itemCount: items.reduce((n, it) => n + Number(it.quantity || 1), 0),
    address: {
      name:    address.name || null,
      mobile:  address.mobile || null,
      houseNo: address.houseNo || address.house_no || null,
      area:    address.area || null,
      place:   address.place || null,
      city:    address.city || null,
      pincode: address.pincode || null,
      deliveryOtp: address.deliveryOtp || null,
    },
    status: tracking.status,
    tracking,
  };
}

// POST /api/orders — place an order. Requires a full delivery address.
app.post('/api/orders', async (req, res) => {
  try {
    const { items, subtotal, discount, delivery, total, couponCode, userId, paymentId, address } = req.body;

    if (!address || !address.name || !address.houseNo || !address.area ||
        !address.place || !address.city || !address.mobile || !address.pincode) {
      return res.status(400).json({
        error: 'A complete delivery address (name, house number, area, place, city, mobile number, pincode) is required',
      });
    }

    const orderId = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const deliveryOtp = Math.floor(1000 + Math.random() * 9000).toString();
    const shippingSnapshot = JSON.stringify({
      name: address.name,
      mobile: address.mobile,
      houseNo: address.houseNo,
      area: address.area,
      place: address.place,
      city: address.city,
      pincode: address.pincode,
      deliveryOtp: deliveryOtp,
    });
    const numericUserId = Number(userId || 0);

    await pool.query(
      `INSERT INTO orders (order_id, user_id, total_amount, status, created_at) VALUES (?, ?, ?, ?, NOW())`,
      [orderId, numericUserId, Number(total || 0), 'SUCCESS']
    );

    await pool.query(
      `INSERT INTO order_details
        (order_id, user_id, subtotal, discount, shipping, tax, total, coupon_code,
         payment_method, payment_status, razorpay_payment_id, shipping_address_snapshot, tracking_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderId,
        numericUserId,
        Number(subtotal || 0),
        Number(discount || 0),
        Number(delivery || 0),
        0,
        Number(total || 0),
        couponCode || null,
        'Razorpay',
        'SUCCESS',
        paymentId || null,
        shippingSnapshot,
        'PLACED',
      ]
    );

    const normalizedItems = Array.isArray(items) ? items : [];
    if (normalizedItems.length) {
      const itemRows = normalizedItems.map(item => {
        const quantity = Number(item.quantity || 1);
        const unitPrice = Number(item.price || item.unitPrice || 0);
        return [
          orderId,
          Number(item.productId || item.product_id || item.id || 0),
          quantity,
          unitPrice,
          Number((unitPrice * quantity).toFixed(2)),
        ];
      });

      await pool.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price_per_unit, total_price) VALUES ?`,
        [itemRows]
      );
    }
    
    // Send Real-time SMS via Fast2SMS
    if (address && address.mobile) {
      sendDeliveryOTP(address.mobile, deliveryOtp, orderId);
    }

    res.status(201).json({ success: true, orderRef: orderId, orderId });
  } catch (err) {
    console.error('POST /api/orders error:', err);
    res.status(500).json({ error: 'Failed to place order' });
  }
});

// POST /api/orders/:orderRef/cancel — Cancel an order
app.post('/api/orders/:orderRef/cancel', async (req, res) => {
  try {
    const { reason } = req.body || {};
    const [rows] = await pool.query('SELECT tracking_status FROM order_details WHERE order_id = ? LIMIT 1', [req.params.orderRef]);
    if (!rows.length) return res.status(404).json({ error: 'Order not found' });
    const currentStatus = normalizeTrackingStatus(rows[0].tracking_status);
    if (['shipped', 'out_for_delivery', 'delivered', 'return_requested', 'returned', 'exchange_requested', 'exchanged', 'cancelled'].includes(currentStatus)) {
      return res.status(400).json({ error: 'Order cannot be cancelled at this stage' });
    }
    await pool.query('UPDATE order_details SET tracking_status = ?, is_cancelled = 1, cancel_reason = ?, cancelled_at = NOW() WHERE order_id = ?', ['CANCELLED', reason || null, req.params.orderRef]);
    await pool.query('UPDATE orders SET status = ? WHERE order_id = ?', ['FAILED', req.params.orderRef]);
    res.json({ success: true, message: 'Order cancelled successfully' });
  } catch (err) {
    console.error('POST /api/orders/:orderRef/cancel error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/orders/:orderRef/return — Return an order
app.post('/api/orders/:orderRef/return', async (req, res) => {
  try {
    const { reason } = req.body || {};
    const [rows] = await pool.query('SELECT tracking_status FROM order_details WHERE order_id = ? LIMIT 1', [req.params.orderRef]);
    if (!rows.length) return res.status(404).json({ error: 'Order not found' });
    const currentStatus = normalizeTrackingStatus(rows[0].tracking_status);
    if (currentStatus !== 'delivered') {
      return res.status(400).json({ error: 'Only delivered orders can be returned' });
    }
    await pool.query('UPDATE order_details SET tracking_status = ?, return_reason = ? WHERE order_id = ?', ['RETURN_REQUESTED', reason || null, req.params.orderRef]);
    res.json({ success: true, message: 'Return requested successfully' });
  } catch (err) {
    console.error('POST /api/orders/:orderRef/return error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/orders/:orderRef/exchange — Exchange an order
app.post('/api/orders/:orderRef/exchange', async (req, res) => {
  try {
    const { reason } = req.body || {};
    const [rows] = await pool.query('SELECT tracking_status FROM order_details WHERE order_id = ? LIMIT 1', [req.params.orderRef]);
    if (!rows.length) return res.status(404).json({ error: 'Order not found' });
    const currentStatus = normalizeTrackingStatus(rows[0].tracking_status);
    if (currentStatus !== 'delivered') {
      return res.status(400).json({ error: 'Only delivered orders can be exchanged' });
    }
    await pool.query('UPDATE order_details SET tracking_status = ?, exchange_reason = ? WHERE order_id = ?', ['EXCHANGE_REQUESTED', reason || null, req.params.orderRef]);
    res.json({ success: true, message: 'Exchange requested successfully' });
  } catch (err) {
    console.error('POST /api/orders/:orderRef/exchange error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/orders/:orderRef/verify-otp — Verify OTP to mark order as delivered
app.post('/api/orders/:orderRef/verify-otp', async (req, res) => {
  try {
    const { otp } = req.body;
    if (!otp) return res.status(400).json({ error: 'OTP is required' });

    const [rows] = await pool.query(
      'SELECT shipping_address_snapshot FROM order_details WHERE order_id = ? LIMIT 1',
      [req.params.orderRef]
    );

    if (!rows.length) return res.status(404).json({ error: 'Order not found' });

    let snapshot = {};
    try {
      snapshot = JSON.parse(rows[0].shipping_address_snapshot || '{}');
    } catch (e) {
      // ignore
    }

    if (!snapshot.deliveryOtp || snapshot.deliveryOtp !== otp) {
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    await pool.query(
      'UPDATE order_details SET tracking_status = ? WHERE order_id = ?',
      ['DELIVERED', req.params.orderRef]
    );

    res.json({ success: true, message: 'Order delivered successfully' });
  } catch (err) {
    console.error('POST /api/orders/:orderRef/verify-otp error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/delivery/orders — Get all orders for the delivery executive dashboard
app.get('/api/delivery/orders', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT o.order_id, o.user_id, o.total_amount, o.status, o.created_at, o.updated_at,
              d.subtotal, d.discount, d.shipping, d.total, d.coupon_code,
              d.shipping_address_snapshot, d.tracking_status
       FROM orders o
       LEFT JOIN order_details d ON d.order_id = o.order_id
       ORDER BY o.created_at DESC`
    );
    const orders = await Promise.all(rows.map(buildOrderSummary));
    res.json(orders);
  } catch (err) {
    console.error('GET /api/delivery/orders error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/orders?userId=123 — "My Orders" list for the logged-in user
app.get('/api/orders', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: 'userId is required' });

    const [rows] = await pool.query(
      `SELECT o.order_id, o.user_id, o.total_amount, o.status, o.created_at, o.updated_at,
              d.subtotal, d.discount, d.shipping, d.total, d.coupon_code,
              d.shipping_address_snapshot, d.tracking_status
       FROM orders o
       LEFT JOIN order_details d ON d.order_id = o.order_id
       WHERE o.user_id = ?
       ORDER BY o.created_at DESC`,
      [Number(userId)]
    );
    const orders = await Promise.all(rows.map(buildOrderSummary));
    res.json(orders);
  } catch (err) {
    console.error('GET /api/orders error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/orders/:orderRef — single order + full tracking timeline
app.get('/api/orders/:orderRef', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT o.order_id, o.user_id, o.total_amount, o.status, o.created_at, o.updated_at,
              d.subtotal, d.discount, d.shipping, d.total, d.coupon_code,
              d.shipping_address_snapshot, d.tracking_status
       FROM orders o
       LEFT JOIN order_details d ON d.order_id = o.order_id
       WHERE o.order_id = ? LIMIT 1`,
      [req.params.orderRef]
    );
    if (!rows.length) return res.status(404).json({ error: 'Order not found' });
    res.json(await buildOrderSummary(rows[0]));
  } catch (err) {
    console.error('GET /api/orders/:orderRef error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ─────────────────────────────────────────────
// CONTACT
// ─────────────────────────────────────────────
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message)
      return res.status(400).json({ error: 'name, email and message are required' });
    await pool.query(
      'INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone || null, subject || null, message]
    ).catch(() => {});
    res.status(201).json({ success: true, message: 'Message received. We will get back to you shortly.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit message' });
  }
});

// ─────────────────────────────────────────────
// NEWSLETTER
// ─────────────────────────────────────────────
app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'email is required' });
    await pool.query('INSERT IGNORE INTO newsletter_subscribers (email) VALUES (?)', [email]).catch(() => {});
    res.status(201).json({ success: true, message: 'Subscribed successfully!' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to subscribe' });
  }
});

// ─────────────────────────────────────────────
// AUTH
// ─────────────────────────────────────────────
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await pool.query(
      `SELECT u.user_id, u.username, u.email, u.password, u.role, p.full_name
       FROM users u
       LEFT JOIN user_profiles p ON p.user_id = u.user_id
       WHERE u.email = ? LIMIT 1`,
      [email]
    );
    if (!rows.length || rows[0].password !== password) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const u = rows[0];
    res.json({
      success: true,
      user: {
        id: u.user_id,
        name: u.full_name || u.username,
        email: u.email,
        role: u.role,
      }
    });
  } catch (err) {
    console.error('POST /api/auth/login error:', err);
    res.status(500).json({ success: false, message: 'Login error' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'name, email and password are required' });
    }

    const [existing] = await pool.query('SELECT user_id FROM users WHERE email = ? LIMIT 1', [email]);
    if (existing.length) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists' });
    }

    // `username` is UNIQUE in this schema and the sign-up form only collects
    // a full name + email, so we use the email itself as the username to
    // guarantee no collisions; the display name lives in user_profiles.
    const [result] = await pool.query(
      "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, 'CUSTOMER')",
      [email, email, password]
    );
    const userId = result.insertId;

    await pool.query(
      'INSERT INTO user_profiles (user_id, full_name) VALUES (?, ?)',
      [userId, name]
    );

    res.status(201).json({
      success: true,
      message: 'Registered successfully',
      user: { id: userId, name, email, role: 'CUSTOMER' }
    });
  } catch (err) {
    console.error('POST /api/auth/register error:', err);
    res.status(500).json({ success: false, message: 'Registration error' });
  }
});

// In-memory store for OTPs (email -> { otp, expiresAt })
const passwordResetOTPs = new Map();

app.post('/api/auth/forgot-password/send-otp', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });

    const [rows] = await pool.query('SELECT user_id FROM users WHERE email = ? LIMIT 1', [email]);
    if (!rows.length) {
      return res.status(404).json({ success: false, message: 'No account found with this email' });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes from now
    
    passwordResetOTPs.set(email, { otp, expiresAt });

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const nodemailer = require('nodemailer');
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'AssistiveKart - Password Reset OTP',
        text: `Your password reset OTP is: ${otp}\n\nThis OTP is valid for 10 minutes.\nIf you did not request this, please ignore this email.`
      };

      await transporter.sendMail(mailOptions);
    } else {
      console.log(`[DEV MODE] EMAIL NOT CONFIGURED. OTP for ${email} is ${otp}`);
    }

    res.json({ success: true, message: 'OTP sent to your email successfully.' });
  } catch (err) {
    console.error('POST /api/auth/forgot-password/send-otp error:', err);
    res.status(500).json({ success: false, message: 'Failed to process request' });
  }
});

app.post('/api/auth/forgot-password/reset', async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
      return res.status(400).json({ success: false, message: 'Email, OTP, and new password are required' });
    }

    const record = passwordResetOTPs.get(email);
    if (!record) {
      return res.status(400).json({ success: false, message: 'No OTP requested for this email' });
    }

    if (Date.now() > record.expiresAt) {
      passwordResetOTPs.delete(email);
      return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
    }

    if (record.otp !== otp) {
      return res.status(400).json({ success: false, message: 'Invalid OTP' });
    }

    // Update password in DB
    await pool.query('UPDATE users SET password = ? WHERE email = ?', [newPassword, email]);
    passwordResetOTPs.delete(email);

    res.json({ success: true, message: 'Password updated successfully.' });
  } catch (err) {
    console.error('POST /api/auth/forgot-password/reset error:', err);
    res.status(500).json({ success: false, message: 'Failed to reset password' });
  }
});

// ─────────────────────────────────────────────
// Health check
// ─────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok', db: process.env.DB_NAME }));

// ─────────────────────────────────────────────
// Start
// ─────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀  AssistiveKart API  →  http://localhost:${PORT}/api`);
  console.log(`📦  Database          →  ${process.env.DB_NAME}@${process.env.DB_HOST}:${process.env.DB_PORT}`);
});
