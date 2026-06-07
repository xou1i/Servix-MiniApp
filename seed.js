const baseUrl = "https://restaurant-api-production-c072.up.railway.app/api/v1";

async function main() {
    try {
        console.log("Logging in as Admin...");
        const loginRes = await fetch(`${baseUrl}/Auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: "admin@restaurant.com", password: "Admin@123" })
        });
        const loginData = await loginRes.json();
        const token = loginData.data.token;
        const headers = {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        };
        console.log("Token retrieved successfully.");

        // 1. Create Departments
        console.log("Creating departments...");
        const kRes = await fetch(`${baseUrl}/Departments`, {
            method: "POST", headers,
            body: JSON.stringify({ name: "مطبخ", description: "قسم المطبخ (Kitchen)", icon: "kitchen" })
        });
        const kitchenDept = await kRes.json();

        const bRes = await fetch(`${baseUrl}/Departments`, {
            method: "POST", headers,
            body: JSON.stringify({ name: "باريستا", description: "قسم الباريستا (Barista)", icon: "coffee" })
        });
        const baristaDept = await bRes.json();

        const kitchenDeptId = kitchenDept.data.id;
        const baristaDeptId = baristaDept.data.id;
        console.log(`Departments created: Kitchen=${kitchenDeptId}, Barista=${baristaDeptId}`);

        // 2. Create Categories
        console.log("Creating categories...");
        const fRes = await fetch(`${baseUrl}/Categories`, {
            method: "POST", headers,
            body: JSON.stringify({ name: "أطباق رئيسية", description: "Main Courses", departmentId: kitchenDeptId, displayOrder: 1 })
        });
        const foodCat = await fRes.json();

        const dRes = await fetch(`${baseUrl}/Categories`, {
            method: "POST", headers,
            body: JSON.stringify({ name: "مشروبات ساخنة", description: "Hot Drinks", departmentId: baristaDeptId, displayOrder: 1 })
        });
        const drinksCat = await dRes.json();

        const foodCatId = foodCat.data.id;
        const drinksCatId = drinksCat.data.id;
        console.log(`Categories created: Food=${foodCatId}, Drinks=${drinksCatId}`);

        // 3. Create Menu Items
        console.log("Creating menu items...");
        const kitchenItems = [
            { name: "شاورما دجاج", description: "شاورما دجاج طازجة", price: 5000, departmentId: kitchenDeptId, categoryId: foodCatId, preparationTimeMinutes: 15, isAvailable: true, imageUrl: "https://img.freepik.com/premium-photo/chicken-shawarma-wrap-with-garlic-sauce_1205047-49.jpg" },
            { name: "برغر لحم", description: "برغر لحم مع البطاطا", price: 8000, departmentId: kitchenDeptId, categoryId: foodCatId, preparationTimeMinutes: 20, isAvailable: true, imageUrl: "https://img.freepik.com/free-photo/delicious-hamburger-with-sesame-seeds-isolated-white-background_125540-3444.jpg" },
            { name: "بيتزا مارغريتا", description: "بيتزا عائلية", price: 12000, departmentId: kitchenDeptId, categoryId: foodCatId, preparationTimeMinutes: 25, isAvailable: true, imageUrl: "https://img.freepik.com/free-photo/pizza-pizza-filled-with-tomatoes-salami-olives_140725-1200.jpg" }
        ];

        for (const item of kitchenItems) {
            await fetch(`${baseUrl}/MenuItems`, { method: "POST", headers, body: JSON.stringify(item) });
        }

        const baristaItems = [
            { name: "قهوة تركية", description: "قهوة تركية أصيلة", price: 2500, departmentId: baristaDeptId, categoryId: drinksCatId, preparationTimeMinutes: 5, isAvailable: true, imageUrl: "https://img.freepik.com/free-photo/cup-coffee-with-beans-around-it_1142-32121.jpg" },
            { name: "كابتشينو", description: "كابتشينو بالحليب", price: 3500, departmentId: baristaDeptId, categoryId: drinksCatId, preparationTimeMinutes: 5, isAvailable: true, imageUrl: "https://img.freepik.com/free-photo/cup-cappuccino-coffee-with-latte-art-foam_1142-38604.jpg" },
            { name: "شاي عراقي", description: "شاي مهيل", price: 1000, departmentId: baristaDeptId, categoryId: drinksCatId, preparationTimeMinutes: 3, isAvailable: true, imageUrl: "https://img.freepik.com/free-photo/hot-tea-glass-cup_144627-14227.jpg" }
        ];

        for (const item of baristaItems) {
            await fetch(`${baseUrl}/MenuItems`, { method: "POST", headers, body: JSON.stringify(item) });
        }
        console.log("Menu Items created.");

        // 4. Create Tables
        console.log("Creating tables...");
        const tables = [
            { tableNumber: "T-01", code: "TBL01", capacity: 2, location: "الصالة الرئيسية", zone: "Main", isActive: true, isOrderingEnabled: true },
            { tableNumber: "T-02", code: "TBL02", capacity: 4, location: "الصالة الرئيسية", zone: "Main", isActive: true, isOrderingEnabled: true },
            { tableNumber: "T-03", code: "TBL03", capacity: 4, location: "الصالة الرئيسية", zone: "Main", isActive: true, isOrderingEnabled: true },
            { tableNumber: "VIP-1", code: "VIP01", capacity: 6, location: "قسم العوائل", zone: "VIP", isActive: true, isOrderingEnabled: true },
            { tableNumber: "VIP-2", code: "VIP02", capacity: 8, location: "قسم العوائل", zone: "VIP", isActive: true, isOrderingEnabled: true },
            { tableNumber: "OUT-1", code: "OUT01", capacity: 4, location: "الحديقة الخارجية", zone: "Outdoor", isActive: true, isOrderingEnabled: true }
        ];

        for (const table of tables) {
            await fetch(`${baseUrl}/Tables`, { method: "POST", headers, body: JSON.stringify(table) });
        }
        console.log("Tables created.");
        console.log("Successfully seeded Departments, Categories, Menu Items, and Tables.");

    } catch (err) {
        console.error("Error occurred:", err);
    }
}

main();
