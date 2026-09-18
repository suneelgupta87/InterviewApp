window.data.WEBAPI = {
  "What are filters in Web API?": {
    "answer": `
    
    <p>Filters run inside the MVC pipeline (after middleware).</p>
    <p>They work with ActionContext (controller, model binding, results).</p>
    <p>They provide hooks at different stages of request processing.</p>
    
    `
  },
  "What is the CORS?": {
    "answer": `
    
    <p>CORS stands for CrossOrigin Resource Sharing.</p>
    <p>It&#x27;s a browser security feature that controls how a web page can request resources (like APIs, images, data) from a different domain than the one it was loaded from.</p>
    <p>By default, browsers block such requests for security reasons (called the sameorigin policy).</p>
    <p>CORS provides a safe way for servers to say: &quot;Yes, I allow requests from this other domain.&quot;</p>
    <p>Scenario</p>
    <p>Your frontend app runs on http://localhost:3000.</p>
    <p>Your backend API runs on http://localhost:5000.</p>
    <p>Without CORS, the browser blocks the request.</p>
    <p>With CORS enabled, the backend explicitly allows requests from http://localhost:3000</p>
    <p>How It Works</p>
    <p>Server sends special CORS headers like:</p>
    <p>Access-Control-Allow-Origin: http://localhost:3000</p>
    <p>Access-Control-Allow-Methods: GET, POST</p>
    <p>Access-Control-Allow-Headers: Content-Type</p>
    <p>These headers tell the browser which domains and methods are allowed.</p>
    
    `
  },
  "What is the payload size in web API?": {
    "answer": `
    
    <p>Definition</p>
    <p>Payload = actual data carried inside the request/response.</p>
    <p>Excludes headers and metadata.</p>
    <p>Request Payload</p>
    <p>Data sent by the client (e.g., JSON body in a POST/PUT).</p>
    <p>Example:</p>
    <p>json</p>
    <pre><code>{ &quot;id&quot;: 1, &quot;name&quot;: &quot;Suneel&quot; }</code></pre>
    <p>→ Payload size = length of this JSON string.</p>
    <p>Response Payload</p>
    <p>Data returned by the server (e.g., JSON list of users).</p>
    <p>Larger payloads mean slower responses and more bandwidth usage.</p>
    <p>Limits</p>
    <p>No fixed universal limit -- depends on server configuration, framework, and client.</p>
    <p>In ASP.NET Core Web API, default request size limit is ~30 MB, but can be configured using MaxRequestBodySize.</p>
    <p>For performance, APIs should keep payloads small (ideally &lt;1 MB for typical REST responses).</p>
    <p>Example in ASP.NET Core</p>
    <p>csharp</p>
    <pre><code>app.Use(async (context, next) =&gt;</code></pre>
    <pre><code>{</code></pre>
    <pre><code>context.Features.Get&lt;IHttpMaxRequestBodySizeFeature&gt;().MaxRequestBodySize = 10485760; // 10 MB</code></pre>
    <pre><code>await next();</code></pre>
    <pre><code>});</code></pre>
    <p>→ This sets max payload size to 10 MB.</p>
    
    `
  },
  "Difference between put and post? Put and Patch?": {
    "answer": `
    
    <table class='table table-bordered'><tr><th>Aspect</th><th>PUT</th><th>PATCH</th></tr><tr><td>Purpose</td><td>Replace the entire resource.</td><td>Update part of the resource (partial update).</td></tr><tr><td>Idempotency</td><td>Idempotent.</td><td>Idempotent (usually, but depends on implementation).</td></tr><tr><td>Data Sent</td><td>Must include the full resource representation.</td><td>Only includes fields to be updated.</td></tr><tr><td>Example</td><td>PUT /users/123 with full JSON body.</td><td>PATCH /users/123 with { &quot;email&quot;: &quot;new@mail.com&quot; }.</td></tr></table>
    
    `
  },
  "What are https status code available?": {
    "answer": `
    
    <p>HTTP Status Codes indicate the result of an HTTP request. They help the client understand whether the request was successful, failed, or requires additional action.</p>
    <p>Status Code Categories:</p>
    <p>2xx - Success</p>
    <p>3xx - Redirection</p>
    <p>4xx - Client Errors</p>
    <p>5xx - Server Errors</p>
    <p>Common Status Codes:</p>
    <table class='table table-bordered'><tr><th>Status Code</th><th>Meaning</th><th>Common Usage</th></tr><tr><td>200 OK</td><td>Request successful.</td><td>GET, PUT</td></tr><tr><td>201 Created</td><td>New resource created successfully.</td><td>POST</td></tr><tr><td>204 No Content</td><td>Request successful with no response body.</td><td>DELETE, PUT</td></tr><tr><td>400 Bad Request</td><td>Invalid request or validation failed.</td><td>Invalid input</td></tr><tr><td>401 Unauthorized</td><td>User is not authenticated.</td><td>Missing or invalid JWT</td></tr><tr><td>403 Forbidden</td><td>User is authenticated but not authorized.</td><td>Permission denied</td></tr><tr><td>404 Not Found</td><td>Requested resource does not exist.</td><td>Record not found</td></tr><tr><td>409 Conflict</td><td>Resource conflict.</td><td>Duplicate data</td></tr><tr><td>500 Internal Server Error</td><td>Unexpected server error.</td><td>Unhandled exception</td></tr><tr><td>503 Service Unavailable</td><td>Service is temporarily unavailable.</td><td>Maintenance or server overload</td></tr></table>
    
    `
  },
  "API Versioning": {
    "answer": `
    
    <p>Maintaining the multiple version of the api so that existing client continue to work while new features or changes are introduced without breaking backword compatibility.</p>
    <p>Instead of modifying an existing API that clients already use, a new version of the API is created. This allows old and new clients to coexist during the migration period.</p>
    <p>Types of API Versioning</p>
    <p>URL Versioning - /api/v1/products</p>
    <p>Query String Versioning - /api/products?version=1.0</p>
    <p>Header Versioning - api-version: 1.0</p>
    <p>Media Type Versioning - Accept: application/json;version=1.0</p>
    <pre><code>[ApiController]</code></pre>
    <pre><code>[ApiVersion(&quot;1.0&quot;)]</code></pre>
    <pre><code>[Route(&quot;api/v{version:apiVersion}/products&quot;)]</code></pre>
    <pre><code>public class ProductsController : ControllerBase</code></pre>
    <pre><code>{</code></pre>
    <pre><code>[HttpGet]</code></pre>
    <pre><code>public IActionResult Get()</code></pre>
    <pre><code>{</code></pre>
    <pre><code>return Ok(&quot;Products API V1&quot;);</code></pre>
    <pre><code>}</code></pre>
    <pre><code>}</code></pre>
    <ul>
        <li>Identify consumers of the old version</li>
    </ul>
    <p>Find which Angular apps, mobile apps, external clients, or services are calling /api/v1.</p>
    <p>Check API gateway/access logs, telemetry, or application logs.</p>
    <ul>
        <li>Announce deprecation</li>
    </ul>
    <p>Mark v1 as deprecated before retiring it.</p>
    <p>Communicate the retirement date to consumers.</p>
    <p>Provide the replacement version, e.g. v2.</p>
    <ul>
        <li>Keep v1 and v2 running temporarily</li>
        <li>/api/v1/customers  → Old implementation</li>
        <li>/api/v2/customers  → New implementation</li>
        <li>This gives consumers time to migrate.</li>
        <li>Migrate consumers to v2</li>
    </ul>
    <p>Update client applications to call:</p>
    <ul>
        <li>/api/v2/customers</li>
    </ul>
    <p>Validate that the new version provides equivalent functionality.</p>
    <ul>
        <li>Monitor usage of v1</li>
    </ul>
    <p>Track the number of requests to /api/v1.</p>
    <p>Identify any consumers still using it.</p>
    <p>Ideally, reach zero active consumers before retirement.</p>
    <ul>
        <li>Retire v1</li>
    </ul>
    <p>Once all known consumers have migrated, remove/disable the v1 endpoint.</p>
    <p>Don&#x27;t silently redirect v1 → v2, especially for APIs, because request/response contracts may have changed.</p>
    <ul>
        <li>Return an appropriate response for old clients</li>
        <li>After retirement, you can return something like:</li>
        <li>HTTP 410 Gone</li>
        <li>with a response explaining that v1 has been retired and that v2 should be used.</li>
    </ul>
    <p>if we have many consumers, put API version management behind an API Gateway/API Management layer.</p>
    
    `
  },
  "How to protect web API? Web API security?": {
    "answer": `
    
    <ul>
        <li>Authentication and Autorization - JWT & OAUTH2.0</li>
        <li>Role Based Autohrization</li>
        <li>Https enables</li>
        <li>CORS</li>
        <li>Validate client request to protect xss and sql injection attack</li>
        <li>Ratelimiting</li>
        <li>Secure password, connectionstring and secret key</li>
        <li>Centrralize error handling and prevent to expose sensitive information  in error</li>
        <li>Monitoring and Logging</li>
    </ul>
    
    `
  },
  "What is the JWT token? What is the logic to validate JWT token?": {
    "answer": `
    
    <p>JWT (JSON Web Token) is a compact, digitally signed token used to securely transfer information between a client and server. In ASP.NET Core Web API, JWT is commonly used for authentication and authorization.</p>
    <p>Header.Payload.Signature</p>
    <p>Base64Url()</p>
    <p>Singnature:</p>
    <p>HMACSHA256(</p>
    <p>Base64Url(Header) + &quot;.&quot; + Base64Url(Payload),</p>
    <p>SecretKey</p>
    <p>)</p>
    <p>JWT Token Validation-</p>
    <ul>
        <li>Signature validation- The API validates the JWT signature using the configured secret key or public key.</li>
        <li>Expiration validation</li>
        <li>Issuer validation</li>
        <li>Audience validation</li>
        <li>Lifetime validation</li>
    </ul>
    
    `
  },
  "Have you use DAST ? (burp - dynamic application security testing)": {
    "answer": `
    
    <p><strong>DAST (Dynamic Application Security Testing)</strong> tests a running web application from the outside without access to source code.</p>
<ul>
    <li>Tools like <strong>Burp Suite</strong> or OWASP ZAP crawl and simulate hacker attacks (SQL injection, XSS, CSRF, insecure headers).</li>
    <li>Complies with security audits and identifies runtime vulnerabilities before deploying to production.</li>
</ul>
    
    `
  },
  "Difference between JWT & OAUTH2.0": {
    "answer": `
    
    <p>JWT is a token format, whereas OAuth 2.0 is an authorization framework/protocol.</p>
    <p>JWT defines how information is represented inside a token.</p>
    <p>OAuth 2.0 defines how an application gets permission/access to resources.</p>
    <p>OAuth 2.0 can use JWT as an access-token format, but OAuth 2.0 does not require JWT.</p>
    <p>So, the simplest way to remember is:</p>
    <p>JWT = Token formatOAuth 2.0 = Authorization mechanism</p>
    <p>What is OAuth 2.0?</p>
    <p>OAuth 2.0 is an authorization framework.</p>
    <p>It allows an application to access a user&#x27;s protected resources without sharing the user&#x27;s password with that application.</p>
    <p>It defines concepts such as:</p>
    <p>Resource Owner → usually the user</p>
    <p>Client → application requesting access</p>
    <p>Authorization Server → issues tokens</p>
    <p>Resource Server → API containing protected resources</p>
    <p>Angular APP (myapp.com) API Server (api/customerInfo/1001)</p>
    <p>If request does not contain a valid access token then API server retrun 401 error or unotherized access to client application.</p>
    <p>Angular application redirect to autherization server (auth.myapp.com ) user enter their credential and server authenticate  the user .</p>
    <p>{</p>
    <p>&quot;access_token&quot;: &quot;eyJhbGciOi...&quot;,</p>
    <p>&quot;refresh_token&quot;: &quot;xyz123...&quot;,</p>
    <p>&quot;expires_in&quot;: 1800</p>
    <p>}</p>
    <p>and  redirect to URL (the is also configured at authorization server and also this url is also send by the client while sending request access code) on client application  with access   code(https://myapp.com/callback?code=ABC123)</p>
    <p>  Temporary</p>
    <p>  Short-lived</p>
    <p>  One-time use</p>
    <p>Angular exchanges the code for tokens for that angular call the authorization server&#x27;s token endpoint.</p>
    <p>Angular use PKCE = Proof Key for Code Exchange</p>
    <p>How PKCE Works (Step-by-Step)</p>
    <p>Code Verifier</p>
    <p>A random string generated by the client.</p>
    <p>Example: dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk</p>
    <p>Code Challenge</p>
    <p>Derived from the verifier using SHA256 and Base64URL encoding.</p>
    <p>Sent along with the authorization request.</p>
    <p>Authorization Request</p>
    <p>Client sends the code challenge to the authorization server.</p>
    <p>Authorization Response</p>
    <p>Server returns an authorization code.</p>
    <p>Token Request</p>
    <p>Client sends the authorization code and the original code verifier.</p>
    <p>Token Response</p>
    <p>Server recomputes the challenge from the verifier.</p>
    <p>If it matches, the server issues the access token.</p>
    <p>PKCE protects the Authorization Code flow, especially for Angular/mobile applications where we cannot safely keep a client secret.</p>
    <ul>
        <li>Angular app generate a random value code_verifier and store it at their end.</li>
        <li>Then generate code chanllenge</li>
    </ul>
    <p>code_verifier</p>
    <p>↓</p>
    <p>SHA-256 / Base64URL</p>
    <p>↓</p>
    <p>code_challenge</p>
    <ul>
        <li>call auth server-</li>
    </ul>
    <p>GET /authorize?</p>
    <p>client_id=angular-client</p>
    <p>&amp;redirect_uri=https://myapp.com/callback</p>
    <p>&amp;response_type=code</p>
    <p>&amp;code_challenge=Xy7AbC91...</p>
    <p>&amp;code_challenge_method=S256</p>
    <p>The Authorization Server stores the challenge temporarily along with the authorization request.</p>
    <ul>
        <li>Then auth server open login screen user login there server authenticate the user and generate the access code - ABC123</li>
    </ul>
    <p>Logically -</p>
    <p>Authorization Code</p>
    <p>↓</p>
    <p>ABC123</p>
    <p>+</p>
    <p>code_challenge</p>
    <p>+</p>
    <p>client_id</p>
    <p>+</p>
    <p>redirect_uri</p>
    <ul>
        <li>Authorization Server Sends Code Back</li>
    </ul>
    <p>https://myapp.com/callback?code=ABC123</p>
    <ul>
        <li>NOW Angular sends the Verifier -</li>
        <li>Angular now calls the token endpoint:</li>
        <li>authorization_code = ABC123</li>
        <li>code_verifier = A8xK92mP7q...</li>
        <li>Authorization Server Checks the Verifier</li>
        <li>It already have code challenge now receive the verifier.</li>
        <li>Then use the same algorithm (code challenge method) to generate  code challenge-</li>
        <li>SHA256(code_verifier)</li>
        <li>↓</li>
        <li>Xy7AbC91..</li>
        <li>If code change challenge stored at auth server is matched with newly generated code challenge then server return</li>
        <li>Access Token</li>
        <li>+</li>
        <li>Refresh Token</li>
        <li>MVC-</li>
        <li>grant_type = authorization_code</li>
        <li>code = ABC123XYZ</li>
        <li>client_id = mvc-client-123</li>
        <li>client_secret = SECRET-XYZ</li>
        <li>redirect_uri = https://mvc.company.com/callback</li>
        <li>Auth server issue the access token by shinging this using secret key and the web api server also have the same secret key to verify the access token. And it also have  configuration like issuer , audience, expiration time …</li>
    </ul>
    
    `
  },
  "How to design it's own OAuth2.0 without using gmail.": {
    "answer": `
    
    <p>Detailed interview answer and explanation for <strong>How to design it&#x27;s own OAuth2.0 without using gmail.</strong>.</p>
    
    `
  },
  "How allow o access specific user to access web API.": {
    "answer": `
    
    <p>In .NET Core we normally user authentication &amp; Authorization.</p>
    <ul>
        <li>Authentication</li>
        <li>Authorization</li>
        <li>Allow only a specific role - can  access to an api endpoint</li>
        <li>Allow a specific user.</li>
    </ul>
    
    `
  },
  "Which workflow you have used in OAuth2.0": {
    "answer": `
    
    <p>I have used the OAuth 2.0 Authorization Code flow with PKCE. Angular is a public client, so we don&#x27;t store a client secret in the browser.</p>
    <p>The user authenticates with the Authorization Server, Angular receives an authorization code, and then exchanges it for an access token. The access token is then sent as a Bearer token to the .NET Web API.</p>
    
    `
  },
  "Difference JWT token and refresh token?": {
    "answer": `
    
    <ul>
        <li>JWT access token is used to access protected APIs/resources.</li>
        <li>Refresh token is used to get a new access token when the access token expires.</li>
        <li>Access token is usually short-lived -- e.g., 15-60 minutes.</li>
        <li>Refresh token is usually long-lived -- e.g., days or weeks.</li>
        <li>The main purpose is security + better user experience: we don't need to ask the user to log in again whenever the access token expires.</li>
    </ul>
    
    `
  },
  "How to Secure an ASP.NET Core Web API?": {
    "answer": `
    
    <p>
    To secure a Web API, I focus on multiple security layers. First, I implement authentication
    using JWT or OAuth and authorization using roles or policies. Second, I enforce HTTPS 
    and validate all incoming requests to prevent security vulnerabilities. Third, I protect
    the API using rate limiting, proper CORS configuration, and secure secret management 
    such as Azure Key Vault. Finally, I ensure proper exception handling and logging without 
    exposing sensitive information.
    </p>

    <p><strong>Best Practices to Secure a Web API:</strong></p>

    <ul>
        <li>Implement JWT or OAuth 2.0 authentication.</li>
        <li>Use Role-Based or Policy-Based Authorization.</li>
        <li>Use HTTPS for all communication.</li>
        <li>Enable CORS only for trusted origins.</li>
        <li>Validate all user input. -- Prevent SQL Injection, XSS attack</li>
        <li>Implement Rate Limiting to prevent abuse.</li>
        <li>Store secrets securely using Azure Key Vault.</li>
        <li>Never expose sensitive information in error messages.</li>
        <li>Use centralized exception handling and logging.</li>
        <li>Monitor APIs using Application Insights.</li>
    </ul>

    <p><strong>JWT Authentication Example:</strong></p>

    <pre><code class="language-csharp">
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer();
    </code></pre>

    <p><strong>Role-Based Authorization:</strong></p>

    <pre><code class="language-csharp">
[Authorize(Roles = "Admin")]
public IActionResult GetUsers()
{
    return Ok();
}
    </code></pre>

    <p><strong>Enable HTTPS:</strong></p>

    <pre><code class="language-csharp">
app.UseHttpsRedirection();
    </code></pre>

    <p><strong>Rate Limiting:</strong></p>

    <pre><code class="language-csharp">
builder.Services.AddRateLimiter(options =>
{
    options.AddFixedWindowLimiter("ApiPolicy", opt =>
    {
        opt.PermitLimit = 100;
        opt.Window = TimeSpan.FromMinutes(1);
    });
});
    </code></pre>
    
    `
  },
  "What is Idempotency in REST API?": {
    "answer": `
    
    <p>
        <strong>Idempotency</strong> means that making the same API request
        multiple times produces the <strong>same result</strong> as making it
        once. Repeating the request does not create additional side effects.
    </p>

    <p>
        Idempotency is important in REST APIs to prevent duplicate operations,
        especially when requests are retried due to network failures or timeouts.
    </p>

    <p><strong>HTTP Methods and Idempotency:</strong></p>

    <ul>
        <li><strong>GET</strong> - Idempotent (retrieves data only).</li>
        <li><strong>PUT</strong> - Idempotent (updates the resource to the same state).</li>
        <li><strong>DELETE</strong> - Idempotent (deleting an already deleted resource has no additional effect).</li>
        <li><strong>POST</strong> - Not Idempotent (may create multiple resources if called repeatedly).</li>
        <li><strong>PATCH</strong> - Generally not idempotent unless specifically designed that way.</li>
    </ul>

    <p><strong>Implementation Example:</strong></p>

    <pre><code class="language-csharp">
// PUT API
PUT /api/employees/101

{
   "name":"John",
   "salary":50000
}
    </code></pre>

    <p>
        Calling the above PUT request multiple times keeps the employee
        information the same. The result does not change after the first update.
    </p>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an e-commerce application, if a payment request times out,
        the client may retry the request. Using an <strong>Idempotency Key</strong>
        ensures that the payment is processed only once, preventing duplicate
        transactions.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Payment APIs.</li>
        <li>Order creation.</li>
        <li>Money transfers.</li>
        <li>Inventory updates.</li>
        <li>Retry mechanisms in distributed systems.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        An idempotent API returns the same result even if the same request is executed multiple times, preventing duplicate operations.
    </div>
    
    `
  },
  "Can an API method return multiple responses?": {
    "answer": `
    
    <p>
        In ASP.NET Core Web API, a single HTTP request can receive
        <strong>only one HTTP response</strong>. Once a response is sent to the
        client, the request is completed and no additional response can be returned.
    </p>

    <p>
        If multiple operations need to be performed, they should be executed
        within the API, and their combined result should be returned in a single
        response object.
    </p>

    <p><strong>Key Points:</strong></p>

    <ul>
        <li>One HTTP Request → One HTTP Response.</li>
        <li>An API method cannot return multiple responses.</li>
        <li>Combine multiple results into a single response model.</li>
        <li>Use SignalR, WebSockets, or Server-Sent Events (SSE) if multiple updates are required.</li>
    </ul>

    <p><strong>Implementation Example:</strong></p>

    <pre><code class="language-csharp">
[HttpGet]
public IActionResult GetOrderDetails(int id)
{
    var order = orderService.GetOrder(id);
    var payment = paymentService.GetPayment(id);

    return Ok(new
    {
        Order = order,
        Payment = payment
    });
}
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an e-commerce application, when a client requests order details,
        the API may fetch information from multiple services such as Order,
        Payment, and Customer services. Instead of sending three separate
        responses, it combines all the data into a single JSON response.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Dashboard APIs.</li>
        <li>Order Details API.</li>
        <li>Profile APIs.</li>
        <li>Aggregate APIs in Microservices.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        In ASP.NET Core, one HTTP request always returns one HTTP response. If multiple pieces of data are required, they should be combined into a single response object.
    </div>
    
    `
  },
  "REST and RESTful API": {
    "answer": `
    
    <p>
        <strong>REST (Representational State Transfer)</strong> is an architectural
        style for designing distributed applications. It defines a set of principles
        for building scalable, stateless, and resource-based web services.
    </p>

    <p>
        A <strong>RESTful API</strong> is an API that follows the REST architectural
        principles, such as using standard HTTP methods, stateless communication,
        resource-based URLs, and appropriate HTTP status codes.
    </p>

    <p><strong>REST Principles:</strong></p>

    <p><strong>1. Stateless</strong></p>

    <ul>
        <li>Each request must contain all the information required to process it.</li>
        <li>The server does not store client session state between requests.</li>
        <li>Each request is independent of previous requests.</li>
    </ul>

    <p><strong>2. Client-Server Separation</strong></p>

    <ul>
        <li>The client is responsible for the user interface.</li>
        <li>The server manages business logic and data.</li>
        <li>This separation allows both to evolve independently.</li>
    </ul>

    <p><strong>3. Uniform Interface</strong></p>

    <ul>
        <li>Resources are accessed using consistent URIs.</li>
        <li>Standard HTTP methods such as GET, POST, PUT, PATCH, and DELETE are used.</li>
        <li>This makes APIs predictable and easy to consume.</li>
    </ul>

    <p><strong>4. Resource-Based</strong></p>

    <ul>
        <li>Everything is treated as a resource.</li>
        <li>Each resource is identified by a unique URI.</li>
    </ul>

    <pre><code class="language-text">
/api/users
/api/products
/api/orders
    </code></pre>

    <p><strong>5. Representation</strong></p>

    <ul>
        <li>Clients interact with resource representations rather than the resource itself.</li>
        <li>JSON is the most commonly used format, although XML is also supported.</li>
    </ul>

    <p><strong>6. Cacheability</strong></p>

    <ul>
        <li>Responses should indicate whether they can be cached.</li>
        <li>Caching improves performance and reduces server load.</li>
    </ul>

    <p><strong>7. Layered System</strong></p>

    <ul>
        <li>Multiple layers such as API Gateways, proxies, and load balancers can exist between the client and server.</li>
        <li>The client does not need to know how many layers are involved.</li>
    </ul>

    <p><strong>8. Code-on-Demand (Optional)</strong></p>

    <ul>
        <li>The server may send executable code to extend client functionality.</li>
        <li>For example, JavaScript can be sent to browsers.</li>
        <li>This constraint is optional and is rarely used in modern REST APIs.</li>
    </ul>

    <p><strong>Implementation Example:</strong></p>

    <pre><code class="language-csharp">
// GET - Retrieve Employee
GET /api/employees/101

// POST - Create Employee
POST /api/employees

// PUT - Update Employee
PUT /api/employees/101

// DELETE - Delete Employee
DELETE /api/employees/101
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an Employee Management System, the Employee resource is exposed
        through RESTful endpoints. Clients use HTTP methods like GET, POST,
        PUT, and DELETE to perform CRUD operations on employees.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Web APIs.</li>
        <li>Mobile Applications.</li>
        <li>Microservices Communication.</li>
        <li>Third-party API Integration.</li>
        <li>Cloud-based Applications.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        REST is an architectural style, while a RESTful API is an API that follows REST principles such as stateless communication, resource-based URLs, and standard HTTP methods.
    </div>
    
    `
  },
  "HTTP Status Codes in Web API": {
    "answer": `
    
    <p>
        <strong>HTTP Status Codes</strong> indicate the result of an HTTP request.
        They help the client understand whether the request was successful,
        failed, or requires additional action.
    </p>

    <p><strong>Status Code Categories:</strong></p>

    <ul>
        <li><strong>2xx</strong> - Success</li>
        <li><strong>3xx</strong> - Redirection</li>
        <li><strong>4xx</strong> - Client Errors</li>
        <li><strong>5xx</strong> - Server Errors</li>
    </ul>

    <p><strong>Common Status Codes:</strong></p>

    <table border="1" cellpadding="5" cellspacing="0">
        <tr>
            <th>Status Code</th>
            <th>Meaning</th>
            <th>Common Usage</th>
        </tr>

        <tr>
            <td>200 OK</td>
            <td>Request successful.</td>
            <td>GET, PUT</td>
        </tr>

        <tr>
            <td>201 Created</td>
            <td>New resource created successfully.</td>
            <td>POST</td>
        </tr>

        <tr>
            <td>204 No Content</td>
            <td>Request successful with no response body.</td>
            <td>DELETE, PUT</td>
        </tr>

        <tr>
            <td>400 Bad Request</td>
            <td>Invalid request or validation failed.</td>
            <td>Invalid input</td>
        </tr>

        <tr>
            <td>401 Unauthorized</td>
            <td>User is not authenticated.</td>
            <td>Missing or invalid JWT</td>
        </tr>

        <tr>
            <td>403 Forbidden</td>
            <td>User is authenticated but not authorized.</td>
            <td>Permission denied</td>
        </tr>

        <tr>
            <td>404 Not Found</td>
            <td>Requested resource does not exist.</td>
            <td>Record not found</td>
        </tr>

        <tr>
            <td>409 Conflict</td>
            <td>Resource conflict.</td>
            <td>Duplicate data</td>
        </tr>

        <tr>
            <td>500 Internal Server Error</td>
            <td>Unexpected server error.</td>
            <td>Unhandled exception</td>
        </tr>

        <tr>
            <td>503 Service Unavailable</td>
            <td>Service is temporarily unavailable.</td>
            <td>Maintenance or server overload</td>
        </tr>

    </table>
    
    `
  },
  "Difference between PUT and PATCH": {
    "answer": `
    
    <p>
        Both <strong>PUT</strong> and <strong>PATCH</strong> are HTTP methods
        used to update resources in a REST API. The main difference is that
        <strong>PUT updates the entire resource</strong>, whereas
        <strong>PATCH updates only the specified fields</strong>.
    </p>

    <p><strong>Key Differences:</strong></p>

    <table border="1" cellpadding="5" cellspacing="0">
        <tr>
            <th>PUT</th>
            <th>PATCH</th>
        </tr>

        <tr>
            <td>Updates the entire resource.</td>
            <td>Updates only specific fields.</td>
        </tr>

        <tr>
            <td>Client sends the complete object.</td>
            <td>Client sends only the fields to update.</td>
        </tr>

        <tr>
            <td>Idempotent.</td>
            <td>Usually not idempotent (depends on implementation).</td>
        </tr>

        <tr>
            <td>Suitable for full updates.</td>
            <td>Suitable for partial updates.</td>
        </tr>
    </table>

    <p><strong>Implementation Example:</strong></p>

    <p><strong>PUT Request</strong></p>

    <pre><code class="language-json">
PUT /api/employees/101

{
    "id":101,
    "name":"John",
    "department":"IT",
    "salary":50000
}
    </code></pre>

    <p>
        The complete employee object is sent. Any omitted field may be overwritten.
    </p>

    <p><strong>PATCH Request</strong></p>

    <pre><code class="language-json">
PATCH /api/employees/101

{
    "salary":60000
}
    </code></pre>

    <p>
        Only the <strong>salary</strong> field is updated. All other fields remain unchanged.
    </p>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an Employee Management System, if HR edits the entire employee profile,
        use <strong>PUT</strong>. If HR only updates the employee's salary or phone
        number, use <strong>PATCH</strong>.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li><strong>PUT</strong> - Complete profile update.</li>
        <li><strong>PATCH</strong> - Update email, phone number, salary, or status.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        PUT replaces the entire resource, whereas PATCH updates only the specified fields, making it more efficient for partial updates.
    </div>
    
    `
  },
  "Cross-Origin Requests (CORS) in ASP.NET Core API": {
    "answer": `
    
    <p>
        <strong>Cross-Origin Resource Sharing (CORS)</strong> is a browser
        security mechanism that allows a web application hosted on one
        domain to access resources hosted on another domain.
    </p>

    <p>
        By default, browsers enforce the <strong>Same-Origin Policy</strong>,
        which blocks requests between different domains, ports, or protocols.
        In ASP.NET Core, CORS is enabled by defining a policy using
        <code>AddCors()</code> and applying it using
        <code>UseCors()</code>.
    </p>

    <p><strong>Implementation Example:</strong></p>

    <pre><code class="language-csharp">
// Program.cs

builder.Services.AddCors(options =>
{
    options.AddPolicy("MyCorsPolicy", policy =>
    {
        policy.WithOrigins("https://myangularapp.com")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("MyCorsPolicy");
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        Suppose your Angular application is hosted at
        <strong>https://myangularapp.com</strong> and your ASP.NET Core
        Web API is hosted at
        <strong>https://api.company.com</strong>.
        Without CORS, the browser blocks API requests because both
        applications are hosted on different domains.
        After configuring CORS, the browser allows the Angular application
        to call the Web API securely.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Angular, React or Vue applications consuming ASP.NET Core APIs.</li>
        <li>Microservices hosted on different domains.</li>
        <li>Mobile applications calling REST APIs.</li>
        <li>Third-party client integrations.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        CORS enables browsers to securely access APIs hosted on different domains by allowing trusted origins, HTTP methods, and headers.
    </div>
    
    `
  },
  "Explain JWT Authentication implementation in ASP.NET Core Web API": {
    "answer": `
    
    <p>
        <strong>JWT (JSON Web Token)</strong> is a stateless authentication
        mechanism used to securely authenticate and authorize users in
        ASP.NET Core Web APIs. After successful login, the server generates
        a signed JWT token and returns it to the client. The client sends
        this token in the Authorization header with every subsequent request.
    </p>

    <p><strong>Implementation Steps:</strong></p>

    <ol>
        <li>User logs in with username and password.</li>
        <li>Server validates the user credentials.</li>
        <li>Server generates a JWT token containing user claims.</li>
        <li>Token is returned to the client.</li>
        <li>Client sends the token in the Authorization header.</li>
        <li>ASP.NET Core validates the token before executing the API.</li>
    </ol>
<p><strong>JWT Structure</strong></p>
 <pre><code class="language-csharp"> 
 Header.Payload.Signature 
xxxxx.yyyyy.zzzzz
  </pre></code>
Header → Algorithm (HS256), Token Type (JWT)<br>
Payload → Claims (UserId, Name, Role, Issuer, Audience, Expiry)<br>
Signature → Verifies that the token has not been tampered with<br>

<p><strong>JWT Tocken Generation:</strong></p>
 <pre><code class="language-csharp">
 private string GenerateToken() 
{
    var jwtsettings = _configuration.GetSection("JwtSettings").Get<JwtSettings>();
    var claim = new[]
    {
        new Claim(ClaimTypes.Name,"admin"),
        new Claim(ClaimTypes.Role,"admin")
    };
    var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtsettings.Key));
    var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
    var expires = DateTime.Now.AddMinutes(Convert.ToDouble(jwtsettings.DurationInMinutes));

    var token = new JwtSecurityToken(
        issuer: jwtsettings.Issuer,
        audience: jwtsettings.Audience,
        expires: expires,
        claims: claim,
        signingCredentials: creds);

    return new JwtSecurityTokenHandler().WriteToken(token);
}
   </pre></code>  
    <p><strong>Configure JWT Authentication:</strong></p>

    <pre><code class="language-csharp">
// Program.cs

builder.Services.AddAuthentication("Bearer")
    .AddJwtBearer("Bearer", options =>
    {
        var jwtSettings = builder.Configuration.GetSection("JwtSettings").Get<JwtSettings>();
        options.TokenValidationParameters = new Microsoft.IdentityModel.Tokens.TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwtSettings.Issuer,
            ValidAudience = jwtSettings.Audience,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings.Key))

        };
        
    });

builder.Services.AddAuthorization();
    </code></pre>

    <p><strong>Enable Authentication Middleware:</strong></p>

    <pre><code class="language-csharp">
app.UseAuthentication();
app.UseAuthorization();
    </code></pre>

    <p><strong>Protect API Endpoint:</strong></p>

    <pre><code class="language-csharp">
[Authorize]
[HttpGet]
public IActionResult GetEmployees()
{
    return Ok();
}
    </code></pre>
    
    `
  },
  "Explain OAuth 2.0 in ASP.NET Core Web API": {
    "answer": `
    
    <p>
        <strong>OAuth 2.0</strong> is an industry-standard authorization
        framework that allows users to grant third-party applications limited
        access to protected resources without sharing their passwords.
    </p>

    <p>
        OAuth 2.0 separates <strong>authentication</strong> from
        <strong>authorization</strong>. It issues an <strong>Access Token</strong>,
        which the client sends with every API request to access protected
        resources.
    </p>

    <p><strong>OAuth 2.0 Flow:</strong></p>

    <ol>
        <li>User logs in to the Authorization Server.</li>
        <li>User grants permission to the client application.</li>
        <li>Authorization Server issues an Access Token.</li>
        <li>Client sends the Access Token to the Web API.</li>
        <li>Web API validates the token before returning data.</li>
    </ol>

    <p><strong>Implementation Example:</strong></p>

    <pre><code class="language-csharp">
// Program.cs

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = "https://login.microsoftonline.com/{tenant-id}/v2.0";

        options.Audience = "api://employee-api";
    });

builder.Services.AddAuthorization();
    </code></pre>

    <pre><code class="language-csharp">
app.UseAuthentication();
app.UseAuthorization();
    </code></pre>

    <pre><code class="language-csharp">
[Authorize]
[HttpGet]
public IActionResult GetEmployees()
{
    return Ok();
}
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        Suppose an Angular application uses Microsoft Entra ID (Azure AD)
        for user login. After successful authentication, Entra ID issues an
        Access Token. The Angular application sends this token with every API
        request, and the ASP.NET Core Web API validates the token before
        returning employee data.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Microsoft Entra ID (Azure AD).</li>
        <li>Google Login.</li>
        <li>Facebook Login.</li>
        <li>GitHub Login.</li>
        <li>Microservices Authentication.</li>
        <li>Single Sign-On (SSO).</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        OAuth 2.0 is an authorization framework that allows secure access to protected APIs using Access Tokens without exposing user credentials.
    </div>
    
    `
  },
  "How do you handle millions of requests on an ASP.NET Core Web API?": {
    "answer": `
    
    <p>
        Handling millions of requests requires a combination of
        <strong>scalable architecture</strong>, <strong>performance optimization</strong>,
        <strong>caching</strong>, <strong>load balancing</strong>, and
        <strong>cloud infrastructure</strong>. The goal is to reduce response time,
        distribute traffic, and eliminate bottlenecks.
    </p>

    <p><strong>Scalability Techniques:</strong></p>

    <ul>
        <li>Use Load Balancers to distribute incoming requests.</li>
        <li>Deploy multiple API instances (Horizontal Scaling).</li>
        <li>Use Redis Cache to reduce database calls.</li>
        <li>Optimize SQL queries and add proper indexes.</li>
        <li>Use async/await for all I/O operations.</li>
        <li>Implement Response Compression.</li>
        <li>Use Pagination for large datasets.</li>
        <li>Offload long-running tasks to Azure Service Bus or Background Services.</li>
        <li>Use CDN for static content.</li>
        <li>Monitor performance using Application Insights.</li>
    </ul>

    <p><strong>Architecture Example:</strong></p>

    <pre><code class="language-text">
Users
   │
   ▼
Azure Load Balancer
   │
 ┌───────────────┬───────────────┐
 ▼               ▼               ▼
API Instance 1 API Instance 2 API Instance 3
      │               │               │
      └───────┬───────┴───────┬───────┘
              ▼
          Redis Cache
              │
              ▼
         SQL Server
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an e-commerce application during a festival sale, millions of users
        access the Product API simultaneously. Product data is served from
        Redis Cache, traffic is distributed across multiple API instances using
        Azure Load Balancer, and background tasks such as sending emails and
        updating inventory are processed asynchronously using Azure Service Bus.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>E-commerce websites.</li>
        <li>Banking applications.</li>
        <li>Ticket booking systems.</li>
        <li>Social media platforms.</li>
        <li>Microservices running on Azure or Kubernetes.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        To handle millions of requests, use horizontal scaling, load balancing, caching, asynchronous processing, database optimization, and cloud services such as Azure App Service, Redis Cache, Service Bus, and Application Insights.
    </div>
    
    `
  },
  "How will you handle duplicate API requests in Microservices?": {
    "answer": `
    
    <p>
        Duplicate API requests can occur due to network retries, client refresh,
        payment gateway callbacks, or retry policies. To prevent processing the
        same request multiple times, APIs should be designed to be
        <strong>idempotent</strong>.
    </p>

    <p><strong>Common Techniques:</strong></p>

    <ul>
        <li>Use an Idempotency Key.</li>
        <li>Store processed request IDs in the database or Redis.</li>
        <li>Use Unique Constraints on business keys.</li>
        <li>Implement optimistic concurrency where appropriate.</li>
        <li>Use distributed locks only when necessary.</li>
    </ul>

    <p><strong>Example API Request</strong></p>

    <pre><code class="language-http">
POST /api/orders

Headers:
Idempotency-Key: 12345-ABCDE

Body:
{
   "CustomerId":100,
   "ProductId":10,
   "Quantity":2
}
    </code></pre>

    <p><strong>ASP.NET Core Example</strong></p>

    <pre><code class="language-csharp">
var existingRequest = await _db.IdempotencyKeys
    .FirstOrDefaultAsync(x => x.Key == request.IdempotencyKey);

if(existingRequest != null)
{
    return Ok(existingRequest.Response);
}

var order = CreateOrder(request);

_db.IdempotencyKeys.Add(new IdempotencyKey
{
    Key = request.IdempotencyKey,
    Response = order.OrderId
});

await _db.SaveChangesAsync();

return Ok(order);
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        During online payment, if the customer clicks the "Pay Now" button
        multiple times or the payment gateway retries the request,
        the Idempotency Key ensures that only one order and one payment
        are processed.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        I handle duplicate API requests by implementing idempotency using an
        Idempotency Key, storing processed requests, enforcing database unique
        constraints, and ensuring repeated requests return the same result
        without creating duplicate data.
    </div>
    
    `
  },
  "What is API Versioning?": {
    "answer": `
    
    <p>
        <strong>API Versioning</strong> is the practice of maintaining multiple
        versions of an API so that existing clients continue to work while new
        features or changes are introduced without breaking backward compatibility.
    </p>

    <p>
        Instead of modifying an existing API that clients already use, a new
        version of the API is created. This allows old and new clients to
        coexist during the migration period.
    </p>

    <p><strong>API Versioning Flow</strong></p>

    <pre><code class="language-text">
                Client
                   │
        ┌──────────┴──────────┐
        ▼                     ▼
     API v1               API v2
        │                     │
        ▼                     ▼
   Old Features        New Features
        │                     │
        └──────────┬──────────┘
                   ▼
                Database
    </code></pre>

    <p><strong>Types of API Versioning</strong></p>

    <ul>
        <li><strong>URL Versioning</strong> - /api/v1/products</li>
        <li><strong>Query String Versioning</strong> - /api/products?version=1.0</li>
        <li><strong>Header Versioning</strong> - api-version: 1.0</li>
        <li><strong>Media Type Versioning</strong> - Accept: application/json;version=1.0</li>
    </ul>

    <p><strong>ASP.NET Core Example (URL Versioning)</strong></p>

    <pre><code class="language-csharp">
[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/products")]
public class ProductsController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok("Products API V1");
    }
}
    </code></pre>

    <p><strong>Advantages</strong></p>

    <ul>
        <li>Maintains backward compatibility.</li>
        <li>Allows gradual migration to newer APIs.</li>
        <li>Prevents breaking existing client applications.</li>
        <li>Supports multiple API versions simultaneously.</li>
        <li>Enables independent evolution of APIs.</li>
    </ul>

    <p><strong>Best Practices</strong></p>

    <ul>
        <li>Prefer URL versioning for public APIs because it is simple and explicit.</li>
        <li>Avoid changing or removing existing endpoints.</li>
        <li>Deprecate old API versions gradually.</li>
        <li>Document each API version clearly.</li>
        <li>Maintain backward compatibility whenever possible.</li>
    </ul>

    <p><strong>Real-Time Example</strong></p>

    <p>
        A mobile application uses <strong>API v1</strong>. Later, new business
        requirements require additional fields and functionality. Instead of
        modifying v1, a new <strong>API v2</strong> is released. Existing mobile
        users continue using v1, while new applications consume v2 until v1 is
        eventually retired.
    </p>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        API Versioning allows multiple versions of an API to coexist, ensuring
        backward compatibility while enabling new features without breaking
        existing client applications.
    </div>
    
    `
  },
  "What is Retry Policy and how do you implement it centrally in ASP.NET Core?": {
    "answer": `
    
    <p>
        A <strong>Retry Policy</strong> is a resiliency mechanism that automatically
        retries a failed operation before returning an error. It is commonly used
        for temporary failures such as network issues, timeouts, or HTTP 5xx errors.
    </p>

    <p>
        In ASP.NET Core, Retry Policies are typically implemented centrally using
        <strong>IHttpClientFactory</strong> with <strong>Polly</strong>. This avoids
        writing retry logic in every service and provides a single place to manage
        retries.
    </p>

    <p><strong>Benefits:</strong></p>

    <ul>
        <li>Handles transient failures automatically.</li>
        <li>Reduces duplicate retry code.</li>
        <li>Centralized configuration.</li>
        <li>Improves application reliability.</li>
        <li>Easy integration with HttpClientFactory.</li>
    </ul>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        Suppose an Order Service calls a Payment API. If the Payment API is
        temporarily unavailable (HTTP 500 or Timeout), the Retry Policy
        automatically retries the request before returning an error to the user.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Retry Policy automatically retries failed requests caused by transient failures and is centrally implemented in ASP.NET Core using HttpClientFactory and Polly.
    </div>
<p>
        A <strong>Retry Policy</strong> automatically retries failed requests caused
        by transient failures such as network issues, timeouts, or HTTP 5xx errors.
    </p>

    <p><strong>Centralized Registration:</strong></p>

    <pre><code class="language-csharp">
builder.Services
    .AddHttpClient&lt;IPaymentService, PaymentService&gt;()
    .AddPolicyHandler(GetRetryPolicy());
    </code></pre>

    <p><strong>Retry Policy:</strong></p>

    <pre><code class="language-csharp">
private static IAsyncPolicy&lt;HttpResponseMessage&gt; GetRetryPolicy()
{
    return HttpPolicyExtensions
        .HandleTransientHttpError()
        .WaitAndRetryAsync(
            3,
            retryAttempt => TimeSpan.FromSeconds(Math.Pow(2, retryAttempt))
        );
}
    </code></pre>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Retry Policy automatically retries transient failures and is commonly
        configured centrally using HttpClientFactory and Polly.
    </div>
    
    `
  },
  "Program.cs": {
    "answer": `
    
    <pre><code class="language-csharp">
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using ECommerce.API.Data;
using ECommerce.API.Middlewares;
using ECommerce.API.Repositories;
using ECommerce.API.Services;

var builder = WebApplication.CreateBuilder(args);


//==================================================
// Logging
//==================================================

builder.Logging.ClearProviders();
builder.Logging.AddConsole();


//==================================================
// Configuration
//==================================================

var configuration = builder.Configuration;


//==================================================
// Database
//==================================================

builder.Services.AddDbContext<AppDbContext>(options =>
{
    options.UseSqlServer(
        configuration.GetConnectionString("DefaultConnection"));
});


//==================================================
// Dependency Injection
//==================================================

builder.Services.AddScoped<IProductRepository, ProductRepository>();
builder.Services.AddScoped<IProductService, ProductService>();

builder.Services.AddScoped<ICategoryRepository, CategoryRepository>();
builder.Services.AddScoped<ICategoryService, CategoryService>();

builder.Services.AddScoped<IOrderRepository, OrderRepository>();
builder.Services.AddScoped<IOrderService, OrderService>();

builder.Services.AddScoped<ICustomerRepository, CustomerRepository>();
builder.Services.AddScoped<ICustomerService, CustomerService>();

builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();


//==================================================
// Memory Cache
//==================================================

builder.Services.AddMemoryCache();


//==================================================
// Distributed Cache (Redis)
//==================================================

// builder.Services.AddStackExchangeRedisCache(options =>
// {
//      options.Configuration = "localhost:6379";
// });


//==================================================
// Controllers
//==================================================

builder.Services.AddControllers();


//==================================================
// Swagger
//==================================================

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen();


//==================================================
// JWT Authentication
//==================================================

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
.AddJwtBearer(options =>
{
    options.TokenValidationParameters =
        new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,

            ValidIssuer = configuration["Jwt:Issuer"],

            ValidAudience = configuration["Jwt:Audience"],

            IssuerSigningKey =
                new SymmetricSecurityKey(
                    Encoding.UTF8.GetBytes(configuration["Jwt:Key"]))
        };
});


//==================================================
// Authorization
//==================================================

builder.Services.AddAuthorization();


//==================================================
// CORS
//==================================================

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular",
        policy =>
        {
            policy.WithOrigins("http://localhost:4200")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});


//==================================================
// Rate Limiting (.NET 8)
//==================================================

//builder.Services.AddRateLimiter(...);


//==================================================
// Response Compression
//==================================================

builder.Services.AddResponseCompression();


//==================================================
// Health Checks
//==================================================

builder.Services.AddHealthChecks();


//==================================================
// HttpClient
//==================================================

builder.Services.AddHttpClient();


//==================================================
// Build App
//==================================================

var app = builder.Build();


//==================================================
// Middleware Pipeline
//==================================================


//--------------------------------------------------
// Global Exception Handler
//--------------------------------------------------

app.UseExceptionHandler("/error");


//--------------------------------------------------
// Swagger
//--------------------------------------------------

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();

    app.UseSwaggerUI();
}


//--------------------------------------------------
// HTTPS
//--------------------------------------------------

app.UseHttpsRedirection();


//--------------------------------------------------
// Static Files
//--------------------------------------------------

app.UseStaticFiles();


//--------------------------------------------------
// Response Compression
//--------------------------------------------------

app.UseResponseCompression();


//--------------------------------------------------
// CORS
//--------------------------------------------------

app.UseCors("AllowAngular");


//--------------------------------------------------
// Rate Limiting
//--------------------------------------------------

// app.UseRateLimiter();


//--------------------------------------------------
// Routing
//--------------------------------------------------

app.UseRouting();


//--------------------------------------------------
// Authentication
//--------------------------------------------------

app.UseAuthentication();


//--------------------------------------------------
// Authorization
//--------------------------------------------------

app.UseAuthorization();


//--------------------------------------------------
// Custom Request Logging Middleware
//--------------------------------------------------

app.UseMiddleware<RequestLoggingMiddleware>();


//--------------------------------------------------
// Health Check
//--------------------------------------------------

app.MapHealthChecks("/health");


//--------------------------------------------------
// Controllers
//--------------------------------------------------

app.MapControllers();

app.Run();
</code></pre>
    
    `
  },
  "What is a Fallback Mechanism?": {
    "answer": `
    
    <p>
    A <strong>Fallback Mechanism</strong> is a resiliency strategy that provides
    an alternative response or behavior when the primary operation fails. It
    ensures that the application continues to function gracefully instead of
    returning an error to the user.
</p>
<p><strong>Fallback Mechanism Flow</strong></p>

<pre><code class="language-text">
Primary Operation
        │
        ▼
   Success?
   ┌───────┴────────┐
   │                │
   ▼                ▼
Return Result   Fallback Operation
                    │
                    ▼
             Return Alternative Result
</code></pre>

<p><strong>Fallback Strategies:</strong></p>

<ul>
    <li>Return Cached Data</li>
    <li>Return Default Data</li>
    <li>Return Static Data</li>
    <li>Call an Alternative Service</li>
    <li>Return a Friendly Message</li>
</ul>
    
    `
  },
  "DAST (Dynamic Application Security Testing)": {
    "answer": `
    
    <p> DAST (Dynamic Application Security Testing) is a security testing technique where a running
 application or API is tested from the outside, just like a real attacker would.</p>
 <p><strong>What vulnerabilities does DAST detect?</strong></p>
 <ul>
     <li>SQL Injection</li>
     <li>Cross-Site Scripting (XSS)</li>
     <li>Broken Authentication</li>
     <li>Broken Authorization</li>
     <li>Command Injection</li>
     <li>Path Traversal</li>
     <li>XML External Entity (XXE)</li>
     <li>Server Security Misconfiguration</li>
     <li>Insecure Headers</li>
     <li>Information Disclosure</li>
     <li>Weak Session Management</li>
     <li>CSRF (for web applications)</li>
     <li>Open Redirects</li>
 </ul>
 <p><strong>DAST Testing Flow:</strong></p>
 <pre><code class="language-text">
 Application Running

↓

Burp Suite

↓

Capture HTTP Request

↓

Modify Request

↓

Send Multiple Payloads

↓

Analyze Response

↓

Generate Report
</pre></code>
    
    `
  },
  "What is Caching in ASP.NET Core Web API?": {
    "answer": `
    
    <p>
        <strong>Caching</strong> is a technique used to temporarily store
        frequently accessed data so that future requests can be served
        quickly without repeatedly querying the database or calling external services.
        Caching improves application performance, reduces database load,
        decreases response time, and helps applications scale under high traffic.
    </p>
    <p><strong>Why Do We Use Caching?</strong></p>

    <ul>
        <li>Improves API response time.</li>
        <li>Reduces database load.</li>
        <li>Reduces network calls.</li>
        <li>Improves application scalability.</li>
        <li>Provides a better user experience.</li>
        <li>Handles high traffic efficiently.</li>
    </ul>
    <p><strong>Types of Caching in ASP.NET Core Web API</strong></p>

    <table border="1" cellpadding="5" cellspacing="0">
        <tr>
            <th>Cache Type</th>
            <th>Description</th>
            <th>Best For</th>
        </tr>

        <tr>
            <td><strong>IMemoryCache</strong></td>
            <td>Stores data in the application's memory (RAM).</td>
            <td>Single-server applications.</td>
        </tr>

        <tr>
            <td><strong>IDistributedCache</strong></td>
            <td>Stores data in a distributed cache such as Redis or SQL Server.</td>
            <td>Multi-server and cloud applications.</td>
        </tr>

        <tr>
            <td><strong>Response Caching</strong></td>
            <td>Caches complete HTTP responses for GET requests.</td>
            <td>Public APIs and static data.</td>
        </tr>

        <tr>
            <td><strong>Output Caching (.NET 7/8)</strong></td>
            <td>Caches generated responses on the server with advanced cache policies.</td>
            <td>High-performance Web APIs.</td>
        </tr>
    </table>
    
    `
  },
  "What is Payload Size?": {
    "answer": `
    
    <p>
        <strong>Payload Size</strong> is the amount of actual data sent between
        the client and the server in an HTTP request or response. It does not
        include protocol overhead such as HTTP headers.
    </p>

    <p><strong>Request/Response Structure</strong></p>

    <pre><code class="language-text">
HTTP Request
    │
    ├── Headers
    ├── Query Parameters
    └── Payload (Body)

HTTP Response
    │
    ├── Headers
    ├── Status Code
    └── Payload (Body)
    </code></pre>

    <p><strong>Example Request Payload</strong></p>

    <pre><code class="language-json">
{
    "name": "John",
    "email": "john@test.com",
    "age": 30
}
    </code></pre>

    <p>
        The JSON object above is the <strong>request payload</strong>. Its size
        is measured in bytes or kilobytes.
    </p>

    <p><strong>Why Payload Size Matters</strong></p>

    <ul>
        <li>Smaller payloads reduce network bandwidth.</li>
        <li>Faster request and response times.</li>
        <li>Lower server processing time.</li>
        <li>Improved application performance.</li>
        <li>Better user experience, especially on slow networks.</li>
    </ul>

    <p><strong>How to Reduce Payload Size</strong></p>

    <ul>
        <li>Return only the required fields (DTOs).</li>
        <li>Implement pagination for large datasets.</li>
        <li>Enable response compression (Gzip/Brotli).</li>
        <li>Avoid sending unnecessary or duplicate data.</li>
        <li>Use efficient data formats such as JSON.</li>
    </ul>

    <p><strong>Real-Time Example</strong></p>

    <p>
        Suppose a Product table contains 50 columns, but the UI only displays
        Product Name, Price, and Stock. Instead of returning all 50 columns,
        the API returns only the required three fields using a DTO. This
        significantly reduces the payload size and improves response time.
    </p>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Payload size is the amount of actual data transferred in the HTTP
        request or response body. Keeping the payload small improves network
        performance, reduces bandwidth usage, and speeds up API responses.
    </div>
    
    `
  },
  "Minimal API": {
    "answer": `
    <p><strong>What is it?</strong></p>
<p>"Minimal API is a simpler way to build APIs in .NET, introduced in .NET 6. Instead of writing Controllers with lots of attributes and boilerplate, we write endpoints directly in Program.cs using simple lambda expressions. It removes unnecessary code and focuses only on what's needed — routing and the handler function."</p>

<pre><code>
app.MapGet("/api/employees/{id}", (int id) =>
{
    var employees = new []
    {
        new { Id = 1, Name = "Suneel", Department = "IT", Salary = 80000 },
            new { Id = 2, Name = "Rahul", Department = "HR", Salary = 70000 },
            new { Id = 3, Name = "Amit", Department = "Finance", Salary = 75000 }
    };

    var employee = employees.FirstOrDefault(e => e.Id == id);

    if (employee == null) {
        return Results.NotFound("Employee not found");
    }

    return Results.Ok(employee);
});
</code></pre>
<p>Use Case</p>
<p>I'd use Minimal APIs for small microservices or lightweight backend APIs — like a single service that just does one job, for example an order-status</p>

<p><strong>difference between Minimal API and Web API (controller-based):</strong></p>
"Both can build REST APIs — Minimal API is function-based and lightweight, Controller-based Web API is class-based and better suited for large, structured applications."
    `
  }
};
