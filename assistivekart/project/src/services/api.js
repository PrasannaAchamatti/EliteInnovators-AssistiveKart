const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || '/api';

// Fallback high-res healthcare/assistive placeholder images if external URL fails
const DEFAULT_PRODUCT_IMAGE = 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=600&q=80';
const DEFAULT_CATEGORY_IMAGE = 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&q=80';

// Transform backend entity format to match frontend component requirements
function transformProduct(product) {
  if (!product) return null;

  // Extract images array as strings
  let imageList = [];
  if (product.images && product.images.length > 0) {
    imageList = product.images.map(img => typeof img === 'string' ? img : (img.imageUrl || img));
  }
  
  const mainImage = product.imageUrl || product.image || (imageList.length > 0 ? imageList[0] : DEFAULT_PRODUCT_IMAGE);

  if (imageList.length === 0 && mainImage) {
    imageList = [mainImage];
  }

  // Extract features array as strings
  let featureList = [];
  if (product.features && product.features.length > 0) {
    featureList = product.features.map(f => typeof f === 'string' ? f : (f.featureText || f));
  }

  // Extract specs as key-value object
  let specsObj = {};
  if (product.specifications && Array.isArray(product.specifications)) {
    product.specifications.forEach(s => {
      if (s.specKey && s.specValue) {
        specsObj[s.specKey] = s.specValue;
      }
    });
  } else if (product.specifications && typeof product.specifications === 'object') {
    specsObj = product.specifications;
  }

  return {
    id: product.id,
    title: product.title,
    price: Number(product.price || 0),
    mrp: Number(product.mrp || product.price || 0),
    discount: Number(product.discount || 0),
    rating: Number(product.rating || 0),
    ratingCount: Number(product.ratingCount || 0),
    salesCount: Number(product.salesCount || 0),
    category: product.category,
    categorySlug: product.categorySlug,
    subCategory: product.subCategory || null,
    subCategorySlug: product.subCategorySlug || null,
    subCategoryId: product.subCategoryId || null,
    image: mainImage,
    imageUrl: mainImage,
    images: imageList.length > 0 ? imageList : [mainImage],
    description: product.description,
    features: featureList,
    specifications: specsObj,
    isNew: Boolean(product.isNew),
    isTrending: Boolean(product.isTrending),
    isBestseller: Boolean(product.isBestseller),
    stock: Number(product.stock || 0),
    brand: product.brand || 'AssistiveKart',
    warranty: product.warranty || null,
    returnPolicy: product.returnPolicy || null,
    deliveryInfo: product.deliveryInfo || null,
  };
}

function transformCategory(category) {
  if (!category) return null;
  const img = category.imageUrl || category.image || null;
  return {
    id:            category.id,
    name:          category.name,
    slug:          category.slug,
    icon:          category.icon        || 'Package',
    image:         img,
    imageUrl:      img,
    description:   category.description || '',
    productCount:  category.productCount || 0,
    subcategories: (category.subcategories || []).map(s => ({
      id:           s.id,
      name:         s.name,
      slug:         s.slug,
      categoryId:   s.categoryId,
      categorySlug: s.categorySlug || category.slug,
      productCount: s.productCount || 0,
      image:        s.image || null,
    })),
  };
}

export const api = {
  // Get all products with optional filters
  async getProducts(params = {}) {
    const queryParams = new URLSearchParams();
    if (params.category)    queryParams.append('category',    params.category);
    if (params.subcategory) queryParams.append('subcategory', params.subcategory);
    if (params.search)      queryParams.append('search',      params.search);
    if (params.sort && params.sort !== 'default') queryParams.append('sort', params.sort);
    if (params.minPrice && params.minPrice > 0)       queryParams.append('minPrice', params.minPrice);
    if (params.maxPrice && params.maxPrice < 500000)  queryParams.append('maxPrice', params.maxPrice);

    const url = `${API_BASE_URL}/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch products');
    const data = await res.json();
    return data.map(transformProduct);
  },

  // Get trending products
  async getTrendingProducts() {
    const res = await fetch(`${API_BASE_URL}/products/trending`);
    if (!res.ok) throw new Error('Failed to fetch trending products');
    const data = await res.json();
    return data.map(transformProduct);
  },

  // Get new products
  async getNewProducts() {
    const res = await fetch(`${API_BASE_URL}/products/new`);
    if (!res.ok) throw new Error('Failed to fetch new products');
    const data = await res.json();
    return data.map(transformProduct);
  },

  // Get product by ID
  async getProductById(id) {
    const res = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error('Product not found');
    const data = await res.json();
    return transformProduct(data);
  },

  // Get related products
  async getRelatedProducts(id) {
    const res = await fetch(`${API_BASE_URL}/products/${id}/related`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.map(transformProduct);
  },

  // Get categories (with nested subcategories)
  async getCategories() {
    const res = await fetch(`${API_BASE_URL}/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    const data = await res.json();
    return data.map(transformCategory);
  },

  // Get subcategories (optionally filtered by ?category=slug)
  async getSubcategories(categorySlug = '') {
    const url = categorySlug
      ? `${API_BASE_URL}/subcategories?category=${categorySlug}`
      : `${API_BASE_URL}/subcategories`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch subcategories');
    return await res.json();
  },

  // Razorpay: create an order on the server for the given amount (in rupees)
  async createPaymentOrder(amount) {
    const res = await fetch(`${API_BASE_URL}/payment/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to create payment order');
    return data; // { orderId, amount, currency, keyId }
  },

  // Razorpay: verify payment signature after checkout completes
  async verifyPayment(paymentData) {
    const res = await fetch(`${API_BASE_URL}/payment/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(paymentData)
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || 'Payment verification failed');
    return data;
  },

  // Place order (requires a full delivery address — see AddressModal)
  async placeOrder(orderData) {
    const res = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to place order');
    return data;
  },

  // "My Orders" — all orders placed by the logged-in user
  async getMyOrders(userId) {
    const res = await fetch(`${API_BASE_URL}/orders?userId=${encodeURIComponent(userId)}`);
    if (!res.ok) throw new Error('Failed to fetch your orders');
    return await res.json();
  },

  // Single order + tracking timeline, by order reference
  async getOrderTracking(orderRef) {
    const res = await fetch(`${API_BASE_URL}/orders/${encodeURIComponent(orderRef)}`);
    if (!res.ok) throw new Error('Order not found');
    return await res.json();
  },

  // Get all orders for the delivery executive dashboard
  async getDeliveryOrders() {
    const res = await fetch(`${API_BASE_URL}/delivery/orders`);
    if (!res.ok) throw new Error('Failed to fetch delivery orders');
    return await res.json();
  },

  // Verify delivery OTP
  async verifyOrderDeliveryOTP(orderRef, otp) {
    const res = await fetch(`${API_BASE_URL}/orders/${encodeURIComponent(orderRef)}/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ otp })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to verify OTP');
    return data;
  },

  async cancelOrder(orderRef, reason = '') {
    const res = await fetch(`${API_BASE_URL}/orders/${encodeURIComponent(orderRef)}/cancel`, { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to cancel order');
    return data;
  },

  async returnOrder(orderRef, reason = '') {
    const res = await fetch(`${API_BASE_URL}/orders/${encodeURIComponent(orderRef)}/return`, { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to request return');
    return data;
  },

  async exchangeOrder(orderRef, reason = '') {
    const res = await fetch(`${API_BASE_URL}/orders/${encodeURIComponent(orderRef)}/exchange`, { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to request exchange');
    return data;
  },

  // Contact form submission
  async submitContact(contactData) {
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactData)
    });
    if (!res.ok) throw new Error('Failed to submit contact message');
    return await res.json();
  },

  // Newsletter subscription
  async subscribeNewsletter(email) {
    const res = await fetch(`${API_BASE_URL}/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    if (!res.ok) throw new Error('Failed to subscribe');
    return await res.json();
  },

  // Auth: Login
  async login(email, password) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Login failed');
    }
    return data;
  },

  // Auth: Register
  async register(name, email, password) {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Registration failed');
    }
    return data;
  },

  // Auth: Forgot Password (Send OTP)
  async sendForgotPasswordOTP(email) {
    const res = await fetch(`${API_BASE_URL}/auth/forgot-password/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Failed to send OTP');
    }
    return data;
  },

  // Auth: Reset Password with OTP
  async resetPasswordWithOTP(email, otp, newPassword) {
    const res = await fetch(`${API_BASE_URL}/auth/forgot-password/reset`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp, newPassword })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Failed to reset password');
    }
    return data;
  }
};
