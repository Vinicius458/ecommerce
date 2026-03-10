#!/bin/sh

echo "Waiting for postgres..."

until pg_isready -h db -p 5432 -U postgres
do
  sleep 2
done

echo "Postgres is ready"

echo "Generating Prisma client..."

npx prisma generate

echo "Running migrations..."

npx prisma migrate deploy

echo "Starting application..."

npm run start:dev