
// Store products in an array
let products = [
    { id: 1, name: "Laptop", price: 50000, stock: 10 },
    { id: 2, name: "Mouse", price: 500, stock: 25 },
    { id: 3, name: "Keyboard", price: 1200, stock: 5 },
    { id: 4, name: "Monitor", price: 12000, stock: 3 },
    { id: 5, name: "Headphones", price: 2000, stock: 8 }
];

// 1. Add Product
function addProduct(product) {
    products.push(product);
    return "Product added successfully";
}

// 2. Update Stock
function updateStock(id, newStock) {
    let product = products.find(p => p.id === id);

    if (product) {
        product.stock = newStock;
        return "Stock updated successfully";
    }

    return "Product not found";
}

// 3. Remove Product
function removeProduct(id) {
    let oldLength = products.length;

    products = products.filter(p => p.id !== id);

    if (products.length < oldLength) {
        return "Product removed successfully";
    }

    return "Product not found";
}

// 4. Search Product by Name
function searchByName(name) {
    return products.filter(p =>
        p.name.toLowerCase().includes(name.toLowerCase())
    );
}

// 5. Get Low Stock Products
function getLowStock(limit) {
    return products.filter(p => p.stock <= limit);
}

// 6. Calculate Total Inventory Value
function totalInventoryValue() {
    return products.reduce((total, p) => {
        return total + (p.price * p.stock);
    }, 0);
}

// 7. Export Inventory to JSON
function exportInventory() {
    return JSON.stringify(products);
}

// 8. Import Inventory from JSON
function importInventory(jsonData) {
    try {
        products = JSON.parse(jsonData);
        return "Inventory imported successfully";
    } catch (error) {
        return "Invalid JSON data";
    }
}

// Export all functions
module.exports = {
    addProduct,
    updateStock,
    removeProduct,
    searchByName,
    getLowStock,
    totalInventoryValue,
    exportInventory,
    importInventory
};
