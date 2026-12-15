import { test, expect } from '../../../../../../../features/Base';
import { SearchFiltering } from '../../../../../../../pages/searchProductsFillter/searchinfiltering';
import products from '../../../../../../../utils/products.json';

const toNumber = (p: string | number) =>
    typeof p === "number" ? p : parseFloat(p.replace(/[^0-9.]/g, ""));

type Product = (typeof products)[number];

const sortCases: { value: string; compare: (a: Product, b: Product) => number }[] = [
    { value: "price-asc",  compare: (a, b) => toNumber(a.price) - toNumber(b.price) },
    { value: "price-desc", compare: (a, b) => toNumber(b.price) - toNumber(a.price) },
    { value: "name",       compare: (a, b) => a.title.trim().localeCompare(b.title.trim()) },
];

test.describe('Sort products', () => {
    for (const { value, compare } of sortCases) {
        test(`sort products by ${value}`, {tag:[process.env.regression_tag,process.env.smoke_tag].filter((tag): tag is string => tag !== undefined)}, async ({ page }) => {
            const searchFiltering = new SearchFiltering(page);
            await searchFiltering.goto();

            const expected = [...products].sort(compare).map((p) => p.title.trim());

            await searchFiltering.sortfilter(value);

            // wait for the grid to re-render in the new order before reading
            await expect(
                searchFiltering.productgrid.locator(".product-card-title a").first()
            ).toHaveText(expected[0]);

            const UIproducts = await searchFiltering.getproductTitles();
            console.log(`UI products sorted by ${value}:`, UIproducts);
            console.log(`Expected products sorted by ${value}:`, expected);
            expect(UIproducts).toEqual(expected);
        });
    }
});