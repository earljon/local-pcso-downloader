import { chromium } from 'playwright';
import fs from 'fs';

import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { format } from 'date-fns';

import dotenv from 'dotenv';
dotenv.config();

const s3 = new S3Client({ 
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
});

const PROFILE = '.pw-pcso-profile';
const S3_BUCKET = 'data.pinoylotto.com';

const getPcsoData = async (req, res) => {
    try {
        const context = await chromium.launchPersistentContext(PROFILE, {
            channel: 'chrome',        // use real Chrome
            headless: true,          // headful works better with Akamai
            viewport: { width: 1366, height: 900 },
            locale: 'en-US',
            timezoneId: 'Asia/Manila',
            userAgent:
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36',
        });

        const page = await context.newPage();

        await page.setExtraHTTPHeaders({
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
            'Referer': 'https://www.pcso.gov.ph/',
        });

        await page.goto('https://www.pcso.gov.ph/SearchLottoResult.aspx', {
            waitUntil: 'domcontentloaded',
            timeout: 60000,
        });

        // Give any CDN/js challenge a moment to complete + let the table render
        await page.waitForTimeout(3000);

        // Pull all rows from the first data table on the page
        // const rows = await page.$$eval('table tr', trs =>
        //     trs.map(tr => Array.from(tr.cells).map(td => td.innerText.trim()))
        // );

        const htmlContent = await page.content();
        await context.close();

        const now = new Date(); // Example date, replace with new Date() for current date
        const formattedDate = format(now, 'MM-dd-yyyy'); // e.g., 09-22-2024
        const year = format(now, 'yyyy'); // e.g., 2024
        const month = format(now, 'MMMM'); // e.g., "September" (full month name)

        // Define S3 key path with full month name
        const s3Key = `results/downloads/${year}/${month}/${formattedDate}.html`;

        console.log(`INFO: Saving HTML to S3 at ${s3Key}`);

        // Save HTML to the S3 bucket
        await saveHTMLToS3(S3_BUCKET, s3Key, htmlContent);

        // const data = {
        //     status: 'success',
        //     message: rows
        // };
        // res.json(data);
        res.send(htmlContent);      
    } catch (error) {
        res.status(500).json({ 
            status: 'error',
            message: error.message 
        });
    }
};

const saveHTMLToS3 = async (bucketName, key, body) => {
  const params = {
    Bucket: bucketName,
    Key: key,
    Body: body,
    ContentType: 'text/html',
  };

  const command = new PutObjectCommand(params);
  await s3.send(command);
};

export { getPcsoData };
