import { prisma } from '../Utils/Prisma';

export async function seedUsers() {
  console.log('Seeding users...');

  const bob = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: {
      email: 'bob@example.com',
      name: 'Bob',
    },
  });

  const alice = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      email: 'alice@example.com',
      name: 'Alice',
    },
  });

  console.log('Users seeded:', { bob, alice });
  return { bob, alice };
}

// Run this seed file directly
seedUsers()
  .then(() => {
    console.log('User seeding completed successfully');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error seeding users:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
