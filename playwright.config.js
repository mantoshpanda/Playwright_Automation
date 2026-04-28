// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir : './Test',
  timeout : 40*1000,
  expect  : {timeout: 40*1000},
  reporter: 'html',
  use: {
    browserName : 'chromium',
    headless    : false
  },

});