import { initializeDatabase, prisma } from '../src/lib/prisma';

async function main() {
  const ok = await initializeDatabase();
  if (!ok) process.exit(1);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


