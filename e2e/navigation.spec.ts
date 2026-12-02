import { test, expect } from '@playwright/test'

test.describe('Navigation and footer links', () => {
  test('main navigation links resolve to correct pages including Home', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.desktop-nav').getByRole('link', { name: /home/i })).toHaveAttribute('href', '/')
    await expect(page.locator('.desktop-nav').getByRole('link', { name: /work/i })).toHaveAttribute('href', '/work/')
    await expect(page.locator('.desktop-nav').getByRole('link', { name: /about/i })).toHaveAttribute('href', '/about/')
    await expect(page.locator('.desktop-nav').getByRole('link', { name: /contact/i })).toHaveAttribute('href', '/contact/')
  })

  test('footer social links point to correct external URLs with brand icons', async ({ page }) => {
    await page.goto('/')
    const github = page.locator('footer').getByRole('link', { name: /github/i })
    await expect(github).toHaveAttribute('href', 'https://github.com/Thando-rgb')
    await expect(github.locator('img')).toHaveAttribute('src', '/icons/github.svg')
    const linkedin = page.locator('footer').getByRole('link', { name: /linkedin/i })
    await expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/thando-chipango')
    await expect(linkedin.locator('img')).toHaveAttribute('src', '/icons/linkedin.svg')
  })

  test('footer has a back to top button', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('footer').getByRole('button', { name: /back to top/i })).toBeVisible()
  })

  test('email and phone contact links resolve correctly on the contact page', async ({ page }) => {
    await page.goto('/contact/')

    await expect(page.getByRole('link', { name: 'thandochipango21@gmail.com' })).toHaveAttribute('href', 'mailto:thandochipango21@gmail.com')
    await expect(page.getByRole('link', { name: '+265 992 714 117' })).toHaveAttribute('href', 'tel:+265 992 714 117')
  })
})