# **LGDN Frontend**

This is a lightweight **Next.js** frontend that lets users search geographic features (e.g., marinas, airports, parking lots) and visualize the results on a **Mapbox** map.
It communicates with the backend using **MCP (Model Context Protocol)**.

The app displays everything on a live satellite map.

---

# **1. What This Package Does**

* Provides a web UI with a **search box** and an interactive **Mapbox map**
* Sends user queries (like `"marinas"`) to the backend API or MCP server
* Receives **GeoJSON FeatureCollections**
* Plots polygons and adds popups with thumbnails and similarity scores

---

# **2. How Data Is Loaded**

### ▶ When the user submits a query:

`ChatBox` sends a request. It uses the internal route:

```
POST /api/mcp
```

This route forwards the request to the backend MCP server (e.g. `http://localhost:8000/mcp`) using MCP RPC format.

The MCP server then calls backend tools like:

* `search_by_osm_query`
* `search_by_point`
* `get_weather`

---

# **3. How MCP Access Works**

The MCP route:

```
app/api/mcp/route.ts
```

acts as a **proxy** because browsers cannot call MCP servers directly.

Steps:

1. `ChatBox` sends `{ tool, args }` to `/api/mcp`
2. This is translated into an MCP RPC request
3. Sent to the backend MCP server (`MCP_SERVER_URL`)
4. The backend runs the tool
5. The response is forwarded back to the frontend

This keeps everything compatible with standard AI tool protocols.

---

# **5. Getting Started**

### **1. Install Dependencies**

In your Next.js frontend:

```bash
npm install
```

---

# **6. Required Environment Variables**

Create a `.env.local` file in the root of the Next.js project:

```env
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_api_token_here
MCP_SERVER_URL=http://localhost:8000/mcp
```

### Required Values:

| Variable                     | Meaning                  |
| ---------------------------- | ------------------------ |
| **NEXT_PUBLIC_MAPBOX_TOKEN** | Your Mapbox access token |
| **MCP_SERVER_URL**           | The backend MCP endpoint |

You can get a Mapbox token at:
[https://account.mapbox.com](https://account.mapbox.com)

---

# **7. Running the Frontend**

```bash
npm run dev
```

Then open:

```
http://localhost:3000
```

---

# **8. Running the Backend (Required)**

The frontend must be paired with the backend:

```bash
uvicorn lgdn_api.main:app --host 0.0.0.0 --port 8000
```

This provides:

* `/search/*` REST endpoints
* `/mcp` MCP endpoint
