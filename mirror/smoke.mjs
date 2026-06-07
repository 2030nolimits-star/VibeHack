import { chromium } from '@playwright/test'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SS = (name) => path.join(__dirname, `ss_${name}.png`)

const browser = await chromium.launch({ headless: false, slowMo: 200 })
const page = await browser.newPage({ viewport: { width: 420, height: 850 } })

console.log('→ Loading app...')
await page.goto('http://localhost:5175')
await page.waitForLoadState('networkidle')
await page.screenshot({ path: SS('01_auth') })
console.log('✓ Screen 1: Auth/API modal')

// Hit Demo Mode
const demoBtn = page.getByText('Demo Mode')
await demoBtn.waitFor({ timeout: 5000 })
await demoBtn.click()
await page.waitForTimeout(800)
await page.screenshot({ path: SS('02_stage_select') })
console.log('✓ Demo mode activated — Stage scenario select')

// Pick first scenario card
const firstCard = page.locator('button').filter({ hasText: 'Planning a night out' })
await firstCard.waitFor({ timeout: 5000 })
await firstCard.click()
await page.waitForTimeout(400)
await page.screenshot({ path: SS('03_scenario_selected') })
console.log('✓ Scenario selected')

// Click Let's go
const goBtn = page.getByText("Let's go")
await goBtn.click()
await page.screenshot({ path: SS('04_loading') })
console.log('→ Loading scene...')

// Wait for chat to start appearing (Vote button or at least one message)
await page.waitForSelector('.msg-in', { timeout: 30000 })
await page.waitForTimeout(3000)
await page.screenshot({ path: SS('05_chat_playing') })
console.log('✓ Chat is animating')

// Wait for scene complete (Vote button appears)
await page.getByText('Vote').waitFor({ timeout: 60000 })
await page.screenshot({ path: SS('06_scene_done') })
console.log('✓ Scene complete — Vote button visible')

// Click Vote
await page.getByText('Vote →').click()
await page.waitForTimeout(500)
await page.screenshot({ path: SS('07_voting') })
console.log('✓ Voting screen')

// Vote for first player (pick "That's you")
const voteBtn = page.getByText("Oh that's you").first()
await voteBtn.waitFor({ timeout: 5000 })
await voteBtn.click()
await page.waitForTimeout(600)

// Vote for second player
await page.getByText("Kinda?").first().click()
await page.waitForTimeout(600)

// Vote for third player
await page.getByText("Literally you").first().click()
await page.waitForTimeout(500)
await page.screenshot({ path: SS('08_loading_verdicts') })
console.log('→ Loading verdicts...')

// Wait for results
await page.getByText('VERDICT IS IN').waitFor({ timeout: 30000 })
await page.waitForTimeout(1000)
await page.screenshot({ path: SS('09_results') })
console.log('✓ Verdict screen — results shown')

// Scroll to see verdict card
await page.evaluate(() => window.scrollTo(0, 400))
await page.waitForTimeout(500)
await page.screenshot({ path: SS('10_verdict_card') })
console.log('✓ Verdict card visible')

console.log('\n✅ Full run complete — all screens work.')
console.log('Screenshots saved to mirror/ss_*.png')

await browser.close()
