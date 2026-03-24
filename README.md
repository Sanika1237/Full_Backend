
# Backend (Simplified)

## Features
- Multi-tenant middleware (API key based)
- Sliding window rate limiter (Redis)
- Email queue (BullMQ)
- Audit hash utility
- PostgreSQL connection

## Run
1. npm install
2. cp .env.example .env
3. npm run dev

## Note
This is a structured production-ready foundation. Extend:
- Full audit chain DB storage
- Cursor pagination
- Full role system
- Email templates
- Metrics & testing

## Local Setup (Docker Preferred)
1. Clone Repository
git clone <repo-url>
cd project
2. Start Services (Postgres + Redis)
docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=password postgres
docker run -d -p 6379:6379 redis
3. Setup Environment
cp .env.example .env
Update .env:
PORT=3000
DB_URL=postgres://postgres:password@localhost:5432/saas
REDIS_HOST=localhost
INTERNAL_API_KEY=your_internal_key
4. Install & Run
npm install
npm run dev

## Architectural Decisions
1. Multi-Tenant Architecture
Tenant is resolved via API key (x-api-key header).
Tenant ID is extracted and attached to request context.
Ensures logical isolation between tenants.
Future improvement: enforce tenant filtering directly in SQL queries.
2. Rate Limiting (Redis-Based)
Implemented using Redis sorted sets.
Each request is stored with timestamp.
Old entries are removed dynamically.

Why Redis?

Fast in-memory operations
Distributed & scalable
Required for sliding window accuracy
3. Queue-Based Email Engine
Implemented using BullMQ
All email operations are asynchronous
Worker processes jobs separately

Benefits:

Non-blocking API
Retry mechanism support
Scalable background processing
4. Audit Trail (Tamper-Evident)
Each log entry includes:
Previous hash
Current data hash
Uses SHA-256 chaining

Ensures:

Any modification breaks the chain
Full audit integrity

## Sliding Window Rate Limiter (Explanation)

Unlike fixed window:

Does NOT reset abruptly at time boundaries
Maintains a rolling time window
Algorithm:
1.Store request timestamps in Redis (Sorted Set)
2.Remove timestamps older than window (e.g., 60 seconds)
3.Count remaining requests
4.If count exceeds limit → block request
Advantage:
Prevents burst abuse at window edges
More accurate and fair rate limiting

## Audit Chain Mechanism (Explanation)

Each audit log entry is hashed as:

currentHash = SHA256(previousHash + currentData)
Process:
First entry starts with base hash
Every new entry links to previous hash
Chain forms a linked structure
Verification:
Recompute hashes sequentially
If mismatch occurs → tampering detected

## Known Limitations
Tenant isolation not fully enforced at query level
Only basic rate limiting (missing 3-tier system)
Audit logs not persisted in DB yet
No audit verification endpoint
No cursor-based pagination
No role-based access (Owner/Member)
Email system lacks retry + DLQ + templates
No metrics endpoint
No automated tests
No seed script