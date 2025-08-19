# Testing Protocol (Do not edit this section during automated runs)
- Backend base URL: http://localhost:8001
- All API routes are prefixed with /api
- Frontend base URL: http://localhost:3000

## What to test (Backend)
1) GET /api/health -> expect 200 JSON {"status":"ok"}
2) GET /api/service-status -> expect db_configured=true; db_connected may be true if DB name present
3) POST /api/contact -> body
   {
     "name":"Test User",
     "email":"test@example.com",
     "subject":"Hello",
     "message":"Testing message from automation"
   }
   - expect 200 JSON with id (uuid), created_at, and echoed fields

Notes:
- Email notifications are disabled intentionally.
- If Mongo insert fails due to IP whitelist or network, endpoint may return 500; capture full response.

## Prior changes summary
- Scaffolded FastAPI backend with /api endpoints and Mongo (motor) integration.
- React frontend with Tailwind and sections; contact form posts to /api/contact.
- SendGrid removed per user request.
- Configured backend/.env with provided MongoDB Atlas URL including default DB name.

## Communication protocol
- Report each curl step, response status code, and body.
- If a step fails, include error, suggest likely root cause (e.g., Mongo IP whitelist), and propose fix.