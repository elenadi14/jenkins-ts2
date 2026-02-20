import { Locator, Page } from "@playwright/test";

export default class USPSLookupZip {

    // fields / locators
    private streetField: Locator;
    private cityField: Locator;
    private stateSelect: Locator;
    private findButton: Locator

    // constructor
    constructor(private page: Page) {
        this.streetField = page.getByRole('textbox', { name: '*Street Address' });
        this.cityField = page.getByRole('textbox', { name: 'City' });
        this.stateSelect = page.getByLabel('State', { exact: true });
        this.findButton = page.getByRole('button', { name: 'Find' });
    }

    // methods
    async goto() {
       await this.page.goto('https://tools.usps.com/zip-code-lookup.htm?byaddress');
    }

    async fillStreetField(street: string) {
        await this.streetField.fill(street);
    }

    async fillRequiredFields(street: string, city: string, state: string) {
        await this.streetField.fill(street);
        await this.cityField.fill(city);
        await this.stateSelect.selectOption(state);
    }

    async clickFind() {
        await this.findButton.click();
    }


}