// Test script for signup/login functionality

const BASE_URL = 'http://localhost:5000';

const log = (title, response) => {
  console.log(`\n${'='.repeat(60)}`);
  console.log(title);
  console.log(`${'='.repeat(60)}`);
  console.log(`Status: ${response.status}`);
  console.log('Response:', JSON.stringify(response.data, null, 2));
};

const testSignup = async (name, email, password, shouldFail = false) => {
  try {
    const response = await fetch(`${BASE_URL}/api/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role: 'end_user' })
    });
    const data = await response.json();
    log(`TEST: Signup - ${email}`, { status: response.status, data });
    return { status: response.status, data };
  } catch (err) {
    console.error('Signup error:', err.message);
  }
};

const testLogin = async (email, password) => {
  try {
    const response = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    log(`TEST: Login - ${email}`, { status: response.status, data });
    return { status: response.status, data };
  } catch (err) {
    console.error('Login error:', err.message);
  }
};

const testGetMe = async (token) => {
  try {
    const response = await fetch(`${BASE_URL}/api/auth/me`, {
      method: 'GET',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    const data = await response.json();
    log('TEST: Get User Info', { status: response.status, data });
    return { status: response.status, data };
  } catch (err) {
    console.error('GetMe error:', err.message);
  }
};

async function runTests() {
  console.log('Starting Auth Tests...');
  
  // Test 1: Valid signup
  let result = await testSignup('John Doe', 'john@test.com', 'password123');
  let token = result?.data?.token;
  
  // Test 2: Duplicate email
  await testSignup('Jane Doe', 'john@test.com', 'password456');
  
  // Test 3: Weak password
  await testSignup('Bob Smith', 'bob@test.com', '123');
  
  // Test 4: Valid login
  result = await testLogin('john@test.com', 'password123');
  token = result?.data?.token;
  
  // Test 5: Invalid password
  await testLogin('john@test.com', 'wrongpassword');
  
  // Test 6: Get user info with token
  if (token) {
    await testGetMe(token);
  }
  
  // Test 7: Invalid token
  await testGetMe('invalid-token-123');
  
  console.log('\n' + '='.repeat(60));
  console.log('All tests completed!');
  console.log('='.repeat(60));
}

runTests().catch(console.error);
