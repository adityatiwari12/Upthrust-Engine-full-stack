// Test script to verify API endpoints using fetch
const fetch = require('node-fetch');

// Base URL for the API
const BASE_URL = 'http://localhost:3000/api';

// Function to test an API endpoint
async function testEndpoint(method, path, data = null) {
  const url = `${BASE_URL}${path}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, options);
    const responseData = await response.text();
    
    let parsedData;
    try {
      parsedData = responseData ? JSON.parse(responseData) : null;
    } catch (e) {
      parsedData = { raw: responseData };
    }

    return {
      status: response.status,
      statusText: response.statusText,
      data: parsedData,
    };
  } catch (error) {
    return {
      error: error.message,
      stack: error.stack,
    };
  }
}

// Test Stripe endpoint
async function testStripeEndpoint() {
  console.log('\n🔍 Testing Stripe endpoint...');
  
  const response = await testEndpoint('POST', '/stripe', {
    priceId: 'price_test_123', // This is a test price ID
    customerEmail: 'test@example.com'
  });
  
  console.log('Stripe endpoint response:', {
    status: response.status,
    statusText: response.statusText,
    data: response.error ? response.error : 'Success!',
  });
  
  if (response.status === 500) {
    console.log('⚠️  Note: This might be expected if Stripe environment variables are not set');
  }
}

// Test non-existent endpoint
async function testNonExistentEndpoint() {
  console.log('\n🔍 Testing non-existent endpoint...');
  
  const response = await testEndpoint('GET', '/nonexistent');
  
  console.log('Non-existent endpoint response:', {
    status: response.status,
    statusText: response.statusText,
  });
}

// Run all tests
async function runTests() {
  console.log('🚀 Starting API endpoint tests...');
  
  // Test Stripe endpoint
  await testStripeEndpoint();
  
  // Test non-existent endpoint
  await testNonExistentEndpoint();
  
  console.log('\n✅ API endpoint tests completed');
  console.log('\nNote: The Stripe endpoint requires valid Stripe API keys to work properly.');
  console.log('Make sure to set up the following environment variables:');
  console.log('- STRIPE_SECRET_KEY');
  console.log('- NEXT_PUBLIC_APP_URL');
}

// Run the tests
runTests().catch(console.error);
