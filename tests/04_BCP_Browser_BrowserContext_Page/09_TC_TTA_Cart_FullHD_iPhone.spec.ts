import{test, expect} from '@playwright/test';

test('TC with full HD', async ({browser}) =>{

    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 },
        locale: 'en-US',
        timezoneId: 'America/New_York',
        geolocation: { latitude: 40.7128, longitude: -74.0060 },
        permissions: ['geolocation'],
    });
    const page = await context.newPage();
    await page.goto('https://www.thetestingacademy.com/');
    await context.close();
});

test('mobile context', async ({browser}) =>{

    const iphone = 
    {
         viewport: { width: 375, height: 667 },
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)',
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        
    };
    const context = await browser.newContext(iphone);
    const page = await context.newPage();
    await page.goto('https://www.thetestingacademy.com/');
    await context.close();
});
