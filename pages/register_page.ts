import { Locator, Page } from "@playwright/test";
import TopMenu from "../components/TopMenu";
 
export default class RegisterPage {
    private topMenu: TopMenu;
    // Fields / Locators for form elements
    private maleGenderRadio: Locator;
    private femaleGenderRadio: Locator;
    private firstNameField: Locator;
    private lastNameField: Locator;
    private dateOfBirthDaySelect: Locator;
    private dateOfBirthMonthSelect: Locator;
    private dateOfBirthYearSelect: Locator;
    private emailField: Locator;
    private companyField: Locator;
    private newsletterCheckbox: Locator;
    private passwordField: Locator;
    private confirmPasswordField: Locator;
    private registerButton: Locator;
 
    // Constructor
    constructor(private page: Page) {
        this.topMenu = new TopMenu(page);
        this.maleGenderRadio = page.locator('#gender-male');
        this.femaleGenderRadio = page.locator('#gender-female');
        this.firstNameField = page.locator('#FirstName');
        this.lastNameField = page.locator('#LastName');
        this.dateOfBirthDaySelect = page.locator('select[name="DateOfBirthDay"]');
        this.dateOfBirthMonthSelect = page.locator('select[name="DateOfBirthMonth"]');
        this.dateOfBirthYearSelect = page.locator('select[name="DateOfBirthYear"]');
        this.emailField = page.locator('#Email');
        this.companyField = page.locator('#Company');
        this.newsletterCheckbox = page.locator('#Newsletter');
        this.passwordField = page.locator('#Password');
        this.confirmPasswordField = page.locator('#ConfirmPassword');
        this.registerButton = page.locator('#register-button');
    }
 
    // Methods
    async goto(url: string) {
        await this.page.goto(url);
    }
 
    async selectGender(gender: 'male' | 'female') {
        if (gender === 'male') {
            await this.maleGenderRadio.check();
        } else {
            await this.femaleGenderRadio.check();
        }
    }
 
    async fillPersonalDetails(firstName: string, lastName: string, email: string) {
        await this.firstNameField.fill(firstName);
        await this.lastNameField.fill(lastName);
        await this.emailField.fill(email);
    }
 
    async fillDateOfBirth(day: string, month: string, year: string) {
        await this.dateOfBirthDaySelect.selectOption(day);
        await this.dateOfBirthMonthSelect.selectOption(month);
        await this.dateOfBirthYearSelect.selectOption(year);
    }
 
    async fillCompanyName(company: string) {
        await this.companyField.fill(company);
    }
 
    async setNewsletterSubscription(subscribe: boolean) {
        if (subscribe) {
            await this.newsletterCheckbox.check();
        } else {
            await this.newsletterCheckbox.uncheck();
        }
    }
 
    async fillPassword(password: string) {
        await this.passwordField.fill(password);
    }
 
    async fillConfirmPassword(confirmPassword: string) {
        await this.confirmPasswordField.fill(confirmPassword);
    }
 
    async fillPasswordFields(password: string) {
        await this.fillPassword(password);
        await this.fillConfirmPassword(password);
    }
 
    async fillRequiredFields(
        firstName: string,
        lastName: string,
        email: string,
        password: string
    ) {
        await this.fillPersonalDetails(firstName, lastName, email);
        await this.fillPasswordFields(password);
    }
 
    async fillCompleteForm(
        gender: 'male' | 'female',
        firstName: string,
        lastName: string,
        email: string,
        password: string,
        dateOfBirth?: { day: string; month: string; year: string },
        company?: string,
        newsletter: boolean = true
    ) {
        await this.selectGender(gender);
        await this.fillPersonalDetails(firstName, lastName, email);
        
        if (dateOfBirth) {
            await this.fillDateOfBirth(dateOfBirth.day, dateOfBirth.month, dateOfBirth.year);
        }
        
        if (company) {
            await this.fillCompanyName(company);
        }
        
        await this.setNewsletterSubscription(newsletter);
        await this.fillPasswordFields(password);
    }
 
    async submitForm() {
        await this.registerButton.click();
    }
 
    async getValidationError(fieldName: 'FirstName' | 'LastName' | 'Email' | 'Password' | 'ConfirmPassword'): Promise<string> {
        const errorLocator = this.page.locator(`[data-valmsg-for="${fieldName}"]`);
        return await errorLocator.textContent() || '';
    }
 
    async isFormVisible(): Promise<boolean> {
        return await this.registerButton.isVisible();
    }
 
    async isPasswordValid(): Promise<boolean> {
        // Check if password meets the minimum 6 character requirement
        const passwordValue = await this.passwordField.inputValue();
        return passwordValue.length >= 6;
    }
 
    async getPasswordValue(): Promise<string> {
        return await this.passwordField.inputValue();
    }
 
    async getConfirmPasswordValue(): Promise<string> {
        return await this.confirmPasswordField.inputValue();
    }
 
    async doPasswordsMatch(): Promise<boolean> {
        const password = await this.getPasswordValue();
        const confirmPassword = await this.getConfirmPasswordValue();
        return password === confirmPassword;
    }

    /**
     * Get the TopMenu component
     */
    getTopMenu(): TopMenu {
        return this.topMenu;
    }
}
 