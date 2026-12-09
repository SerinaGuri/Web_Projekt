
// Enthält die Produktdaten mit Name, Kategorie, Preis und Bild-ID.
const productData = [

    // Taschen
    ["Classic Leather Bag", "Bags", 89.99, "1548036328-c9fa89d128fa"],
    ["Casual Backpack", "Bags", 64.99, "1553062407-98eeb64c6a62"],
    ["Classic Tote Bag", "Bags", 54.99, "1590874103328-eac38a683ce7"],
    ["Modern Backpack", "Bags", 79.99, "1581605405669-fcdf81165afa"],
    ["Elegant Handbag", "Bags", 119.99, "1584917865442-de89df76afd3"],
    ["Shoulder Bag", "Bags", 69.99, "1566150905458-1bf1fc113f0d"],
    ["Everyday Handbag", "Bags", 59.99, "1559563458-527698bf5295"],
    ["Premium Tote", "Bags", 99.99, "1544816155-12df9643f363"],

    // Schuhe
    ["Everyday Sneakers", "Shoes", 74.99, "1542291026-7eec264c27ff"],
    ["White Sneakers", "Shoes", 89.99, "1600269452121-4f2416e55c28"],
    ["Running Shoes", "Shoes", 94.99, "1460353581641-37baddab0fa2"],
    ["Classic Trainers", "Shoes", 79.99, "1608231387042-66d1773070a5"],
    ["Canvas Sneakers", "Shoes", 49.99, "1525966222134-fcfa99b8ae77"],
    ["Urban Sneakers", "Shoes", 109.99, "1600185365483-26d7a4cc7519"],
    ["Leather Boots", "Shoes", 139.99, "1608256246200-53e635b5b65f"],
    ["Sport Sneakers", "Shoes", 99.99, "1605348532760-6753d2c43329"],

    // Accessoires
    ["Minimalist Watch", "Accessories", 129.99, "1523275335684-37898b6baf30"],
    ["Classic Sunglasses", "Accessories", 49.99, "1511499767150-a48a237f0083"],
    ["Leather Wallet", "Accessories", 39.99, "1627123424574-724758594e93"],
    ["Silver Watch", "Accessories", 149.99, "1524805444758-089113d48a6d"],
    ["Vintage Sunglasses", "Accessories", 59.99, "1572635196237-14b3f281503f"],
    ["Elegant Watch", "Accessories", 189.99, "1522312346375-d1a52e2b99b3"],
    ["Classic Cap", "Accessories", 24.99, "1588850561407-ed78c282e89b"],
    ["Gold Necklace", "Accessories", 79.99, "1611652022419-a9419f74343d"],

    // Kleidung
    ["Classic White T-Shirt", "Clothing", 29.99, "1521572163474-6864f9cf17ab"],
    ["Denim Jacket", "Clothing", 89.99, "1543076447-215ad9ba6923"],
    ["Casual Hoodie", "Clothing", 59.99, "1556821840-3a63f95609a7"],
    ["Classic Jeans", "Clothing", 69.99, "1542272604-787c3835535d"],
    ["Elegant Dress", "Clothing", 99.99, "1595777457583-95e059d581b8"],
    ["Winter Sweater", "Clothing", 79.99, "1576566588028-4147f3842f27"],
    ["Casual Shirt", "Clothing", 49.99, "1598033129183-c4f50c736f10"],
    ["Premium Jacket", "Clothing", 129.99, "1591047139829-d91aecb6caea"],

    // Technologie
    ["Wireless Headphones", "Technology", 149.99, "1505740420928-5e560c06d30e"],
    ["Digital Camera", "Technology", 399.99, "1516035069371-29a1b244cc32"],
    ["Smartphone", "Technology", 699.99, "1511707171634-5f897ff02aa9"],
    ["Laptop", "Technology", 999.99, "1496181133206-80ce9b88a853"],
    ["Wireless Keyboard", "Technology", 89.99, "1587829741301-dc798b83add3"],
    ["Computer Mouse", "Technology", 49.99, "1527814050087-3793815479db"],
    ["Portable Speaker", "Technology", 79.99, "1608043152269-423dbba4e7e1"],
    ["Smartwatch", "Technology", 249.99, "1546868871-7041f2a55e12"],

    // Wohnen und Lifestyle
    ["Modern Chair", "Lifestyle", 199.99, "1503602642458-232111445657"],
    ["Table Lamp", "Lifestyle", 89.99, "1507473885765-e6ed057f782c"],
    ["Ceramic Vase", "Lifestyle", 39.99, "1578500494198-246f612d3b3d"],
    ["Indoor Plant", "Lifestyle", 29.99, "1485955900006-10f4d324d411"],
    ["Coffee Mug", "Lifestyle", 19.99, "1514228742587-6b1558fcca3d"],
    ["Classic Notebook", "Lifestyle", 14.99, "1531346878377-a5be20888e57"],
    ["Scented Candle", "Lifestyle", 24.99, "1603006905003-be475563bc59"],
    ["Decorative Cushion", "Lifestyle", 34.99, "1584100936595-c0654b55a2e2"]
];

// Wandelt die Produktdaten in einzelne Produktobjekte um.
const allProducts = productData.map((product, index) => {
    return {
        id: index + 1,
        name: product[0],
        category: product[1],
        price: product[2],
        image: `https://images.unsplash.com/photo-${product[3]}?w=600`
    };
});

// Erstellt eine feste, gemischte Reihenfolge der Produkte.
export const products = Array.from(
    { length: allProducts.length },
    (_, index) => allProducts[(index * 17) % allProducts.length]
);