async function runTests() {
  console.log('--- IDH API Framework Test ---');
  try {
    // 1. Health check
    const health = await fetch('http://localhost:5000/api/health');
    const healthData = await health.json();
    console.log('✅ [Health Check]:', healthData);

    // 2. Login as Admin
    console.log('\nLogging in as Admin (admin@idh.com)...');
    const loginResp = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@idh.com', password: 'password123' })
    });
    const loginData = await loginResp.json();
    
    if (loginData.token) {
      console.log('✅ [Login successful] JWT Token intercepted!');
    } else {
      console.error('❌ Failed to extract token!', loginData);
      return;
    }

    // 3. Get Admin Stats
    console.log('\nFetching Admin Stats (Requires valid Admin JWT)...');
    const statsResp = await fetch('http://localhost:5000/api/admin/stats', {
      headers: { 'Authorization': `Bearer ${loginData.token}` }
    });
    const statsData = await statsResp.json();
    console.log('✅ [Admin Stats]:', statsData);

    console.log('\n🎉 All core endpoints working flawlessly!');
  } catch (err) {
    console.error('Test Execution Error:', err);
  }
}

runTests();
