
<script>
    // Importiert die Produktdaten.
    import { products } from '#lib/products.js';

    // Importiert die aktuellen URL-Informationen.
    import { page } from '$app/state';

    // Ermöglicht die Aktualisierung der URL.
    import { pushState } from '$app/navigation';

    // Speichert die aktuell ausgewählte Seite.
    let currentPage = $state(1);

    // Speichert die Anzahl der Produkte pro Seite.
    let itemsPerPage = $state(8);

    // Berechnet die Gesamtanzahl der Seiten.
    let totalPages = $derived(Math.ceil(products.length / itemsPerPage));

    // Berechnet den Startindex der aktuellen Seite.
    let startIndex = $derived((currentPage - 1) * itemsPerPage);

    // Berechnet den Endindex der aktuellen Seite.
    let endIndex = $derived(startIndex + itemsPerPage);

    // Wählt die Produkte der aktuellen Seite aus.
    let visibleProducts = $derived(products.slice(startIndex, endIndex));

    // Liest die Seitennummer und Produktanzahl aus der URL.
    // Synchronisiert die Pagination mit den URL-Parametern.
$effect(() => {
    // Liest die Produktanzahl aus der URL.
    const limit = Number(page.url.searchParams.get('limit'));

    // Überprüft die Produktanzahl.
    const validLimit = [4, 8, 12].includes(limit) ? limit : 8;

    // Aktualisiert die Produktanzahl.
    itemsPerPage = validLimit;

    // Aktualisiert die aktuelle Seitennummer.
    currentPage = Math.min(
        Math.ceil(products.length / validLimit),
        Math.max(1, Math.floor(Number(page.url.searchParams.get('page')) || 1))
    );
});

    // Ändert die aktuelle Seite und aktualisiert die URL.
    // Aktualisiert die Seitennummer und die Produktanzahl.
function changePage(pageNumber, limit = itemsPerPage) {

    // Aktualisiert die Anzahl der Produkte pro Seite.
    itemsPerPage = limit;

    // Aktualisiert die aktuell ausgewählte Seite.
    currentPage = pageNumber;

    // Erstellt eine Kopie der aktuellen URL.
    const url = new URL(page.url);

    // Speichert die aktuelle Seitennummer in der URL.
    url.searchParams.set('page', pageNumber);

    // Speichert die Produktanzahl in der URL.
    url.searchParams.set('limit', limit);

    // Aktualisiert die URL ohne vollständiges Neuladen.
    pushState(url, {});
}

// Erstellt eine verkürzte Liste der sichtbaren Seitennummern.
function getVisiblePages(current, total) {

    // Speichert die sichtbaren Seitennummern und Auslassungspunkte.
    const pages = [];

    // Durchläuft alle verfügbaren Seiten.
    for (let i = 1; i <= total; i++) {

        // Zeigt alle Seiten an, wenn es maximal 7 Seiten gibt.
        // Ansonsten werden die erste, letzte und benachbarte Seiten angezeigt.
        if (
            total <= 7 ||
            i === 1 ||
            i === total ||
            Math.abs(i - current) <= 1
        ) {
            pages.push(i);
        }

        // Fügt Auslassungspunkte für ausgeblendete Seiten hinzu.
        else if (pages[pages.length - 1] !== '...') {
            pages.push('...');
        }
    }

    // Gibt die fertige Liste zurück.
    return pages;
}

// Aktualisiert die sichtbaren Seiten bei jeder Änderung der Pagination.
let visiblePages = $derived(getVisiblePages(currentPage, totalPages));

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
<!-- Passt die Abstände an die jeweilige Bildschirmgröße an. -->
<main class="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-16">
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
<!-- Ordnet die Produktinformationen abhängig von der Bildschirmgröße an. -->
<div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h3 class="text-xl font-semibold">All Products</h3>

            <!-- Zeigt den aktuellen Produktbereich und die Gesamtanzahl an. -->
                <p class="text-sm text-gray-500">
                    Showing {startIndex + 1}–{Math.min(endIndex, products.length)}
                     of {products.length} products
                </p> 
                
<!-- Ermöglicht die Auswahl der Produktanzahl pro Seite. -->
<div class="mb-6 flex items-center justify-end gap-3">

    <!-- Beschriftung des Auswahlfeldes. -->
    <label for="pageSize" class="text-sm text-gray-500">
        Products per page:
    </label>

    <!-- Speichert die ausgewählte Produktanzahl und setzt die Seite zurück. -->
    
<!-- Ermöglicht die Auswahl der Produktanzahl pro Seite. -->
<!-- Ermöglicht die Auswahl der Produktanzahl pro Seite. -->
<!-- Ermöglicht die Auswahl der Produktanzahl pro Seite. -->
<select
    id="pageSize"
    value={itemsPerPage}
    onchange={(event) => changePage(1, Number(event.currentTarget.value))}
    class="rounded-md border bg-white px-4 py-2"
>
    <!-- Verfügbare Produktanzahlen pro Seite. -->
    <option value={4}>4</option>
    <option value={8}>8</option>
    <option value={12}>12</option>
</select>


</div>
          
             </div>

        <!-- Produktkarten werden in einem Raster angezeigt. -->
<div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

    {#each visibleProducts as product (product.id)}
        <!-- Einzelne Produktkarte. -->
        <div class="overflow-hidden rounded-lg bg-white shadow-sm">

            <!-- Produktbild. -->
            <img
                src={product.image}
                alt={product.name}
                class="h-56 w-full object-cover sm:h-64"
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

<!-- Ordnet die Seitennavigation flexibel an und erlaubt einen Zeilenumbruch. -->
<div class="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">

    <!-- Wechselt zur vorherigen Seite. -->
    <button
        onclick={() => changePage(currentPage - 1)}
        disabled={currentPage === 1}
        class="rounded-md border px-4 py-2 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
    >
        Previous
    </button>

    <!-- Erstellt einen Button für jede verfügbare Seite. -->
    
<!-- Zeigt die sichtbaren Seitennummern an. -->
{#each visiblePages as pageNumber}

    {#if pageNumber === '...'}

        <!-- Kennzeichnet ausgeblendete Seiten. -->
        <span class="px-2 text-gray-500">
            ...
        </span>

    {:else}

        <!-- Navigiert zur ausgewählten Seite. -->
        <button
            onclick={() => changePage(pageNumber)}
            aria-current={currentPage === pageNumber ? 'page' : undefined}
            class="rounded-md border px-4 py-2
                {currentPage === pageNumber
                    ? 'bg-black text-white'
                    : 'bg-white hover:bg-gray-200'}"
        >
            {pageNumber}
        </button>

    {/if}

{/each}


    <!-- Wechselt zur nächsten Seite. -->
    <button
        onclick={() => changePage(currentPage + 1)}
        disabled={currentPage === totalPages}
        class="rounded-md border px-4 py-2 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
    >
        Next
    </button>

</div>

        </section>

    </main>

</div>
