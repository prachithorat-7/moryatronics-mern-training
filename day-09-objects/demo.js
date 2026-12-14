
const inventory = require("./inventory");

// 1. Display initial products
console.log("Initial Products:");
console.log(inventory.searchByName(""));

// 2. Add Product
console.log("\nAdding Product:");
console.log(inventory.addProduct({
    id: 6,
    name: "Mobile",
    price: 15000,
    stock: 12
}));

// 3. Update Stock
console.log("\nUpdating Stock:");
console.log(inventory.updateStock(1, 15));

// 4. Remove Product
console.log("\nRemoving Product:");
console.log(inventory.removeProduct(2));

// 5. Search Product
console.log("\nSearching Product:");
console.log(inventory.searchByName("Laptop"));

// 6. Get Low Stock Products
console.log("\nLow Stock Products:");
console.log(inventory.getLowStock(5));

// 7. Total Inventory Value
console.log("\nTotal Inventory Value:");
console.log(inventory.totalInventoryValue());

// 8. Export Inventory to JSON
console.log("\nExport Inventory:");
let jsonData = inventory.exportInventory();
console.log(jsonData);

// 9. Import Inventory from JSON
console.log("\nImport Inventory:");
console.log(inventory.importInventory(jsonData));

// 10. Display Final Inventory
console.log("\nFinal Inventory:");
console.log(inventory.searchByName(""));
