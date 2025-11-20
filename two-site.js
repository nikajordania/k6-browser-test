import { browser } from 'k6/browser';
import { check } from 'k6';
import { open } from 'k6/experimental/fs';
import csv from 'k6/experimental/csv';
import { scenario } from 'k6/execution';
import { sleep, fail } from 'k6';
import { expect } from "https://jslib.k6.io/k6-testing/0.6.0/index.js";

export const options = {
    scenarios: {
        herokuapp_test: {
            executor: "constant-arrival-rate",
            rate: 1,
            timeUnit: "1m",
            duration: "10s",
            preAllocatedVUs: 7,
            maxVUs: 10,
            options: {
                browser: {
                    type: "chromium",
                },
            },
            exec: 'herokuapp',
        },

        quickpizza_test: {
            executor: "constant-arrival-rate",
            rate: 1,
            timeUnit: "1m",
            duration: "10s",
            preAllocatedVUs: 7,
            maxVUs: 10,
            options: {
                browser: {
                    type: "chromium",
                },
            },
            exec: 'quickpizza',

        },
    },
};

const file1 = await open('./data1.csv');
const file2 = await open('./data2.csv');

const csvRecords1 = await csv.parse(file1, { asObjects: true });
const csvRecords2 = await csv.parse(file2, { asObjects: true });


// --------------------------
// Scenario 1: HEROKUAPP
// --------------------------
export async function herokuapp() {

    const record = csvRecords1[scenario.iterationInTest % csvRecords1.length];
    console.log("HEROKUAPP: " + record.Username);

    const page = await browser.newPage();
    page.setDefaultTimeout(5000)

    try {
        await page.goto('https://the-internet.herokuapp.com/');
        await page.waitForSelector("h1")

        await expect.soft(page.locator("h1")).toHaveText('Welcome to the-internet');

    } catch (error) {
        fail(`Browser herokuapp iteration failed: ${error.message}`);
    } finally {
        await page.close();
    }
    sleep(1);
}

// --------------------------
// Scenario 2: QUICKPIZZA
// --------------------------
export async function quickpizza() {

    const record = csvRecords2[scenario.iterationInTest % csvRecords2.length];
    console.log("QUICKPIZZA: " + record.Username);

    const page = await browser.newPage();
    page.setDefaultTimeout(5000)

    try {
        await page.goto("https://quickpizza.grafana.com");
        await page.waitForSelector("h1")
        await expect.soft(page.locator("h1")).toHaveText("Looking to break out of your pizza routine?");

        // await page.locator('//button[. = "Pizza, Please!"]').click();
        // await page.waitForTimeout(500);

        // await page.screenshot({ path: "screenshot.png" });
        // await expect.soft(page.locator("div#recommendations")).not.toHaveText("");
    } catch (error) {
        fail(`Browser quickpizza iteration failed: ${error.message}`);
    } finally {
        await page.close();
    }

    sleep(1);
}
