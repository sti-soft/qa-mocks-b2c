import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use((req, _res, next) => {
  const ts = new Date().toISOString();
  console.log(`[${ts}] ${req.method} ${req.originalUrl}`);
  next();
});

const MOCK_USERS = {
  'test1@yape.com': {
    password: 'Test1Pass!',
    response: {
      access_token: 'mock_access_token_admin',
      id_token:
        'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6Im1vY2sta2lkLTAwMSJ9.eyJpc3MiOiJodHRwczovL2IyY3lhcGUzdGVuYW50cWEuYjJjbG9naW4uY29tL2IyY3lhcGUzdGVuYW50cWEub25taWNyb3NvZnQuY29tL0IyQ18xX1JPUEMvdjIuMC8iLCJzdWIiOiIxMTExMTExMS0xMTExLTExMTEtMTExMS0xMTExMTExMTExMTEiLCJhdWQiOiIwN2FjM2Q1OC1mMzJmLTRmMWQtOWQxZC01MjE3MDFhYmNlMDIiLCJpYXQiOjE3MzU2ODk2MDAsImV4cCI6MTkwMDAwMDAwMCwibmJmIjoxNzM1Njg5NjAwLCJ2ZXIiOiIxLjAiLCJhY3IiOiJiMmNfMWFfc2lnbmluX3lhcGVfY2FwdGNoYV9lbWFpbG1mYSIsImF1dGhfdGltZSI6MTczNTY4OTYwMCwidGlkIjoiMTExMTExMTEtMTExMS0xMTExLTExMTEtMTExMTExMTExMTExIiwibmFtZSI6IlRlc3QgVXNlciBBZG1pbiIsImV4dGVuc2lvbl9Sb2xlIjoiQURNSU4iLCJleHRlbnNpb25fSWRZYXBlQWNjb3VudCI6IjEwMDAwMDAxIiwiZXh0ZW5zaW9uX1B1YmxpY0lkIjoiUFVCLTAwMDAwMDAxIiwiZGV2aWNlRmluZ2VycHJpbnQiOiJmcC1tb2NrLWFkbWluLTAwMSIsInRmcCI6IkIyQ18xX1JPUEMifQ.bW9jay1zaWduYXR1cmUtUFVCLTAwMDAwMDAx',
      id_token_expires_in: 3600,
      token_type: 'Bearer',
      not_before: 1735689600,
      expires_in: 3600,
      expires_on: 1735693200,
      resource: '07ac3d58-f32f-4f1d-9d1d-521701abce02',
      refresh_token: 'mock_refresh_token_admin',
    },
  },
  'test2@yape.com': {
    password: 'Test2Pass!',
    response: {
      access_token: 'mock_access_token_operator',
      id_token:
        'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6Im1vY2sta2lkLTAwMSJ9.eyJpc3MiOiJodHRwczovL2IyY3lhcGUzdGVuYW50cWEuYjJjbG9naW4uY29tL2IyY3lhcGUzdGVuYW50cWEub25taWNyb3NvZnQuY29tL0IyQ18xX1JPUEMvdjIuMC8iLCJzdWIiOiIyMjIyMjIyMi0yMjIyLTIyMjItMjIyMi0yMjIyMjIyMjIyMjIiLCJhdWQiOiIwN2FjM2Q1OC1mMzJmLTRmMWQtOWQxZC01MjE3MDFhYmNlMDIiLCJpYXQiOjE3MzU2ODk2MDAsImV4cCI6MTkwMDAwMDAwMCwibmJmIjoxNzM1Njg5NjAwLCJ2ZXIiOiIxLjAiLCJhY3IiOiJiMmNfMWFfc2lnbmluX3lhcGVfY2FwdGNoYV9lbWFpbG1mYSIsImF1dGhfdGltZSI6MTczNTY4OTYwMCwidGlkIjoiMTExMTExMTEtMTExMS0xMTExLTExMTEtMTExMTExMTExMTExIiwibmFtZSI6IlRlc3QgVXNlciBPcGVyYXRvciIsImV4dGVuc2lvbl9Sb2xlIjoiT1BFUkFUT1IiLCJleHRlbnNpb25fSWRZYXBlQWNjb3VudCI6IjEwMDAwMDAyIiwiZXh0ZW5zaW9uX1B1YmxpY0lkIjoiUFVCLTAwMDAwMDAyIiwiZGV2aWNlRmluZ2VycHJpbnQiOiJmcC1tb2NrLW9wZXJhdG9yLTAwMiIsInRmcCI6IkIyQ18xX1JPUEMifQ.bW9jay1zaWduYXR1cmUtUFVCLTAwMDAwMDAy',
      id_token_expires_in: 3600,
      token_type: 'Bearer',
      not_before: 1735689600,
      expires_in: 3600,
      expires_on: 1735693200,
      resource: '07ac3d58-f32f-4f1d-9d1d-521701abce02',
      refresh_token: 'mock_refresh_token_operator',
    },
  },
  'test3@yape.com': {
    password: 'Test3Pass!',
    response: {
      access_token: 'mock_access_token_viewer',
      id_token:
        'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6Im1vY2sta2lkLTAwMSJ9.eyJpc3MiOiJodHRwczovL2IyY3lhcGUzdGVuYW50cWEuYjJjbG9naW4uY29tL2IyY3lhcGUzdGVuYW50cWEub25taWNyb3NvZnQuY29tL0IyQ18xX1JPUEMvdjIuMC8iLCJzdWIiOiIzMzMzMzMzMy0zMzMzLTMzMzMtMzMzMy0zMzMzMzMzMzMzMzMiLCJhdWQiOiIwN2FjM2Q1OC1mMzJmLTRmMWQtOWQxZC01MjE3MDFhYmNlMDIiLCJpYXQiOjE3MzU2ODk2MDAsImV4cCI6MTkwMDAwMDAwMCwibmJmIjoxNzM1Njg5NjAwLCJ2ZXIiOiIxLjAiLCJhY3IiOiJiMmNfMWFfc2lnbmluX3lhcGVfY2FwdGNoYV9lbWFpbG1mYSIsImF1dGhfdGltZSI6MTczNTY4OTYwMCwidGlkIjoiMTExMTExMTEtMTExMS0xMTExLTExMTEtMTExMTExMTExMTExIiwibmFtZSI6IlRlc3QgVXNlciBWaWV3ZXIiLCJleHRlbnNpb25fUm9sZSI6IlZJRVdFUiIsImV4dGVuc2lvbl9JZFlhcGVBY2NvdW50IjoiMTAwMDAwMDMiLCJleHRlbnNpb25fUHVibGljSWQiOiJQVUItMDAwMDAwMDMiLCJkZXZpY2VGaW5nZXJwcmludCI6ImZwLW1vY2stdmlld2VyLTAwMyIsInRmcCI6IkIyQ18xX1JPUEMifQ.bW9jay1zaWduYXR1cmUtUFVCLTAwMDAwMDAz',
      id_token_expires_in: 3600,
      token_type: 'Bearer',
      not_before: 1735689600,
      expires_in: 3600,
      expires_on: 1735693200,
      resource: '07ac3d58-f32f-4f1d-9d1d-521701abce02',
      refresh_token: 'mock_refresh_token_viewer',
    },
  },
};

const INVALID_GRANT_RESPONSE = {
  error: 'invalid_grant',
  error_description:
    'AADB2C90225: The username or password provided in the request are invalid.',
  error_codes: [50126],
  timestamp: '2026-01-01 00:00:00Z',
  trace_id: 'mock-trace-id',
  correlation_id: 'mock-correlation-id',
};

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/poc-auth-migration/B2C_1_ROPC/oauth2/v2.0/token', (req, res) => {
  const { username, password } = req.body ?? {};
  const user = MOCK_USERS[username];

  if (!user || user.password !== password) {
    return res.status(400).json(INVALID_GRANT_RESPONSE);
  }

  return res.status(200).json(user.response);
});

app.listen(PORT, () => {
  console.log(`QA Mocks B2C ROPC listening on port ${PORT}`);
});
