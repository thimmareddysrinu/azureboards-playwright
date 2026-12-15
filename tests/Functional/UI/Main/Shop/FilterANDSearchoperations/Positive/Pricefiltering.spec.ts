import { test, expect } from '../../../../../../../features/Base';
import { SearchFiltering } from '../../../../../../../pages/searchProductsFillter/searchinfiltering';
import products from '../../../../../../../utils/products.json'

const toNumber = (price: string | number) =>
    typeof price === 'number' ? price : Number(price.replace(/[^0-9.]/g, ''));
test.describe('Search products', () => {
    test('search for products based price Range ',{tag:[process.env.regression_tag,process.env.smoke_tag].filter((tag): tag is string => tag !== undefined)}, async ({ page }) => {
        const pricerange=50
        const searchFiltering = new SearchFiltering(page);
        await searchFiltering.goto()
        await searchFiltering.pricefilter(pricerange)

        const FromJsontitles = products.filter((product) => toNumber(product.price) <= pricerange).map((t)=>t.title.trim())
        const getproduct=(await searchFiltering.getproductTitles()).sort()
        console.log("GETPRODUCTS0",getproduct)
        console.log("FROMJSONF",FromJsontitles)
        expect([...getproduct].sort()).toEqual([...FromJsontitles].sort());;
        });

    });