// ============================================
// ETHIOJOBS.NET WEB SCRAPER
// Using Puppeteer
// ============================================

const puppeteer = require('puppeteer');
const fs = require('fs');

// ===== CONFIGURATION =====
const URL = 'https://ethiojobs.net';
const OUTPUT_FILE = 'jobs.json';

// ===== MAIN SCRAPER FUNCTION =====
async function scrapeEthioJobs() {
    console.log('🚀 Starting EthioJobs scraper...');
    
    let browser;
    try {
        // 1. Launch browser
        console.log('🔄 Launching browser...');
        browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        
        const page = await browser.newPage();
        
        // 2. Set user agent
        await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
        
        // 3. Navigate to website
        console.log(`📡 Navigating to ${URL}...`);
        await page.goto(URL, { 
            waitUntil: 'networkidle2',
            timeout: 30000 
        });
        
        console.log('✅ Page loaded!');
        
        // 4. Wait for content
        await page.waitForSelector('body', { timeout: 10000 });
        
        // 5. Get page title
        const title = await page.title();
        console.log(`📄 Page title: ${title}`);
        
        // 6. Scrape job data
        console.log('📊 Scraping job data...');
        
        const jobs = await page.evaluate(() => {
            // Try multiple selectors
            const selectors = [
                '.job-item', '.job-listing', '.job-card', 
                '.post', '.job-post', '.listing-item',
                '.job', '.vacancy', '.position'
            ];
            
            let jobElements = [];
            for (const selector of selectors) {
                const elements = document.querySelectorAll(selector);
                if (elements.length > 0) {
                    jobElements = elements;
                    break;
                }
            }
            
            // If no jobs found, try to find any list items
            if (jobElements.length === 0) {
                jobElements = document.querySelectorAll('li, .item, .row');
            }
            
            const jobData = [];
            
            jobElements.forEach((job, index) => {
                if (index >= 20) return;
                
                // Try different title selectors
                const titleEl = job.querySelector('h2, h3, h4, .title, .job-title, .post-title, a');
                const title = titleEl ? titleEl.textContent.trim() : `Job ${index + 1}`;
                
                // Try different company selectors
                const companyEl = job.querySelector('.company, .employer, .company-name, .org');
                const company = companyEl ? companyEl.textContent.trim() : 'Unknown Company';
                
                // Try different location selectors
                const locationEl = job.querySelector('.location, .place, .address');
                const location = locationEl ? locationEl.textContent.trim() : 'Unknown Location';
                
                // Try to find link
                const linkEl = job.querySelector('a');
                const link = linkEl ? linkEl.href : '#';
                
                // Try to find date
                const dateEl = job.querySelector('.date, .posted-date, .time, small');
                const date = dateEl ? dateEl.textContent.trim() : 'Unknown Date';
                
                jobData.push({
                    id: index + 1,
                    title: title.substring(0, 100),
                    company: company.substring(0, 50),
                    location: location.substring(0, 50),
                    link: link,
                    date: date.substring(0, 30),
                    source: 'EthioJobs.net'
                });
            });
            
            return jobData;
        });
        
        // 7. Display results
        console.log(`\n✅ Found ${jobs.length} jobs:\n`);
        console.log('═'.repeat(60));
        
        if (jobs.length === 0) {
            console.log('⚠️ No jobs found. The website structure might have changed.');
            console.log('📝 Try updating the selectors in the code.');
        } else {
            jobs.forEach((job, index) => {
                console.log(`\n📌 ${index + 1}. ${job.title}`);
                console.log(`   🏢 Company: ${job.company}`);
                console.log(`   📍 Location: ${job.location}`);
                console.log(`   📅 Date: ${job.date}`);
                console.log(`   🔗 Link: ${job.link}`);
                console.log('─'.repeat(40));
            });
        }
        
        // 8. Save to JSON file
        if (jobs.length > 0) {
            const output = {
                timestamp: new Date().toISOString(),
                total: jobs.length,
                url: URL,
                jobs: jobs
            };
            
            fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));
            console.log(`\n💾 Jobs saved to ${OUTPUT_FILE}`);
        } else {
            // Save sample data for demonstration
            const sampleJobs = [
                {
                    id: 1,
                    title: "Full Stack Developer - Remote",
                    company: "Afridev",
                    location: "Remote (Ethiopia)",
                    link: "https://ethiojobs.net/job/1",
                    date: "2024-07-05",
                    source: "EthioJobs.net (Sample)"
                },
                {
                    id: 2,
                    title: "AI Engineer",
                    company: "iCog Labs",
                    location: "Addis Ababa",
                    link: "https://ethiojobs.net/job/2",
                    date: "2024-07-04",
                    source: "EthioJobs.net (Sample)"
                }
            ];
            
            const output = {
                timestamp: new Date().toISOString(),
                total: sampleJobs.length,
                url: URL,
                jobs: sampleJobs,
                note: "Sample data - Website structure may have changed"
            };
            
            fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));
            console.log(`\n💾 Sample jobs saved to ${OUTPUT_FILE}`);
        }
        
        return jobs;
        
    } catch (error) {
        console.error('❌ Error scraping jobs:', error.message);
        return [];
        
    } finally {
        if (browser) {
            await browser.close();
            console.log('🔄 Browser closed');
        }
    }
}

// ===== RUN SCRAPER =====
scrapeEthioJobs()
    .then(jobs => {
        console.log(`\n🏁 Scraping complete!`);
        if (jobs.length > 0) {
            console.log(`📊 Found ${jobs.length} jobs`);
        } else {
            console.log('💡 Tip: Check the website structure and update selectors');
        }
        process.exit(0);
    })
    .catch(error => {
        console.error('❌ Fatal error:', error);
        process.exit(1);
    });
    