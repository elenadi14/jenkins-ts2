import { test, expect } from "@playwright/test";
import DigitalDownloadsPage from "../pages/digital_downloads_page";

test.describe("Digital Downloads Page - Sorting", () => {
    let digitalDownloadsPage: DigitalDownloadsPage;
    let testPage: any;

    test.beforeEach(async ({ page }) => {
        testPage = page;
        digitalDownloadsPage = new DigitalDownloadsPage(page);
        await digitalDownloadsPage.goto("https://nop-qa.portnov.com/digital-downloads");
        await digitalDownloadsPage.waitForProductsToLoad();
    });

    test("should verify page is loaded with heading", async () => {
        const heading = await digitalDownloadsPage.getPageHeading();
        expect(heading).toContain("Digital downloads");
    });

    test("should display products", async () => {
        const count = await digitalDownloadsPage.getProductCount();
        expect(count).toBeGreaterThan(0);
    });

    test("should sort by Name A to Z", async () => {
        // Get initial products
        const initialProducts = await digitalDownloadsPage.getProducts();
        expect(initialProducts.length).toBeGreaterThan(0);

        // Sort by Name A to Z
        await digitalDownloadsPage.sortByNameAtoZ();
        
        // Wait a moment for the sort to take effect (DOM update)
        await testPage.waitForTimeout(1000);

        // Get sorted products
        const sortedProducts = await digitalDownloadsPage.getProducts();
        
        // Get product titles
        const sortedTitles = sortedProducts.map(p => p.title);
        
        // Verify titles are sorted alphabetically
        const expectedTitles = [...sortedTitles].sort((a, b) => a.localeCompare(b));
        
        expect(sortedTitles).toEqual(expectedTitles);
    });

    test("should sort by Price Low to High", async () => {
        // Get initial products
        const initialProducts = await digitalDownloadsPage.getProducts();
        expect(initialProducts.length).toBeGreaterThan(0);

        // Sort by Price Low to High
        await digitalDownloadsPage.sortByPriceLowToHigh();
        
        // Wait a moment for the sort to take effect
        await testPage.waitForTimeout(1000);

        // Get sorted products
        const sortedProducts = await digitalDownloadsPage.getProducts();
        
        // Extract numeric prices (removing $ and converting to number)
        const prices = sortedProducts.map(p => {
            const priceText = p.price.replace('$', '').replace(/,/g, '');
            const price = parseFloat(priceText);
            return isNaN(price) ? Infinity : price; // Handle "N/A" or empty as infinity
        });
        
        // Verify prices are sorted in ascending order (or they contain N/A at the end)
        for (let i = 0; i < prices.length - 1; i++) {
            if (prices[i] !== Infinity && prices[i + 1] !== Infinity) {
                expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
            }
        }
    });
});
