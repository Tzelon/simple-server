# Simple Server with Random GitHub Branch Generator

A simple Fastify server with a random GitHub branch name generator API.

## Installation

```bash
npm install
```

## Usage

Start the server:

```bash
npm start
```

## API Endpoints

### Get Random Branch Name

Generate a single random GitHub branch name:

```
GET /api/branch/random
```

**Query Parameters:**
- `includePrefix` (optional): Include prefix like 'feature', 'fix', etc. Default: `true`
- `includeNumber` (optional): Include random number suffix. Default: `true`
- `separator` (optional): Separator character. Default: `-`

**Example:**
```bash
curl http://localhost:8080/api/branch/random
# Response: { "branchName": "feature-awesome-dragon-742" }

curl "http://localhost:8080/api/branch/random?includePrefix=false&includeNumber=false"
# Response: { "branchName": "brave-panda" }
```

### Get Multiple Random Branch Names

Generate multiple random GitHub branch names:

```
GET /api/branch/random/multiple
```

**Query Parameters:**
- `count` (optional): Number of branch names to generate. Default: `5`
- `includePrefix` (optional): Include prefix like 'feature', 'fix', etc. Default: `true`
- `includeNumber` (optional): Include random number suffix. Default: `true`
- `separator` (optional): Separator character. Default: `-`

**Example:**
```bash
curl "http://localhost:8080/api/branch/random/multiple?count=3"
# Response: {
#   "branchNames": [
#     "fix-quick-eagle-123",
#     "feature-brave-shark-456",
#     "enhancement-clever-wolf-789"
#   ],
#   "count": 3
# }
```

## Branch Name Format

Generated branch names follow common GitHub conventions with the format:

```
[prefix]-[adjective]-[noun]-[number]
```

Examples:
- `feature-awesome-dragon-742`
- `fix-quick-panda-123`
- `refactor-clever-falcon-456`
- `enhancement-bright-wolf-891`

## Features

- Generates creative and memorable branch names
- Customizable format with query parameters
- Supports multiple branch name generation
- RESTful API endpoints
