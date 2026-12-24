/**
 * ============================================================================
 * KURD BID — CENTRAL COMMERCIAL & WHITE-LABEL CONFIGURATION
 * ============================================================================
 * To connect this app to a new Supabase project, custom domain, Google OAuth
 * Client ID, or Google Apps Script OTP relay, simply edit the values below.
 * ============================================================================
 */
window.KURDBID_CONFIG = {
  appName: 'Kurd Bid',
  liveWebUrl: 'https://kurdbid-app.pages.dev',

  // 1. Supabase Realtime Cloud Database (Run supabase-setup.sql in SQL Editor)
  supabaseUrl: 'https://bjvccvfbyvumypgvlnre.supabase.co',
  supabasePublishableKey: 'sb_publishable_tatDHFrT1zeX4OpTlzUmZQ_D09hHpPv',

  // 2. Google 1-Click OAuth 2.0 Web Client ID (Google Cloud Console -> Clients)
  googleClientId: '169489254049-90p3vd75h7bj5nm31f82vhrdgfqr8lp8.apps.googleusercontent.com',

  // 3. Google Apps Script Primary-Inbox OTP Relay (backend/google-apps-script-otp.gs)
  googleScriptUrl: 'https://script.google.com/macros/s/AKfycbyMWQfsnKj6fZhF7h6PzyFxshk0Ayyk6JwBLfQo6HZOu8H2u7BNG7kv5EEmTOSbMaz5xg/exec',

  // 4. Default Store Settings (Can also be changed live inside Admin -> Settings)
  defaultCurrency: 'IQD',
  defaultLocalDeliveryFee: 3000,
  defaultOtherDeliveryFee: 5000
};
