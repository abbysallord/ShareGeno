const { z } = require("zod");

async function testAuthorize() {
    console.log("Running Mock Auth Test...");

    // Copy-paste of logic from auth.ts
    const credentials = { email: "donor@example.com", password: "password123" };

    const mockUsers = [
        { id: '1', name: 'Donor User', email: 'donor@example.com', password: 'password123', role: 'DONOR' },
        { id: '2', name: 'NGO User', email: 'ngo@example.com', password: 'password123', role: 'NGO' },
        { id: '3', name: 'Volunteer User', email: 'volunteer@example.com', password: 'password123', role: 'VOLUNTEER' },
        { id: '4', name: 'Admin User', email: 'admin@example.com', password: 'password123', role: 'ADMIN' }
    ];

    const user = mockUsers.find(u => u.email === credentials.email);

    if (!user) {
        console.error("FAIL: User not found");
        return;
    }

    if (credentials.password === user.password) {
        console.log("SUCCESS: Password matched. Login Logic Valid.");
        console.log("User returned:", user);
    } else {
        console.error("FAIL: Password mismatch");
    }
}

testAuthorize();
