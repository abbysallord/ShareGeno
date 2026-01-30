import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    const password = await bcrypt.hash('password123', 10)

    // Donor
    const donor = await prisma.user.upsert({
        where: { email: 'donor@hotgmail.com' },
        update: {},
        create: {
            email: 'donor@hotgmail.com',
            name: 'Donor User',
            password,
            role: 'DONOR',
        },
    })

    // NGO
    const ngo = await prisma.user.upsert({
        where: { email: 'ngo@hotmail.com' },
        update: {},
        create: {
            email: 'ngo@hotmail.com',
            name: 'NGO User',
            password,
            role: 'NGO',
            ngoProfile: {
                create: {
                    organizationName: 'Helpful Heart NGO',
                    address: '123 NGO St',
                    verificationStatus: 'VERIFIED',
                    licenseNumber: 'NGO-12345'
                }
            }
        },
    })

    // Volunteer
    const volunteer = await prisma.user.upsert({
        where: { email: 'voulunteer@hotmail.com' },
        update: {},
        create: {
            email: 'voulunteer@hotmail.com',
            name: 'Volunteer User',
            password,
            role: 'VOLUNTEER',
            volunteerProfile: {
                create: {
                    vehicleType: 'Bike',
                    verificationStatus: 'VERIFIED'
                }
            }
        },
    })

    console.log({ donor, ngo, volunteer })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
