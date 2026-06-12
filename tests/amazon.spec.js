import { test } from '@playwright/test';
import { AmazonHomePage } from '../pages/AmazonHomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductPage } from '../pages/ProductPage';


// Test Case 1: iPhone
test('Search and add iPhone, print its price', async ({ page }) => {
    const home = new AmazonHomePage(page);
    const results = new SearchResultsPage(page);
    const iPhone = 'iPhone 17'

    await home.goto();
    await home.searchFor(iPhone);
    const productPage = await results.openFirstResult();
    const product = new ProductPage(productPage);

    await product.addToCart();
    await product.verifyAddedToCart()

    const price = await product.getPriceText();
    console.log('Selected iPhone price:', price);

});

// Test Case 2: Galaxy
test('Search and add Galaxy, print its price', async ({ page }) => {
    const home = new AmazonHomePage(page);
    const results = new SearchResultsPage(page);
    const galaxy = 'Galaxy S25'

    await home.goto();
    await home.searchFor(galaxy);
    const productPage = await results.openFirstResult();
    const product = new ProductPage(productPage);

    await product.addToCart();
    await product.verifyAddedToCart()

    const price = await product.getPriceText();
    console.log('Selected Galaxy price:', price);

});