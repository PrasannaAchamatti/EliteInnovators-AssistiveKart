const fs = require('fs');
const files = [
  'c:/Users/91968/Downloads/eee/assistivekart/project/src/admin/components/dashboard/RecentOrders.jsx',
  'c:/Users/91968/Downloads/eee/assistivekart/project/src/admin/components/dashboard/TopProducts.jsx',
  'c:/Users/91968/Downloads/eee/assistivekart/project/src/admin/pages/AddProduct.jsx',
  'c:/Users/91968/Downloads/eee/assistivekart/project/src/admin/pages/Dashboard.jsx',
  'c:/Users/91968/Downloads/eee/assistivekart/project/src/admin/pages/Orders.jsx',
  'c:/Users/91968/Downloads/eee/assistivekart/project/src/admin/pages/Products.jsx'
];
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\?\{order.amount/g, '₹{order.amount');
  content = content.replace(/\?\{\(product.revenue/g, '₹{(product.revenue');
  content = content.replace(/Price \(\?\)/g, 'Price (₹)');
  content = content.replace(/\?\$\{\(data.stats/g, '₹${(data.stats');
  content = content.replace(/\?\{product.price/g, '₹{product.price');
  fs.writeFileSync(file, content, 'utf8');
  console.log('Fixed', file);
});
