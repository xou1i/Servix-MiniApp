const baseUrl = "https://restaurant-api-production-c072.up.railway.app/api/v1";

const imageMap = {
    "شاي عراقي": "https://i.pinimg.com/736x/9a/9c/1c/9a9c1c9d5cdef8566d1576679c49e427.jpg",
    "شاورما دجاج": "https://i.pinimg.com/1200x/65/e3/1c/65e31c8bad42bec84f05179f034aee85.jpg",
    "كابتشينو": "https://i.pinimg.com/736x/f8/56/1e/f8561ea80e14bd1989b4fe87736e1468.jpg",
    "برغر لحم": "https://i.pinimg.com/736x/02/67/95/0267958231dadb2984bc9a31f1d1d880.jpg",
    "بيتزا مارغريتا": "https://i.pinimg.com/1200x/c9/2d/06/c92d069f0682a44dbae4b15c4090e14a.jpg",
    "قهوة تركية": "https://i.pinimg.com/736x/af/c8/f3/afc8f3d39a3b793642624fbca64366b6.jpg"
};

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

        const menuRes = await fetch(`${baseUrl}/Menu`, { headers });
        const menuData = await menuRes.json();
        const items = menuData.data || [];
        
        for (const item of items) {
            const newUrl = imageMap[item.name];
            if (newUrl) {
                console.log(`Updating ${item.name}...`);
                const updateDto = {
                    id: item.id,
                    name: item.name,
                    description: item.description,
                    price: item.price,
                    departmentId: item.departmentId,
                    categoryId: item.categoryId,
                    imageUrl: newUrl,
                    ingredients: item.ingredients || "",
                    preparationTimeMinutes: item.preparationTimeMinutes,
                    isAvailable: item.isAvailable
                };
                
                const putRes = await fetch(`${baseUrl}/Menu/${item.id}`, { 
                    method: "PUT", 
                    headers, 
                    body: JSON.stringify(updateDto) 
                });
                
                if (!putRes.ok) {
                    console.error(`Failed to update ${item.name}: ${putRes.status}`);
                    console.error(await putRes.text());
                } else {
                    console.log(`Successfully updated ${item.name}`);
                }
            }
        }
        console.log("Done updating images.");
    } catch (err) {
        console.error("Error occurred:", err);
    }
}

main();
