# Beam.ai API Reference

## Authentication

### Get Access Token

**Endpoint:** `POST https://api.beamstudio.ai/auth/access-token`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "apiKey": "<your-beam-api-key>"
}
```

**Response (201):**
```json
{
  "idToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

**Note:** The API key must be sent in the request body, not as a header. The response returns `idToken` (not `access_token`).

## Agent Graphs

### Get Agent Graph

**Endpoint:** `GET https://api.beamstudio.ai/agent-graphs/{agentId}`

**Headers:**
```
Authorization: Bearer <idToken>
current-workspace-id: <workspace-id>
Content-Type: application/json
```

**Important:** The workspace header must be `current-workspace-id` (lowercase with hyphens), not `x-workspace-id`.

**Response:**
```json
{
  "graph": {
    "nodes": [...],
    "edges": [...]
  }
}
```

## Error Responses

| Status Code | Meaning |
|-------------|---------|
| 400 | Bad Request - Missing apiKey in body or workspace header |
| 401 | Unauthorized - Invalid API key or token |
| 403 | Forbidden - No access to workspace |
| 404 | Not Found - Agent ID doesn't exist |
| 500 | Server Error - Beam API issue |
