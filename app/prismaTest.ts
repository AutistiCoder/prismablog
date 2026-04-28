import { prisma } from './prisma';

async function main() {
  // Read all users
  const users = await prisma.user.findMany();
  console.log("Users:", users);

  // Create a test user
  const newUser = await prisma.user.create({
    data: {
      name: "Alice",
      email: "alice@example.com",
    },
  });

  console.log("Created user:", newUser);

  // Read again to show the update
  const updatedUsers = await prisma.user.findMany();
  console.log("Updated users:", updatedUsers);
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });