export class SearchResultsPage {
    page;
    firstResult;

    constructor(page) {
        this.page = page;
        this.firstResult = page.locator('[data-cy="title-recipe"]').nth(2);
    }

    async openFirstResult() {
        const [productPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.firstResult.click(),
        ]);
        await productPage.waitForLoadState();
        return productPage;
    }
}