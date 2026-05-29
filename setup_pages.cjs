const fs = require('fs');
const path = require('path');

const pages = [
  'src/pages/public/Home.jsx',
  'src/pages/public/Products.jsx',
  'src/pages/public/Consulting.jsx',
  'src/pages/public/Login.jsx',
  'src/pages/admin/Dashboard.jsx',
  'src/pages/admin/Branches.jsx',
  'src/pages/admin/Inventory.jsx',
  'src/pages/admin/Sales.jsx',
  'src/pages/admin/Finance.jsx',
  'src/pages/admin/Personnel.jsx',
];

pages.forEach(file => {
  const dir = path.dirname(file);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const name = path.basename(file, '.jsx');
  const content = `import React from 'react';

const ${name} = () => {
  return (
    <div className="container" style={{padding: '2rem'}}>
      <h2>${name}</h2>
      <p>Màn hình này đang được xây dựng.</p>
    </div>
  );
};

export default ${name};
`;
  fs.writeFileSync(file, content);
});
console.log('Pages created.');
