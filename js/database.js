// Database CRUD operations for company and products

class DatabaseManager {
    constructor() {
        this.initializeDatabases();
    }

    initializeDatabases() {
        // Initialize company database
        if (!localStorage.getItem('companyDatabase')) {
            const initialCompanyData = [{
                    id: 1,
                    department: 'IT Support',
                    manager: 'John Smith',
                    employees: 15,
                    budget: 500000,
                    location: 'Main Office'
                },
                {
                    id: 2,
                    department: 'Software Development',
                    manager: 'Sarah Johnson',
                    employees: 25,
                    budget: 1200000,
                    location: 'Tech Hub'
                },
                {
                    id: 3,
                    department: 'Human Resources',
                    manager: 'Michael Brown',
                    employees: 8,
                    budget: 300000,
                    location: 'Main Office'
                },
                {
                    id: 4,
                    department: 'Sales & Marketing',
                    manager: 'Emily Davis',
                    employees: 12,
                    budget: 750000,
                    location: 'Business Center'
                },
                {
                    id: 5,
                    department: 'Quality Assurance',
                    manager: 'Robert Wilson',
                    employees: 10,
                    budget: 450000,
                    location: 'Tech Hub'
                }
            ];
            localStorage.setItem('companyDatabase', JSON.stringify(initialCompanyData));
        }

        // Initialize products database
        if (!localStorage.getItem('productsDatabase')) {
            const initialProductsData = [{
                    id: 1,
                    name: 'Business CRM System',
                    category: 'Software',
                    price: 4999,
                    stock: 10,
                    sku: 'CRM-2024-PRO',
                    description: 'Complete customer relationship management solution with analytics'
                },
                {
                    id: 2,
                    name: 'Cloud Storage Package',
                    category: 'Service',
                    price: 299,
                    stock: 50,
                    sku: 'CLOUD-1TB',
                    description: 'Secure cloud storage with 1TB capacity and backup'
                },
                {
                    id: 3,
                    name: 'Network Security Suite',
                    category: 'Software',
                    price: 899,
                    stock: 25,
                    sku: 'SEC-2024-ENT',
                    description: 'Enterprise network security and firewall solution'
                },
                {
                    id: 4,
                    name: 'IT Consulting Package',
                    category: 'Consultation',
                    price: 1999,
                    stock: 15,
                    sku: 'CONS-50HRS',
                    description: '50 hours of expert IT consulting and planning'
                },
                {
                    id: 5,
                    name: 'Website Development',
                    category: 'Service',
                    price: 3499,
                    stock: 20,
                    sku: 'WEB-PRO-2024',
                    description: 'Professional website development with CMS integration'
                }
            ];
            localStorage.setItem('productsDatabase', JSON.stringify(initialProductsData));
        }

        // Initialize users database
        if (!localStorage.getItem('usersDatabase')) {
            const initialUsers = [{
                    id: 1,
                    fullName: 'System Administrator',
                    username: 'admin',
                    email: 'admin@techsolutions.com',
                    password: 'admin123',
                    role: 'admin'
                },
                {
                    id: 2,
                    fullName: 'Demo User',
                    username: 'user',
                    email: 'user@example.com',
                    password: 'user123',
                    role: 'employee'
                }
            ];
            localStorage.setItem('usersDatabase', JSON.stringify(initialUsers));
        }
    }

    // Company Database CRUD Operations
    getCompanyRecords() {
        return JSON.parse(localStorage.getItem('companyDatabase') || '[]');
    }

    addCompanyRecord(record) {
        const records = this.getCompanyRecords();
        record.id = Date.now(); // Generate unique ID
        records.push(record);
        localStorage.setItem('companyDatabase', JSON.stringify(records));
        return record;
    }

    updateCompanyRecord(id, updatedRecord) {
        let records = this.getCompanyRecords();
        const index = records.findIndex(r => r.id === id);

        if (index !== -1) {
            records[index] = {...records[index], ...updatedRecord };
            localStorage.setItem('companyDatabase', JSON.stringify(records));
            return true;
        }
        return false;
    }

    deleteCompanyRecord(id) {
        let records = this.getCompanyRecords();
        const initialLength = records.length;
        records = records.filter(r => r.id !== id);

        if (records.length < initialLength) {
            localStorage.setItem('companyDatabase', JSON.stringify(records));
            return true;
        }
        return false;
    }

    searchCompanyRecords(query) {
        const records = this.getCompanyRecords();
        const searchTerm = query.toLowerCase();

        return records.filter(record =>
            record.department.toLowerCase().includes(searchTerm) ||
            record.manager.toLowerCase().includes(searchTerm) ||
            record.location.toLowerCase().includes(searchTerm)
        );
    }

    // Products Database CRUD Operations
    getProducts() {
        return JSON.parse(localStorage.getItem('productsDatabase') || '[]');
    }

    addProduct(product) {
        const products = this.getProducts();
        product.id = Date.now();
        products.push(product);
        localStorage.setItem('productsDatabase', JSON.stringify(products));
        return product;
    }

    updateProduct(id, updatedProduct) {
        let products = this.getProducts();
        const index = products.findIndex(p => p.id === id);

        if (index !== -1) {
            products[index] = {...products[index], ...updatedProduct };
            localStorage.setItem('productsDatabase', JSON.stringify(products));
            return true;
        }
        return false;
    }

    deleteProduct(id) {
        let products = this.getProducts();
        const initialLength = products.length;
        products = products.filter(p => p.id !== id);

        if (products.length < initialLength) {
            localStorage.setItem('productsDatabase', JSON.stringify(products));
            return true;
        }
        return false;
    }

    searchProducts(query) {
        const products = this.getProducts();
        const searchTerm = query.toLowerCase();

        return products.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }

    // Statistics
    getCompanyStats() {
        const records = this.getCompanyRecords();
        const totalRecords = records.length;
        const totalEmployees = records.reduce((sum, record) => sum + record.employees, 0);
        const totalBudget = records.reduce((sum, record) => sum + record.budget, 0);
        const avgEmployees = totalRecords > 0 ? totalEmployees / totalRecords : 0;

        return {
            totalRecords,
            totalEmployees,
            totalBudget,
            avgEmployees,
            departments: records.length
        };
    }

    getProductStats() {
        const products = this.getProducts();
        const totalProducts = products.length;
        const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
        const totalValue = products.reduce((sum, product) => sum + (product.price * product.stock), 0);
        const categories = [...new Set(products.map(p => p.category))];

        // Category distribution
        const categoryDistribution = {};
        products.forEach(product => {
            categoryDistribution[product.category] = (categoryDistribution[product.category] || 0) + 1;
        });

        return {
            totalProducts,
            totalStock,
            totalValue,
            totalCategories: categories.length,
            categories: categories,
            categoryDistribution
        };
    }

    // Export data
    exportToCSV(data, filename) {
        if (data.length === 0) {
            showMessage('No data to export', 'error');
            return;
        }

        const headers = Object.keys(data[0]);
        const csvContent = [
            headers.join(','),
            ...data.map(row => headers.map(header => {
                const cell = row[header];
                return typeof cell === 'string' ? `"${cell.replace(/"/g, '""')}"` : cell;
            }).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}_${new Date().toISOString().slice(0,10)}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        showMessage(`${filename} exported successfully!`, 'success');
    }
}

// Global database instance
const dbManager = new DatabaseManager();

// Utility functions for dashboard pages
function displayCompanyTable(records, tableId = 'companyTable') {
    const tbody = document.querySelector(`#${tableId} tbody`);
    if (!tbody) return;

    tbody.innerHTML = '';

    if (records.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 40px; color: #666;">
                    <i class="fas fa-database" style="font-size: 2rem; margin-bottom: 15px; display: block;"></i>
                    No records found.
                </td>
            </tr>
        `;
        return;
    }

    records.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${record.id}</td>
            <td>${record.department}</td>
            <td>${record.manager}</td>
            <td>${record.employees}</td>
            <td>$${record.budget.toLocaleString()}</td>
            <td>${record.location}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit-btn" onclick="editCompanyRecord(${record.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteCompanyRecord(${record.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function displayProductsTable(products, tableId = 'productsTable') {
    const tbody = document.querySelector(`#${tableId} tbody`);
    if (!tbody) return;

    tbody.innerHTML = '';

    if (products.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 40px; color: #666;">
                    <i class="fas fa-box-open" style="font-size: 2rem; margin-bottom: 15px; display: block;"></i>
                    No products found.
                </td>
            </tr>
        `;
        return;
    }

    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td><strong>${product.name}</strong></td>
            <td>
                <span class="category-badge" style="background: ${getCategoryColor(product.category)}">
                    ${product.category}
                </span>
            </td>
            <td>$${product.price.toFixed(2)}</td>
            <td>
                <span class="stock-indicator ${product.stock > 10 ? 'in-stock' : 'low-stock'}">
                    ${product.stock}
                </span>
            </td>
            <td><code>${product.sku || 'N/A'}</code></td>
            <td class="description-cell">${product.description}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit-btn" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function getCategoryColor(category) {
    const colors = {
        'Software': '#2196F3',
        'Hardware': '#FF9800',
        'Service': '#4CAF50',
        'Consultation': '#9C27B0',
        'Support': '#F44336'
    };
    return colors[category] || '#607D8B';
}

// Global functions for dashboard pages
function editCompanyRecord(id) {
    const records = dbManager.getCompanyRecords();
    const record = records.find(r => r.id === id);

    if (record) {
        // Show edit modal
        document.getElementById('editId').value = record.id;
        document.getElementById('editDeptName').value = record.department;
        document.getElementById('editManager').value = record.manager;
        document.getElementById('editEmployees').value = record.employees;
        document.getElementById('editBudget').value = record.budget;
        document.getElementById('editLocation').value = record.location;

        document.getElementById('editModal').style.display = 'flex';
    }
}

function deleteCompanyRecord(id) {
    if (confirm('Are you sure you want to delete this record?')) {
        if (dbManager.deleteCompanyRecord(id)) {
            showMessage('Record deleted successfully!', 'success');
            loadCompanyRecords();
        } else {
            showMessage('Failed to delete record', 'error');
        }
    }
}

function editProduct(id) {
    const products = dbManager.getProducts();
    const product = products.find(p => p.id === id);

    if (product) {
        document.getElementById('editProductId').value = product.id;
        document.getElementById('editProductName').value = product.name;
        document.getElementById('editProductCategory').value = product.category;
        document.getElementById('editProductPrice').value = product.price;
        document.getElementById('editProductStock').value = product.stock;
        document.getElementById('editProductSKU').value = product.sku;
        document.getElementById('editProductDescription').value = product.description;

        document.getElementById('editProductModal').style.display = 'flex';
    }
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        if (dbManager.deleteProduct(id)) {
            showMessage('Product deleted successfully!', 'success');
            loadProducts();
        } else {
            showMessage('Failed to delete product', 'error');
        }
    }
}