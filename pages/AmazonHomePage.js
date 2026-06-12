export class AmazonHomePage {
    page;
    searchBox;
    searchButton;


    constructor(page) {
        let SEARCH_BOX_ELEM = "#twotabsearchtextbox"
        let SEARCH_BTN = "#nav-search-submit-button"
        this.page = page;
        this.searchBox = page.locator(SEARCH_BOX_ELEM);
        this.searchButton = page.locator(SEARCH_BTN);
    }

    async goto() {
        await this.page.goto('/');
    }

    async searchFor(term) {
        await this.searchBox.fill(term);
        await this.searchButton.click();
    }
}