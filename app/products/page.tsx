import Link from "next/link";

async function getProducts(
    search: string,
    minPrice: string,
    maxPrice: string,
    sort: string,
    page: string,
) {
    const params = new URLSearchParams();

    if (search) params.append("search", search);
    if (minPrice) params.append("minPrice", minPrice);
    if (maxPrice) params.append("maxPrice", maxPrice);
    if (sort) params.append("sort", sort);
    if (page) params.append("page", page);

    const res = await fetch(
        `http://localhost:3000/api/products?${params.toString()}`,
        { cache: "no-store" },
    );

    return res.json();
}

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{
        search?: string;
        minPrice?: string;
        maxPrice?: string;
        sort?: string;
        page?: string;
    }>;
}) {
    const {
        search = "",
        minPrice = "",
        maxPrice = "",
        sort = "",
        page = "1",
    } = await searchParams;

    const data = await getProducts(search, minPrice, maxPrice, sort, page);

    const products = data.products;
    const total = data.total;

    const totalPages = Math.ceil(total / 3);
    const currentPage = Number(page);

    function createPageLink(newPage: number) {
        const params = new URLSearchParams();

        if (search) params.append("search", search);
        if (minPrice) params.append("minPrice", minPrice);
        if (maxPrice) params.append("maxPrice", maxPrice);
        if (sort) params.append("sort", sort);

        params.append("page", String(newPage));

        return `/products?${params.toString()}`;
    }

    const inputClass =
        "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

    const pageBtn =
        "flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm font-medium transition";

    return (
        <main className="mx-auto max-w-7xl px-6 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                    Products
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Umumiy mahsulotlar:{" "}
                    <span className="font-semibold text-gray-900">{total}</span>
                </p>
            </div>

            <form className="mb-8 grid gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5">
                <input
                    type="text"
                    name="search"
                    placeholder="Search..."
                    defaultValue={search}
                    className={`${inputClass} lg:col-span-2`}
                />
                <input
                    type="number"
                    name="minPrice"
                    placeholder="Min price"
                    defaultValue={minPrice}
                    className={inputClass}
                />
                <input
                    type="number"
                    name="maxPrice"
                    placeholder="Max price"
                    defaultValue={maxPrice}
                    className={inputClass}
                />
                <select name="sort" defaultValue={sort} className={inputClass}>
                    <option value="">Default</option>
                    <option value="price-asc">Oshish</option>
                    <option value="price-desc">Kamayish</option>
                    <option value="title-asc">A dan Z ga</option>
                    <option value="title-desc">Z dan A ga</option>
                </select>

                <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 sm:col-span-2 lg:col-span-5"
                >
                    Filter
                </button>
            </form>

            <p className="mb-4 text-sm text-gray-500">
                Siz <span className="font-semibold text-gray-900">{page}</span>
                -sahifadasiz,{" "}
                <span className="font-semibold text-gray-900">
                    {totalPages}
                </span>{" "}
                dan
            </p>

            {products.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
                    <h2 className="text-lg font-semibold text-gray-700">
                        No products found.
                    </h2>
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((product: any) => (
                        <Link
                            key={product.id}
                            href={`/products/${product.id}`}
                            className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-md"
                        >
                            <h2 className="text-lg font-semibold text-gray-900 transition group-hover:text-blue-600">
                                {product.title}
                            </h2>
                            <p className="mt-2 text-xl font-bold text-blue-600">
                                ${product.price}
                            </p>
                            <span className="mt-4 inline-block text-sm font-medium text-gray-500 transition group-hover:text-blue-600">
                                Batafsil →
                            </span>
                        </Link>
                    ))}
                </div>
            )}

            {totalPages > 1 && (
                <nav className="mt-10 flex flex-wrap items-center justify-center gap-2">
                    {currentPage > 1 && (
                        <Link
                            href={createPageLink(currentPage - 1)}
                            className={`${pageBtn} text-gray-700 hover:bg-blue-50 hover:text-blue-600`}
                        >
                            Previous
                        </Link>
                    )}

                    {Array.from({ length: totalPages }, (_, index) => (
                        <Link
                            key={index}
                            href={createPageLink(index + 1)}
                            className={`${pageBtn} ${
                                currentPage === index + 1
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                            }`}
                        >
                            {index + 1}
                        </Link>
                    ))}

                    {currentPage < totalPages && (
                        <Link
                            href={createPageLink(currentPage + 1)}
                            className={`${pageBtn} text-gray-700 hover:bg-blue-50 hover:text-blue-600`}
                        >
                            Next
                        </Link>
                    )}
                </nav>
            )}
        </main>
    );
}
