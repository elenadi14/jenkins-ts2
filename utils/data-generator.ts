/**
* Generates a random email address using timestamp
* @returns A random email string in format: user_<timestamp>@example.com
*/
export function generateRandomEmail(): string {
    const timestamp = Date.now();
    return `user_${timestamp}@example.com`;
}
