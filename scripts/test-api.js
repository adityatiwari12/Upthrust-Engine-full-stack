// Test script to verify API endpoints
const https = require('https');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

// Base URL for the API
const BASE_URL = 'http://localhost:3000/api';

// Function to test API endpoint
async function testEndpoint(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: `/api${path}`,
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = https.request(options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        try {
          const result = {
            statusCode: res.statusCode,
            statusMessage: res.statusMessage,
            headers: res.headers,
            data: responseData ? JSON.parse(responseData) : null,
          };
          resolve(result);
        } catch (error) {
          reject(new Error(`Error parsing response: ${error.message}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

// Test Stripe endpoint
async function testStripeEndpoint() {
  console.log('Testing Stripe endpoint...');
  
  try {
    const response = await testEndpoint('POST', '/stripe', {
      priceId: 'price_test_123', // This is a test price ID
      customerEmail: 'test@example.com'
    });
    
    console.log('Stripe endpoint response:', {
      status: response.statusCode,
      data: response.data
    });
  } catch (error) {
    console.error('Error testing Stripe endpoint:', error.message);
  }
}

// Run all tests
async function runTests() {
  console.log('Starting API tests...\n');
  
  // Test Stripe endpoint
  await testStripeEndpoint();
  
  console.log('\nAPI tests completed');
}

// Run the tests
runTests().catch(console.error);
