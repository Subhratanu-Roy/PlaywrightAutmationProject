// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { builtinModules } from 'node:module';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 40 * 1000,
  reporter : 'html',
  headless : false,
  use :{
    browserName: 'chromium',
   // baseURL:'https://www.qaplayground.com',

  }
  
});

module.exports = config;

