import { test, expect } from '../../../../../../../features/Base';
import { SearchFiltering } from '../../../../../../../pages/searchProductsFillter/searchinfiltering';
import products from '../../../../../../../utils/products.json'


test.describe('Search products', () => {
    test('search for products ',{tag:[process.env.regression_tag,process.env.smoke_tag].filter((tag): tag is string => tag !== undefined)}, async ({ page }) => {
        const productName = "sho"
        const searchFiltering = new SearchFiltering(page);
        await searchFiltering.goto();
        await searchFiltering.searchProducts(productName)

        const FromJsontitles = products.filter((product) => product.title.toLowerCase().includes(productName.toLowerCase())).map((product) => product.title.trim())
        console.log("from json", FromJsontitles)

        await expect
            .poll(async () => (await searchFiltering.getproductTitles()).sort())
            .toEqual([...FromJsontitles].sort())
    })

})

