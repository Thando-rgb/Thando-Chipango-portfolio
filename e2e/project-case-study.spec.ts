import { test, expect } from '@playwright/test'

test.describe('Project case study', () => {
  test('opens a case study page from the work index with back to projects', async ({ page }) => {
    await page.goto('/work/')
    await page.getByRole('link', { name: 'Explore Network Intrusion Detection' }).click()
    await expect(page).toHaveURL(/\/work\/network-intrusion-detection\/$/)
    await expect(page.getByRole('heading', { name: /network intrusion detection/i })).toBeVisible()
    await expect(page.getByRole('heading', { name: /the problem/i })).toBeVisible()

    await expect(page.getByRole('link', { name: /back to projects/i }).first()).toBeVisible()
  })

  test('home project card opens a simple preview dialog with case-study CTA', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Explore Network Intrusion Detection' }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('link', { name: /view full case study/i })).toHaveAttribute(
      'href',
      '/work/network-intrusion-detection/',
    )
  })
})