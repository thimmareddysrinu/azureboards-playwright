import {test,expect} from '../../../../../../../features/Base'
import {ProductsPage} from '../../../../../../../pages/products/addingprod'

test.describe("order product", { tag: ["@regression", "@smoke"] }, async () => {

    test("add product to cart",async({page})=>{
        const productName='Cotton T-Shirt'

        const productpage=new ProductsPage(page)
        await productpage.goto()
        await productpage.addproducts(productName)
       const cartitems=await productpage.cartpage(productName)
       await expect(cartitems.title).toContainText(productName);
        await expect(cartitems.price).toContainText("19.99"); 





    })

})