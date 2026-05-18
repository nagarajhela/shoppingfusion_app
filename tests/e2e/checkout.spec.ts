import { test, expect } from '@playwright/test';

// ==============================================================================
// SHOPFUSION QA: END-TO-END CHECKOUT VALIDATION
// ==============================================================================
// Simulates a real user journey from product discovery to Stripe payment completion.

test.describe('Unified Checkout Flow', () => {

  test.beforeEach(async ({ page }) => {
    // Seed test user state via API before UI interaction
    await page.request.post('http://localhost:3000/api/testing/seed-session', {
      data: { role: 'customer' }
    });
    
    await page.goto('http://localhost:3000');
  });

  test('should successfully complete a multi-vendor transaction', async ({ page }) => {
    // 1. Search for items via AI Gateway
    await page.getByPlaceholder('Ask Aura to find anything...').fill('Truffle Pizza and Headphones');
    await page.keyboard.press('Enter');

    // Wait for Vector Search results
    await expect(page.getByText('AI Match: Mario\'s Truffle Pizza')).toBeVisible({ timeout: 5000 });
    
    // 2. Add to Unified Cart
    await page.getByRole('button', { name: 'Add Pizza to Cart' }).click();
    await page.getByRole('button', { name: 'Add Headphones to Cart' }).click();

    // 3. Open Cart Drawer
    await page.getByRole('button', { name: 'View Cart' }).click();
    await expect(page.getByText('Unified Total')).toBeVisible();

    // 4. Initiate Checkout
    await page.getByRole('button', { name: 'Secure Checkout' }).click();

    // 5. Stripe Integration QA (Simulated in Test Env)
    // Wait for Stripe Elements iframe to mount
    const stripeIframe = page.frameLocator('iframe[name^="__privateStripeFrame"]');
    await stripeIframe.locator('input[name="cardnumber"]').fill('4242424242424242'); // Stripe test card
    await stripeIframe.locator('input[name="exp-date"]').fill('12/28');
    await stripeIframe.locator('input[name="cvc"]').fill('123');
    
    await page.getByRole('button', { name: 'Pay Now' }).click();

    // 6. Validate Success View & DB consistency
    await expect(page.getByText('Payment Successful')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText('AI Delivery Agent Assigned')).toBeVisible();

    // 7. Backend Validation
    const response = await page.request.get('http://localhost:3000/api/testing/verify-order');
    const order = await response.json();
    
    expect(order.status).toBe('paid');
    expect(order.items.length).toBe(2);
  });

});
