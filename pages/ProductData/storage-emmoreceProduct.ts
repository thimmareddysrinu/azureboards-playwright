


import { Page, Locator } from "@playwright/test"
import {addProductToStorage,storedProducts,saveProductsToFile} from '../../utils/products'

export class ProductList {
    readonly page: Page
    readonly productgrid: Locator
    readonly ShopButton: Locator
    readonly Tourkip: Locator
    readonly cartbutton: Locator
    readonly checkbutton: Locator
    readonly shoopingaddressform: Locator
    readonly paymentform: Locator
    readonly placeorderbutton: Locator
    readonly checkoutorderbutton: Locator
    readonly nextbutton: Locator
    

    constructor(page: Page) {
        this.page = page;
        this.ShopButton = this.page.getByTestId("cta-shop");
        this.Tourkip = this.page.getByTestId("tour-skip");
        this.productgrid = this.page.getByTestId("product-grid");
        this.cartbutton = this.page.getByRole('link', { name: "cart" });
        this.checkbutton = this.page.getByRole('button', { name: "Proceed to checkout" });
        this.shoopingaddressform = this.page.getByTestId("step-shipping-form")
        this.paymentform = this.page.getByTestId("step-payment-form")
        this.checkoutorderbutton = this.page.getByTestId("confirm-order")
        this.placeorderbutton = this.page.getByTestId("place-order")
        this.nextbutton = this.page.getByTestId("step-next")
    }

    async goto() {
        await this.page.goto(process.env.BASE_URL!)
        // await this.Tourkip.click()
        await this.ShopButton.click()
        await this.productgrid.waitFor()

    }

    async addproduct() {

        const cards = await this.productgrid.locator(".product-card").all();
        for(let i=0;i<cards.length;i++){

                const alldata = cards[i].locator(".product-card-body");

            const title = (await alldata.locator(".product-card-title a").innerText()).trim();
            const category = (await alldata.locator(".row .badge-muted").innerText()).trim();
            
            // Check if the out-of-stock badge actually appears on this card
            const outofstock = await alldata.locator(".row .badge-danger").isVisible();
            
            const startsOrRating = (await alldata.locator(".stars span.muted").innerText()).replace(/[()]/g, "").trim();
            const price = (await alldata.locator(".product-card-price").innerText()).trim();


            console.log(title,outofstock,category,startsOrRating,price)
              addProductToStorage({
                title,
                category,
                inStock: !outofstock, 
                startsOrRating,
                price
            });
        }
        await this.page.getByTestId("page-next").click()
        for(let i=0;i<cards.length;i++){

                const alldata = cards[i].locator(".product-card-body");

            const title = (await alldata.locator(".product-card-title a").innerText()).trim();
            const category = (await alldata.locator(".row .badge-muted").innerText()).trim();
            
            // Check if the out-of-stock badge actually appears on this card
            const outofstock = await alldata.locator(".row .badge-danger").isVisible();
            
            const startsOrRating = (await alldata.locator(".stars span.muted").innerText()).replace(/[()]/g, "").trim();
            const price = (await alldata.locator(".product-card-price").innerText()).trim();


            console.log(title,outofstock,category,startsOrRating,price)
              addProductToStorage({
                title,
                category,
                inStock: !outofstock, 
                startsOrRating,
                price
            });
        }
        // Save the array to utils/products.json
        saveProductsToFile();
        console.log("Saved Products:", storedProducts);

        }



    }
