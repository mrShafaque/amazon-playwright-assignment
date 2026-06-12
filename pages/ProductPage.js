import { expect } from "@playwright/test";

export class ProductPage {
    page;
    priceWhole;
    priceSymbol;
    priceFraction;
    addToCartButton;

    constructor(page) {
        this.page = page;
        this.priceSymbol = page.locator('.a-price-symbol').first();
        this.priceWhole = page.locator('.a-price-whole').first();
        this.priceFraction = page.locator('.a-price-fraction').first();
        this.addToCartButton = page.locator('#add-to-cart-button');
        this.proceedToBuy = page.locator('[data-feature-id="proceed-to-checkout-label"]')
    }

    async getPriceText() {
        const symbol = await this.priceSymbol.textContent();
        const whole = await this.priceWhole.textContent();
        const fraction = await this.priceFraction.textContent();
        return `${symbol ?? ''}${(whole ?? '').trim()}${(fraction ?? '00').trim()}`;
    }

    async addToCart() {
        await this.addToCartButton.nth(1).click({ force: true });
    }

    async verifyAddedToCart() {
        await expect(this.proceedToBuy).toBeVisible();
        await expect(this.proceedToBuy).toContainText('Proceed to Buy (1 item)');
    }
}