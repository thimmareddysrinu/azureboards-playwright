import {test,expect} from '../../../../../features/Base'
import {ProductList} from '../../../../../pages/ProductData/storage-emmoreceProduct'

test.describe('Product Adding Flow', { tag: [process.env.regression_tag,process.env.ui_tag].filter((tag):tag is string=>tag !==undefined) }, () => {
  
  test('adding product and completing checkout', async ({ page, loginIfRequired }) => {
    const productName = 'Cotton T-Shirt';
    const productsPage = new ProductList(page);

   
    await productsPage.goto();
    await productsPage.addproduct()
    

  })
});