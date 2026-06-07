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

        // 1. Get all menu items and delete them
        console.log("Fetching existing menu items to delete corrupted ones...");
        const menuRes = await fetch(`${baseUrl}/Menu`, { headers });
        const menuData = await menuRes.json();
        const items = menuData.data || [];
        
        for (const item of items) {
            console.log(`Deleting ${item.id}...`);
            await fetch(`${baseUrl}/Menu/${item.id}`, { method: "DELETE", headers });
        }
        console.log("Deleted old menu items.");

        // Fetch Departments and Categories to link correctly
        const deptRes = await fetch(`${baseUrl}/Departments`, { headers });
        const depts = (await deptRes.json()).data;
        const kitchenDept = depts.find(d => d.name === "مطبخ" || d.name.includes("?"));
        const baristaDept = depts.find(d => d.name === "باريستا" || d.name.includes("?"));

        const catRes = await fetch(`${baseUrl}/Categories`, { headers });
        const cats = (await catRes.json()).data;
        const foodCat = cats.find(c => c.name === "أطباق رئيسية" || c.name.includes("?"));
        const drinksCat = cats.find(c => c.name === "مشروبات ساخنة" || c.name.includes("?"));

        if (!kitchenDept || !baristaDept || !foodCat || !drinksCat) {
            console.error("Could not find departments or categories. Make sure they exist.");
            return;
        }

        // 2. Re-create Menu Items with proper images and text
        console.log("Creating menu items with proper Arabic encoding...");
        const kitchenItems = [
            { name: "شاورما دجاج", description: "شاورما دجاج طازجة", price: 5000, departmentId: kitchenDept.id, categoryId: foodCat.id, preparationTimeMinutes: 15, isAvailable: true, imageUrl: "https://images.unsplash.com/photo-1662128795536-cb70f2af2625?q=80&w=600&auto=format&fit=crop" },
            { name: "برغر لحم", description: "برغر لحم مع البطاطا", price: 8000, departmentId: kitchenDept.id, categoryId: foodCat.id, preparationTimeMinutes: 20, isAvailable: true, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop" },
            { name: "بيتزا مارغريتا", description: "بيتزا عائلية", price: 12000, departmentId: kitchenDept.id, categoryId: foodCat.id, preparationTimeMinutes: 25, isAvailable: true, imageUrl: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=600&auto=format&fit=crop" }
        ];

        for (const item of kitchenItems) {
            await fetch(`${baseUrl}/Menu`, { method: "POST", headers, body: JSON.stringify(item) });
        }

        const baristaItems = [
            { name: "قهوة تركية", description: "قهوة تركية أصيلة", price: 2500, departmentId: baristaDept.id, categoryId: drinksCat.id, preparationTimeMinutes: 5, isAvailable: true, imageUrl: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=600&auto=format&fit=crop" },
            { name: "كابتشينو", description: "كابتشينو بالحليب", price: 3500, departmentId: baristaDept.id, categoryId: drinksCat.id, preparationTimeMinutes: 5, isAvailable: true, imageUrl: "https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?q=80&w=600&auto=format&fit=crop" },
            { name: "شاي عراقي", description: "شاي مهيل", price: 1000, departmentId: baristaDept.id, categoryId: drinksCat.id, preparationTimeMinutes: 3, isAvailable: true, imageUrl: "https://images.unsplash.com/photo-1576092762791-dd9e2220d5cb?q=80&w=600&auto=format&fit=crop" }
        ];

        for (const item of baristaItems) {
            await fetch(`${baseUrl}/Menu`, { method: "POST", headers, body: JSON.stringify(item) });
        }
        console.log("Done! Menu Items re-created correctly.");

    } catch (err) {
        console.error("Error occurred:", err);
    }
}

main();
