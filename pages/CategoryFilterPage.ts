

import { Page, Locator } from '@playwright/test';

export class CategoryFilterPage {
  readonly page: Page;
  readonly handTools: Locator;
  readonly productNames: Locator;
  readonly paginationLinks: Locator;

  readonly subcategories = [
    'Hammer',
    'Hand Saw',
    'Wrench',
    'Screwdriver',
    'Pliers',
    'Chisels',
    'Measures',
  ];

  constructor(page: Page) {
    this.page = page;

    this.handTools = page.getByLabel('Hand Tools');
    this.productNames = page.locator('[data-test="product-name"]');
    this.paginationLinks = page.locator('.pagination .page-link');
  }

  async navigate() {
    await this.page.goto('https://practicesoftwaretesting.com');
  }

  async selectHandTools() {
    await this.handTools.check();
  }

  async unselectHandTools() {
    await this.handTools.uncheck();
  }

  async selectHandToolsById() {
    await this.page
      .locator('[data-test="category-01M8HRF8F7NKY2WPR1S4P42HVE"]')
      .check();
  }

  getSubcategory(name: string) {
    return this.page.getByLabel(name);
  }

  async countPages() {
    const links = await this.paginationLinks.count();
    return links - 2;
  }

  async goToLastPage() {
    const pages = await this.countPages();
    await this.paginationLinks.nth(pages).click();
  }

  async getFirstProductName() {
    return (await this.productNames.first().textContent())?.trim();
  }

  async getProductCount() {
    return this.productNames.count();
  }
}
