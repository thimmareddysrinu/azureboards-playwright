


import { Page, Locator } from "@playwright/test"
import {addProductToStorage,storedProducts,saveProductsToFile} from '../../utils/products'
import { expect } from "../../features/Base";
import products from '../../utils/products.json'


export class SearchFiltering {
    readonly page: Page
    readonly productgrid: Locator
    readonly ShopButton: Locator
    readonly Tourkip: Locator
  readonly searchproduct: Locator
  readonly pricefilterrange: Locator
    readonly resultCount: Locator
    readonly nextbutton: Locator
    readonly sorting: Locator
    

    constructor(page: Page) {
        this.page = page;
        this.ShopButton = this.page.getByTestId("cta-shop");
        this.Tourkip = this.page.getByTestId("tour-skip");
        this.productgrid = this.page.getByTestId("product-grid");
        this.searchproduct=this.page.locator("#search")
        this.pricefilterrange=this.page.locator("#price")
        this.nextbutton = this.page.getByTestId("page-next")
        this.resultCount=this.page.getByTestId("results-count")
        this.sorting=this.page.getByTestId('sort-select')
    }

    async goto() {
        await this.page.goto(process.env.SHOP_URL!)
    }

    async searchProducts(productName:string) {
        await this.searchproduct.clear()
        await this.searchproduct.pressSequentially(productName,{delay:200})
        await this.productgrid.waitFor({state:"visible"})
       const titles= await this.productgrid.locator(".product-card-title a").allInnerTexts()
        console.log(titles)
        
}
async getproductTitles():Promise<string[]>{
    const titleLocator = this.productgrid.locator(".product-card-title a");
    const allTitles: string[] = [];
    await titleLocator.first().waitFor({ state: "visible" });
    
    while(true){
        const titles = (await titleLocator.allInnerTexts()).map((t)=>t.trim());
        allTitles.push(...titles);
        if(!(await this.nextbutton.isVisible())||!(await this.nextbutton.isEnabled())){
            break;
        }
        await this.nextbutton.click();
         
        await expect(titleLocator.first()).not.toHaveText(titles[0]);
        
    }
    return allTitles;

    
    
}
  async pricefilter(pricerange:number) {
    await this.pricefilterrange.fill(String(pricerange))
    
}
 async sortfilter(method:string) {
    await this.sorting.selectOption({value:method})

}
 async navbar() {
    const navcateg=await this.page.getByTestId("categories a").textContent()
}
 async allCategory(category:string){
   await this.page.locator("#category").selectOption({value:category})
}

    }
