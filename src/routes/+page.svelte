
<script>
    // Importiert die Produktdaten.
    import { products } from '#lib/products.js';

    // Speichert die aktuell ausgewählte Seite.
    let currentPage = $state(1);

    // Legt die Anzahl der Produkte pro Seite fest.
    const itemsPerPage = 8;

    // Berechnet die Gesamtanzahl der Seiten.
    const totalPages = Math.ceil(products.length / itemsPerPage);

    // Berechnet den Startindex der aktuellen Seite.
    let startIndex = $derived((currentPage - 1) * itemsPerPage);

    // Berechnet den Endindex der aktuellen Seite.
    let endIndex = $derived(startIndex + itemsPerPage);

    // Wählt nur die Produkte der aktuellen Seite aus.
    let visibleProducts = $derived(products.slice(startIndex, endIndex));
</script>


<svelte:head>
    <title>UNIX. | Product Catalogue</title>
    <meta name="description" content="Explore our product catalogue." />
</svelte:head>

<div class="min-h-screen bg-[#f8f7f4] text-[#222222]">

    <!-- Navigation -->
    <nav class="flex items-center justify-between border-b border-gray-200 px-8 py-6">
        <h1 class="text-2xl font-bold tracking-widest">UNIX.</h1>

        <p class="text-sm tracking-wide text-gray-500">
            PRODUCT CATALOGUE
        </p>
    </nav>

    <!-- Introduction -->
    <main class="mx-auto max-w-7xl px-8 py-16">

        <section class="mb-12">
            <p class="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
                Discover our collection
            </p>

            <h2 class="text-4xl font-bold md:text-5xl">
                Find your next favourite.
            </h2>

            <p class="mt-4 max-w-xl text-gray-500">
                Explore our collection of carefully selected products.
                Discover something new on every page.
            </p>
        </section>

        <!-- Product information -->
        <section>
            <div class="mb-6 flex items-center justify-between">
                <h3 class="text-xl font-semibold">All Products</h3>

<!-- Zeigt den aktuellen Produktbereich und die Gesamtanzahl an. -->
<p class="text-sm text-gray-500">
    Showing {startIndex + 1}–{Math.min(endIndex, products.length)}
    of {products.length} products
</p>            </div>

        <!-- Produktkarten werden in einem Raster angezeigt. -->
<div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

    {#each visibleProducts as product (product.id)}
        <!-- Einzelne Produktkarte. -->
        <div class="overflow-hidden rounded-lg bg-white shadow-sm">

            <!-- Produktbild. -->
            <img
                src={product.image}
                alt={product.name}
                class="h-64 w-full object-cover"
            />

            <!-- Produktinformationen. -->
            <div class="p-4">
                <p class="text-xs uppercase tracking-wider text-gray-400">
                    {product.category}
                </p>

                <h4 class="mt-2 font-semibold">
                    {product.name}
                </h4>

                <p class="mt-2 text-gray-600">
                    €{product.price.toFixed(2)}
                </p>
            </div>

        </div>
    {/each}

</div>

<!-- Navigation zwischen den einzelnen Seiten. -->
<div class="mt-12 flex items-center justify-center gap-3">

    <!-- Wechselt zur vorherigen Seite. -->
    <button
        onclick={() => currentPage--}
        disabled={currentPage === 1}
        class="rounded-md border px-4 py-2 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
    >
        Previous
    </button>

    <!-- Erstellt einen Button für jede verfügbare Seite. -->
    {#each Array.from({ length: totalPages }) as _, index}

        <!-- Wechselt zur ausgewählten Seite und markiert die aktive Seite. -->
        <button
            onclick={() => currentPage = index + 1}
            class="rounded-md border px-4 py-2
                {currentPage === index + 1
                    ? 'bg-black text-white'
                    : 'bg-white hover:bg-gray-200'}"
        >
            {index + 1}
        </button>

    {/each}

    <!-- Wechselt zur nächsten Seite. -->
    <button
        onclick={() => currentPage++}
        disabled={currentPage === totalPages}
        class="rounded-md border px-4 py-2 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
    >
        Next
    </button>

</div>

        </section>

    </main>

</div>
