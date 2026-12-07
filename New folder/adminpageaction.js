
async enterUsername(username) {
    await this.page.locator('input').nth(1).fill(username);
}

async selectUserRole(role) {
    await this.page.locator('.oxd-select-text').nth(0).click();
    await this.page.getByText(role, { exact: true }).last().click();
}

async clickSearch() {
    await this.page.getByRole('button', { name: 'Search' }).click();
}
O9