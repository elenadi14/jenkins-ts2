import { Locator, Page } from "@playwright/test";

export default class TopMenu {
    private homeLink: Locator;
    private loginLink: Locator;
    private registerLink: Locator;
    private aboutLink: Locator;
    private contactLink: Locator;
    private digitalDownloadsLink: Locator;
    private menuContainer: Locator;

    constructor(private page: Page) {
        this.menuContainer = page.locator('[data-testid="top-menu"], header, nav');
        this.homeLink = page.locator('a:has-text("Home"), [data-testid="home-link"]');
        this.loginLink = page.locator('a:has-text("Login"), [data-testid="login-link"]');
        this.registerLink = page.locator('a:has-text("Register"), [data-testid="register-link"]');
        this.aboutLink = page.locator('a:has-text("About"), [data-testid="about-link"]');
        this.contactLink = page.locator('a:has-text("Contact"), [data-testid="contact-link"]');
        this.digitalDownloadsLink = page.locator('a[href="/digital-downloads"]').first();
    }

    /**
     * Navigate to home page via menu link
     */
    async clickHome(): Promise<void> {
        await this.homeLink.click();
    }

    /**
     * Navigate to login page via menu link
     */
    async clickLogin(): Promise<void> {
        await this.loginLink.click();
    }

    /**
     * Navigate to registration page via menu link
     */
    async clickRegister(): Promise<void> {
        await this.registerLink.click();
    }

    /**
     * Navigate to about page via menu link
     */
    async clickAbout(): Promise<void> {
        await this.aboutLink.click();
    }

    /**
     * Navigate to contact page via menu link
     */
    async clickContact(): Promise<void> {
        await this.contactLink.click();
    }

    /**
     * Navigate to digital downloads category via menu link
     */
    async clickDigitalDownloads(): Promise<void> {
        await this.digitalDownloadsLink.click();
    }

    /**
     * Check if menu is visible
     */
    async isMenuVisible(): Promise<boolean> {
        return await this.menuContainer.isVisible();
    }

    /**
     * Check if a specific menu link is visible
     */
    async isLinkVisible(linkName: 'home' | 'login' | 'register' | 'about' | 'contact' | 'digital-downloads'): Promise<boolean> {
        const linkMap: Record<string, Locator> = {
            home: this.homeLink,
            login: this.loginLink,
            register: this.registerLink,
            about: this.aboutLink,
            contact: this.contactLink,
            'digital-downloads': this.digitalDownloadsLink
        };
        return await linkMap[linkName].isVisible();
    }

    /**
     * Get all menu links text
     */
    async getAllMenuLinks(): Promise<string[]> {
        return await this.page.locator('nav a, header a').allTextContents();
    }
}
