$ErrorActionPreference = "Stop"
try {
    $tokenResponse = Invoke-RestMethod -Uri "https://restaurant-api-production-c072.up.railway.app/api/v1/Auth/login" -Method Post -ContentType "application/json" -Body '{"email":"admin@restaurant.com","password":"Admin@123"}'
    $token = $tokenResponse.data.token
    $headers = @{ Authorization = "Bearer $token" }
    $baseUrl = "https://restaurant-api-production-c072.up.railway.app/api/v1"

    Write-Host "Token retrieved successfully."

    # 1. Create Departments
    $kitchenDept = Invoke-RestMethod -Uri "$baseUrl/Departments" -Method Post -Headers $headers -ContentType "application/json" -Body (@{ name = "المطبخ"; description = "Kitchen Department"; icon = "kitchen" } | ConvertTo-Json)
    $baristaDept = Invoke-RestMethod -Uri "$baseUrl/Departments" -Method Post -Headers $headers -ContentType "application/json" -Body (@{ name = "الباريستا"; description = "Barista Department"; icon = "coffee" } | ConvertTo-Json)

    $kitchenDeptId = $kitchenDept.data.id
    $baristaDeptId = $baristaDept.data.id

    Write-Host "Departments created: $kitchenDeptId, $baristaDeptId"

    # 2. Create Categories
    $foodCat = Invoke-RestMethod -Uri "$baseUrl/Categories" -Method Post -Headers $headers -ContentType "application/json" -Body (@{ name = "أطباق رئيسية"; description = "Main Courses"; departmentId = $kitchenDeptId; displayOrder = 1 } | ConvertTo-Json)
    $drinksCat = Invoke-RestMethod -Uri "$baseUrl/Categories" -Method Post -Headers $headers -ContentType "application/json" -Body (@{ name = "مشروبات ساخنة"; description = "Hot Drinks"; departmentId = $baristaDeptId; displayOrder = 1 } | ConvertTo-Json)

    $foodCatId = $foodCat.data.id
    $drinksCatId = $drinksCat.data.id

    Write-Host "Categories created: $foodCatId, $drinksCatId"

    # 3. Create Menu Items
    $kitchenItems = @(
        @{ name = "شاورما دجاج"; description = "شاورما دجاج طازجة"; price = 5000; departmentId = $kitchenDeptId; categoryId = $foodCatId; preparationTimeMinutes = 15; isAvailable = $true; imageUrl = "https://img.freepik.com/premium-photo/chicken-shawarma-wrap-with-garlic-sauce_1205047-49.jpg" },
        @{ name = "برغر لحم"; description = "برغر لحم مع البطاطا"; price = 8000; departmentId = $kitchenDeptId; categoryId = $foodCatId; preparationTimeMinutes = 20; isAvailable = $true; imageUrl = "https://img.freepik.com/free-photo/delicious-hamburger-with-sesame-seeds-isolated-white-background_125540-3444.jpg" },
        @{ name = "بيتزا مارغريتا"; description = "بيتزا عائلية"; price = 12000; departmentId = $kitchenDeptId; categoryId = $foodCatId; preparationTimeMinutes = 25; isAvailable = $true; imageUrl = "https://img.freepik.com/free-photo/pizza-pizza-filled-with-tomatoes-salami-olives_140725-1200.jpg" }
    )

    foreach ($item in $kitchenItems) {
        Invoke-RestMethod -Uri "$baseUrl/MenuItems" -Method Post -Headers $headers -ContentType "application/json" -Body ($item | ConvertTo-Json) | Out-Null
    }

    $baristaItems = @(
        @{ name = "قهوة تركية"; description = "قهوة تركية أصيلة"; price = 2500; departmentId = $baristaDeptId; categoryId = $drinksCatId; preparationTimeMinutes = 5; isAvailable = $true; imageUrl = "https://img.freepik.com/free-photo/cup-coffee-with-beans-around-it_1142-32121.jpg" },
        @{ name = "كابتشينو"; description = "كابتشينو بالحليب"; price = 3500; departmentId = $baristaDeptId; categoryId = $drinksCatId; preparationTimeMinutes = 5; isAvailable = $true; imageUrl = "https://img.freepik.com/free-photo/cup-cappuccino-coffee-with-latte-art-foam_1142-38604.jpg" },
        @{ name = "شاي عراقي"; description = "شاي مهيل"; price = 1000; departmentId = $baristaDeptId; categoryId = $drinksCatId; preparationTimeMinutes = 3; isAvailable = $true; imageUrl = "https://img.freepik.com/free-photo/hot-tea-glass-cup_144627-14227.jpg" }
    )

    foreach ($item in $baristaItems) {
        Invoke-RestMethod -Uri "$baseUrl/MenuItems" -Method Post -Headers $headers -ContentType "application/json" -Body ($item | ConvertTo-Json) | Out-Null
    }

    Write-Host "Menu Items created."

    # 4. Create Tables
    $tables = @(
        @{ tableNumber = "T-01"; code = "TBL01"; capacity = 2; location = "الصالة الرئيسية"; zone = "Main"; isActive = $true; isOrderingEnabled = $true },
        @{ tableNumber = "T-02"; code = "TBL02"; capacity = 4; location = "الصالة الرئيسية"; zone = "Main"; isActive = $true; isOrderingEnabled = $true },
        @{ tableNumber = "T-03"; code = "TBL03"; capacity = 4; location = "الصالة الرئيسية"; zone = "Main"; isActive = $true; isOrderingEnabled = $true },
        @{ tableNumber = "VIP-1"; code = "VIP01"; capacity = 6; location = "قسم العوائل"; zone = "VIP"; isActive = $true; isOrderingEnabled = $true },
        @{ tableNumber = "VIP-2"; code = "VIP02"; capacity = 8; location = "قسم العوائل"; zone = "VIP"; isActive = $true; isOrderingEnabled = $true },
        @{ tableNumber = "OUT-1"; code = "OUT01"; capacity = 4; location = "الحديقة الخارجية"; zone = "Outdoor"; isActive = $true; isOrderingEnabled = $true }
    )

    foreach ($table in $tables) {
        Invoke-RestMethod -Uri "$baseUrl/Tables" -Method Post -Headers $headers -ContentType "application/json" -Body ($table | ConvertTo-Json) | Out-Null
    }

    Write-Host "Tables created."
    Write-Host "Successfully seeded Departments, Categories, Menu Items, and Tables."
} catch {
    Write-Host "Error: $($_.Exception.Message)"
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $reader.ReadToEnd()
    }
}
