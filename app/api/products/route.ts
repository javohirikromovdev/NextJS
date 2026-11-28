import { products } from "./data";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const minPrice = Number(searchParams.get("minPrice")) || 0;
    const maxPrice = Number(searchParams.get("maxPrice")) || Infinity;

    const filteredProducts = await products.filter((product) => {
        const matchesTitle = product.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesPrice =
            product.price >= minPrice && product.price <= maxPrice;

        return matchesTitle && matchesPrice;
    });

    const sort = searchParams.get("sort") || "";

    if (sort === "price-asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }
    if (sort === "price-desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    if (sort === "title-asc") {
        filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sort === "title-desc") {
        filteredProducts.sort((a, b) => b.title.localeCompare(a.title));
    }

    const page = Number(searchParams.get("page")) || 1;
    const limit = 3;

    const start = (page - 1) * limit;
    const end = start + limit;

    const paginatedProducts = filteredProducts.slice(start, end);

    return Response.json({
        products: paginatedProducts,
        total: filteredProducts.length,
    });
}

export async function POST(request: Request) {
    const body = await request.json();

    products.push(body);

    return Response.json({
        message: "Mahsulot yaratildi",
        product: body,
    });
}
