import { chromium } from 'playwright'

export async function launch() {
  if (process.env.CV_BROWSER) return chromium.launch({ executablePath: process.env.CV_BROWSER })
  try {
    return await chromium.launch()
  } catch (error) {
    if (!error.message.includes("Executable doesn't exist")) throw error
    return chromium.launch({ channel: 'msedge' })
  }
}
