import { execSync } from 'node:child_process';

export function setupPrismaTests() {
  console.log('Running Prisma migrations for tests...');

  execSync('npx prisma migrate deploy', { stdio: 'inherit' });
}
