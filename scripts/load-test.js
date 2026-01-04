/**
 * 🧪 LOAD TESTING SCRIPT
 * Simulates concurrent users for performance testing
 * Run: node scripts/load-test.js
 */

const axios = require('axios');
const { performance } = require('perf_hooks');

// Configuration
const CONFIG = {
  baseURL: process.env.TEST_URL || 'http://localhost:3000',
  concurrentUsers: parseInt(process.env.CONCURRENT_USERS) || 100,
  requestsPerUser: parseInt(process.env.REQUESTS_PER_USER) || 10,
  rampUpTime: parseInt(process.env.RAMP_UP_TIME) || 5000, // ms
  testDuration: parseInt(process.env.TEST_DURATION) || 60000, // ms
};

// Results tracking
const results = {
  totalRequests: 0,
  successfulRequests: 0,
  failedRequests: 0,
  totalTime: 0,
  minTime: Infinity,
  maxTime: 0,
  errors: {},
  statusCodes: {},
};

// Test endpoints
const endpoints = [
  { method: 'GET', path: '/', weight: 10 },
  { method: 'GET', path: '/api/status', weight: 5 },
  { method: 'GET', path: '/api/influencers', weight: 3 },
  { method: 'POST', path: '/api/auth/login', weight: 1, data: { email: 'test@example.com', password: 'test123' } },
];

/**
 * Make a single request
 */
async function makeRequest(endpoint) {
  const startTime = performance.now();
  
  try {
    const config = {
      method: endpoint.method,
      url: `${CONFIG.baseURL}${endpoint.path}`,
      timeout: 30000,
      headers: {
        'User-Agent': 'LoadTestBot/1.0',
      },
    };

    if (endpoint.data) {
      config.data = endpoint.data;
    }

    const response = await axios(config);
    const endTime = performance.now();
    const duration = endTime - startTime;

    // Track results
    results.totalRequests++;
    results.successfulRequests++;
    results.totalTime += duration;
    results.minTime = Math.min(results.minTime, duration);
    results.maxTime = Math.max(results.maxTime, duration);
    
    // Track status codes
    const statusCode = response.status;
    results.statusCodes[statusCode] = (results.statusCodes[statusCode] || 0) + 1;

    return { success: true, duration, statusCode };
  } catch (error) {
    const endTime = performance.now();
    const duration = endTime - startTime;

    // Track errors
    results.totalRequests++;
    results.failedRequests++;
    results.totalTime += duration;

    const errorType = error.code || error.response?.status || 'UNKNOWN';
    results.errors[errorType] = (results.errors[errorType] || 0) + 1;

    if (error.response) {
      const statusCode = error.response.status;
      results.statusCodes[statusCode] = (results.statusCodes[statusCode] || 0) + 1;
    }

    return { success: false, duration, error: errorType };
  }
}

/**
 * Select random endpoint based on weight
 */
function selectEndpoint() {
  const totalWeight = endpoints.reduce((sum, e) => sum + e.weight, 0);
  let random = Math.random() * totalWeight;

  for (const endpoint of endpoints) {
    random -= endpoint.weight;
    if (random <= 0) {
      return endpoint;
    }
  }

  return endpoints[0];
}

/**
 * Simulate a single user
 */
async function simulateUser(userId) {
  const userResults = [];

  for (let i = 0; i < CONFIG.requestsPerUser; i++) {
    const endpoint = selectEndpoint();
    const result = await makeRequest(endpoint);
    userResults.push(result);

    // Random delay between requests (100-500ms)
    const delay = Math.floor(Math.random() * 400) + 100;
    await new Promise(resolve => setTimeout(resolve, delay));
  }

  return userResults;
}

/**
 * Run the load test
 */
async function runLoadTest() {
  console.log('🚀 Starting Load Test');
  console.log('Configuration:', CONFIG);
  console.log('-----------------------------------');

  const startTime = performance.now();
  const userPromises = [];

  // Ramp up users gradually
  const delayBetweenUsers = CONFIG.rampUpTime / CONFIG.concurrentUsers;

  for (let i = 0; i < CONFIG.concurrentUsers; i++) {
    userPromises.push(
      new Promise(async (resolve) => {
        await new Promise(r => setTimeout(r, i * delayBetweenUsers));
        const userResults = await simulateUser(i + 1);
        resolve(userResults);
      })
    );
  }

  // Wait for all users to complete
  await Promise.all(userPromises);

  const endTime = performance.now();
  const totalTestTime = endTime - startTime;

  // Calculate statistics
  const avgTime = results.totalTime / results.totalRequests;
  const successRate = (results.successfulRequests / results.totalRequests) * 100;
  const requestsPerSecond = (results.totalRequests / (totalTestTime / 1000)).toFixed(2);

  // Print results
  console.log('\n');
  console.log('📊 Load Test Results');
  console.log('===================================');
  console.log(`Total Test Duration: ${(totalTestTime / 1000).toFixed(2)}s`);
  console.log(`Concurrent Users: ${CONFIG.concurrentUsers}`);
  console.log(`Total Requests: ${results.totalRequests}`);
  console.log(`Successful Requests: ${results.successfulRequests}`);
  console.log(`Failed Requests: ${results.failedRequests}`);
  console.log(`Success Rate: ${successRate.toFixed(2)}%`);
  console.log('-----------------------------------');
  console.log('⏱️  Response Times:');
  console.log(`   Average: ${avgTime.toFixed(2)}ms`);
  console.log(`   Min: ${results.minTime.toFixed(2)}ms`);
  console.log(`   Max: ${results.maxTime.toFixed(2)}ms`);
  console.log('-----------------------------------');
  console.log(`🔥 Throughput: ${requestsPerSecond} req/s`);
  console.log('-----------------------------------');
  
  if (Object.keys(results.statusCodes).length > 0) {
    console.log('📡 Status Codes:');
    Object.entries(results.statusCodes).forEach(([code, count]) => {
      console.log(`   ${code}: ${count} (${((count / results.totalRequests) * 100).toFixed(1)}%)`);
    });
    console.log('-----------------------------------');
  }

  if (Object.keys(results.errors).length > 0) {
    console.log('❌ Errors:');
    Object.entries(results.errors).forEach(([error, count]) => {
      console.log(`   ${error}: ${count}`);
    });
    console.log('-----------------------------------');
  }

  // Performance assessment
  console.log('\n🎯 Performance Assessment:');
  
  if (avgTime < 200) {
    console.log('   ✅ EXCELLENT - Average response time < 200ms');
  } else if (avgTime < 500) {
    console.log('   ✅ GOOD - Average response time < 500ms');
  } else if (avgTime < 1000) {
    console.log('   ⚠️  FAIR - Average response time < 1s');
  } else {
    console.log('   ❌ POOR - Average response time > 1s');
  }

  if (successRate >= 99) {
    console.log('   ✅ EXCELLENT - Success rate >= 99%');
  } else if (successRate >= 95) {
    console.log('   ✅ GOOD - Success rate >= 95%');
  } else if (successRate >= 90) {
    console.log('   ⚠️  FAIR - Success rate >= 90%');
  } else {
    console.log('   ❌ POOR - Success rate < 90%');
  }

  if (parseFloat(requestsPerSecond) >= 100) {
    console.log('   ✅ EXCELLENT - Throughput >= 100 req/s');
  } else if (parseFloat(requestsPerSecond) >= 50) {
    console.log('   ✅ GOOD - Throughput >= 50 req/s');
  } else if (parseFloat(requestsPerSecond) >= 25) {
    console.log('   ⚠️  FAIR - Throughput >= 25 req/s');
  } else {
    console.log('   ❌ POOR - Throughput < 25 req/s');
  }

  console.log('\n✅ Load test completed!\n');

  // Exit with error code if test failed
  if (successRate < 95 || avgTime > 1000) {
    process.exit(1);
  }
}

// Run the test
if (require.main === module) {
  runLoadTest().catch((error) => {
    console.error('❌ Load test failed:', error);
    process.exit(1);
  });
}

module.exports = { runLoadTest };
