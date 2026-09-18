window.data.core = {
  "Difference between scoped and transient. What is service lifetime?": {
    "answer": `
    
    
    
    <p>
        <strong>Scoped</strong> and <strong>Transient</strong> are service
        lifetimes used in ASP.NET Core Dependency Injection.
    </p>

    <p>
        A <strong>Scoped</strong> service is created <strong>once per HTTP request</strong>
        and shared throughout that request. A <strong>Transient</strong> service
        creates a <strong>new instance every time</strong> it is requested.
    </p>

    <p><strong>Key Differences:</strong></p>

    <table border="1" cellpadding="5" cellspacing="0">
        <tr>
            <th>Scoped</th>
            <th>Transient</th>
        </tr>

        <tr>
            <td>One instance per HTTP request.</td>
            <td>New instance every time it is requested.</td>
        </tr>

        <tr>
            <td>Shared within the same request.</td>
            <td>Never shared.</td>
        </tr>

        <tr>
            <td>Better for request-specific data.</td>
            <td>Best for lightweight, stateless services.</td>
        </tr>

        <tr>
            <td>Example: DbContext.</td>
            <td>Example: EmailService, PDFGenerator.</td>
        </tr>
    </table>

    <p><strong>Registration Example:</strong></p>

    <pre><code class="language-csharp">
// Scoped
builder.Services.AddScoped&lt;IEmployeeService, EmployeeService&gt;();

// Transient
builder.Services.AddTransient&lt;IEmailService, EmailService&gt;();
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        Suppose an Order API receives one HTTP request.
        If <strong>EmployeeService</strong> is registered as
        <strong>Scoped</strong>, every class within that request receives the
        same instance. If <strong>EmailService</strong> is registered as
        <strong>Transient</strong>, a new instance is created each time it is
        injected.
    </p>

    <pre><code class="language-text">
HTTP Request

Controller
     │
     ├── Service A
     └── Service B

Scoped
-------
EmployeeService
Same Instance

Transient
----------
EmailService
New Instance in Service A

New Instance in Service B
    </code></pre>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li><strong>Scoped</strong> - DbContext, Repository, Unit of Work.</li>
        <li><strong>Transient</strong> - Email Service, PDF Generator, Helper classes.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Scoped creates one instance per HTTP request, whereas Transient creates a new instance every time the service is requested.
    </div>
    
    
    
    `
  },
  "If we do not write try and catch block then how to handle exception globally?": {
    "answer": `
    
    
    
    <p>Detailed interview answer and explanation for <strong>If we do not write try and catch block then how to handle exception globally?</strong>.</p>
    
    
    
    `
  },
  "If Client Close the browser then how to stop procession of API.": {
    "answer": `
    
    
    
    <p>In ASP.NET Core, client disconnection is exposed through HttpContext.RequestAborted. We pass this CancellationToken through the service, database and downstream API calls so that long-running cancellable operations can stop when the client cancels the request.</p>
    <table class='table table-bordered'><tr><th>[HttpGet] public async Task&lt;IActionResult&gt; GetData( CancellationToken cancellationToken)</th></tr><tr><td>{</td></tr><tr><td>var result = await _service.ProcessAsync(cancellationToken);</td></tr><tr><td>return Ok(result);</td></tr><tr><td>}</td></tr><tr><td>if (cancellationToken.IsCancellationRequested)</td></tr><tr><td>{ return; }</td></tr></table>
    
    
    
    `
  },
  "How to improve API performance?": {
    "answer": `
    
    
    
    <p>
    API performance can be improved by optimizing database queries, reducing payload size, 
    implementing caching, using asynchronous programming, enabling response compression, 
    pagination, efficient indexing, connection pooling, and minimizing unnecessary 
    network calls. We should also monitor the API using Application Insights or other
    monitoring tools to identify bottlenecks and optimize based on metrics.
    </p>

    <p><strong>Performance Optimization Techniques:</strong></p>
    <ul>
        <li>Optimizing database queries - Use proper indexes , Avoid SELECT * , Avoid N+1 queries in EF Core,
        ,Use stored procedures where appropriate.,Retrieve only required columns using Select(), </li>
        <li>Use asynchronous programming (<code>async/await</code>). - Avoid blocking threads.</li>
        <li>Implement caching (IMemoryCache / Redis Cache). - Reduce unnecessary database calls.</li>
         <li>Avoid Multiple Database Calls - Use joins or eager loading. </li>
        <li>Use pagination for large datasets.</li>
        <li>Reduce Payload Size - Return only required fields using DTOs.</li>
        <li>Enable response compression.</li>
        <li>Use HttpClientFactory for external API calls.</li>
        <li>Execute independent API calls using <code>Task.WhenAll()</code>.</li>
        <li>Use CDN</li>
        <li>Rate Limiting</li>
        <li>Optimize Serialization </li>
        <li>Use Application Insights or logging to identify bottlenecks.</li>
    </ul>

    <p><strong>Implementation Example:</strong></p>

    <p><strong>Use Async Programming</strong></p>

    <pre><code class="language-csharp">
public async Task&lt;IEnumerable&lt;Employee&gt;&gt; GetEmployeesAsync()
{
    return await _context.Employees.ToListAsync();
}
    </code></pre>

    <p><strong>Use Caching</strong></p>

    <pre><code class="language-csharp">
var employees = await _cache.GetOrCreateAsync("Employees", async entry =>
{
    entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10);
    return await _context.Employees.ToListAsync();
});
    </code></pre>

    <p><strong>Run Independent API Calls Concurrently</strong></p>

    <pre><code class="language-csharp">
await Task.WhenAll(
    paymentService.ProcessPaymentAsync(),
    inventoryService.UpdateInventoryAsync(),
    emailService.SendEmailAsync());
    </code></pre>
    
    
    
    `
  },
  "What is caching? How it is use full? Type of caching in ASP.NET core?": {
    "answer": `
    
    
    
    <p>Caching is a technique used to temporarily store frequently accessed data so that future requests can be served quickly without repeatedly querying the database or calling external services.</p>
    <p>Caching improves application performance, reduces database load, decreases response time, and helps applications scale under high traffic.</p>
    <table class='table table-bordered'><tr><th>Type</th><th>Description</th><th>Best Use Case</th></tr><tr><td>InMemory Cache</td><td>Stores data in server memory. Fastest option.</td><td>Singleserver apps or apps with session affinity (sticky sessions).</td></tr><tr><td>Distributed Cache</td><td>Shared cache across multiple servers. Supports Redis, SQL Server, NCache, Postgres.</td><td>Cloud apps, loadbalanced environments, multiserver farms.</td></tr><tr><td>Hybrid Cache</td><td>Combines inmemory + distributed cache. Provides speed + durability.</td><td>Apps needing both fast local reads and shared consistency.</td></tr><tr><td>Response Cache</td><td>Stores entire HTTP responses. Uses headers like Cache-Control.</td><td>Static content, APIs with predictable responses.</td></tr><tr><td>Output Cache</td><td>Caches rendered output of controllers/views.</td><td>MVC/Razor Pages with expensive rendering logic.</td></tr></table>
    <p>Redis एक in-memory data store है, यानी इसका primary data storage RAM (memory) में होता है।</p>
    <p>इसलिए Redis बहुत fast है।</p>
    <p>Users</p>
    <p>|</p>
    <p>↓</p>
    <p>Load Balancer</p>
    <p>/           </p>
    <p>↓             ↓</p>
    <p>VM-1           VM-2</p>
    <p>Web App         Web App</p>
    <p>             /</p>
    <p>           /</p>
    <p>↓         ↓</p>
    <p>Redis</p>
    <p>यह distributed application + centralized Redis है।</p>
    <p>लेकिन Redis खुद अभी distributed नहीं है।</p>
    <p>Load Balancer</p>
    <p>/           </p>
    <p>↓             ↓</p>
    <p>VM-1          VM-2</p>
    <p>             /</p>
    <p>           /</p>
    <p>↓         ↓</p>
    <p>Redis Cluster</p>
    <p>/      |       </p>
    <p>R1       R2       R3   (Redis Nodes)</p>
    <pre><code>Cache-Aside Pattern. - check cache if exits then return data else hit db save data in cache return data to user (Time To Live)</code></pre>
    <table class='table table-bordered'><tr><th>Filter Type</th><th>Purpose</th><th>Example Use Case</th></tr><tr><td>Authorization Filter</td><td>Runs first, checks user permissions.</td><td>Rolebased access control.</td></tr><tr><td>Resource Filter</td><td>Runs before/after model binding.</td><td>Caching, shortcircuiting requests.</td></tr><tr><td>Action Filter</td><td>Runs before/after controller action.</td><td>Logging, validation, modifying inputs.</td></tr><tr><td>Exception Filter</td><td>Handles unhandled exceptions.</td><td>Global error handling, custom error responses.</td></tr><tr><td>Result Filter</td><td>Runs before/after action results.</td><td>Formatting response, adding headers.</td></tr></table>
    
    
    
    `
  },
  "What is URL shortening?": {
    "answer": `
    
    
    
    <p><strong>URL Shortening</strong> is a technique of creating a short alias for a long URL (e.g. <code>bit.ly/xyz</code>).</p>
<ul>
    <li>Generates a unique hash or Base62 ID from an auto-incrementing database ID.</li>
    <li>Stores the mapping: <code>shortCode -> originalLongUrl</code>.</li>
    <li>When accessed, redirects using HTTP 301 (Permanent) or 302 (Found) redirect.</li>
</ul>
    
    
    
    `
  },
  "What is the load balancer?": {
    "answer": `
    
    
    
    <p>Distributes Traffic Spreads incoming requests evenly across servers so no single server is overloaded.</p>
    <p>High Availability If one server fails, traffic is automatically redirected to healthy servers.</p>
    <p>Scalability Makes it easy to add or remove servers as demand changes.</p>
    <p>Improved Performance Balances workloads, reduces latency, and ensures faster response times.</p>
    <p>Health Monitoring Continuously checks server health and removes unhealthy servers from rotation.</p>
    
    
    
    `
  },
  "What is middleware component? Which middleware component you have used.": {
    "answer": `
    
    
    
    <p>Middleware is executed in sequence as requests flow through the pipeline.</p>
    <p>Each component has access to the HttpContext.</p>
    <table class='table table-bordered'><tr><th>Middleware</th><th>Purpose</th></tr><tr><td>UseRouting</td><td>Matches incoming requests to endpoints.</td></tr><tr><td>UseAuthentication</td><td>Validates user identity.</td></tr><tr><td>UseAuthorization</td><td>Enforces access rules.</td></tr><tr><td>UseStaticFiles</td><td>Serves CSS, JS, images.</td></tr><tr><td>UseExceptionHandler</td><td>Handles global errors.</td></tr><tr><td>UseCors</td><td>Manages crossorigin requests.</td></tr><tr><td>Custom Middleware</td><td>Logging, request modification, etc.</td></tr></table>
    
    
    
    `
  },
  "In asp.net application if we have a pdf file then how to manage access of that file from users?": {
    "answer": `
    
    
    
    <p>Detailed interview answer and explanation for <strong>In asp.net application if we have a pdf file then how to manage access of that file from users?</strong>.</p>
    
    
    
    `
  },
  "What is Health Check in .net core?": {
    "answer": `
    
    
    
    <p>Health Check is a diagnostic endpoint that reports the state of your application.</p>
    <p>It helps in observability and resilience by letting monitoring tools know if the app is healthy.</p>
    <p>Commonly used by Kubernetes, Docker, or cloud load balancers to decide whether to route traffic to your app.</p>
    
    
    
    `
  },
  "In asp.net where we have expose multiple web API then what is the use of AddHttpClient?": {
    "answer": `
    
    
    
    <p>AddHttpClient is part of the HttpClientFactory in ASP.NET Core.</p>
    <p>It is used to register and configure HttpClient instances in the DI (Dependency Injection) container.</p>
    <p>This is especially useful when your application needs to call multiple external Web APIs.</p>
    <p>Why Use AddHttpClient?</p>
    <p>Centralized Configuration</p>
    <p>You can set base URLs, default headers, and timeouts in one place.</p>
    <p>Typed Clients</p>
    <p>Create stronglytyped classes for each external API.</p>
    <p>Example: IGitHubClient, IPaymentClient, etc.</p>
    <p>Resilience</p>
    <p>Works with Polly for retries, circuit breakers, and fallback policies.</p>
    <p>Efficiency</p>
    <p>Manages socket exhaustion by reusing HttpMessageHandler.</p>
    <pre><code>builder.Services.AddHttpClient(&quot;GitHub&quot;, client =&gt;</code></pre>
    <pre><code>{</code></pre>
    <pre><code>client.BaseAddress = new Uri(&quot;https://api.github.com/&quot;);</code></pre>
    <pre><code>client.DefaultRequestHeaders.Add(&quot;Accept&quot;, &quot;application/json&quot;);</code></pre>
    <pre><code>});</code></pre>
    <pre><code>builder.Services.AddHttpClient&lt;IPaymentClient, PaymentClient&gt;(client =&gt;</code></pre>
    <pre><code>{</code></pre>
    <pre><code>client.BaseAddress = new Uri(&quot;https://api.payment.com/&quot;);</code></pre>
    <pre><code>});</code></pre>
    <p>  Here, two different HttpClients are registered for GitHub API and Payment API.</p>
    <p>  Each client has its own configuration.</p>
    
    
    
    `
  },
  "Suddenly if response time of a Web API increase then how you will identify the issue?": {
    "answer": `
    
    
    
    <p>  Check Server Health</p>
    <p>CPU, memory, disk usage, and network bandwidth.</p>
    <p>High resource usage can slow down responses.</p>
    <p>  Enable Logging</p>
    <p>Use builtin logging or tools like Serilog.</p>
    <p>Look for exceptions, timeouts, or slow queries.</p>
    <p>  Use Profiling Tools</p>
    <p>Tools like Application Insights, New Relic, or MiniProfiler.</p>
    <p>Identify which part of the request pipeline is slow.</p>
    <p>  Database Performance</p>
    <p>Check SQL queries for slowness.</p>
    <p>Look for missing indexes or longrunning queries.</p>
    <p>  Dependency Calls</p>
    <p>If API calls external services, check their response times.</p>
    <p>Slow thirdparty APIs can delay your response.</p>
    <p>  Network Latency</p>
    <p>Verify connectivity issues between client and server.</p>
    <p>  Middleware Bottlenecks</p>
    <p>Ensure no heavy processing in middleware.</p>
    
    
    
    `
  },
  "Asp.net core request pipeline?": {
    "answer": `
    
    
    
    <p>Pipeline: A chain of middleware components that handle every HTTP request and response.</p>
    <p>Middleware: Small units of logic (like authentication, routing, error handling). Each middleware can:</p>
    <p>Do something before passing the request forward.</p>
    <p>Do something after the next middleware runs.</p>
    <p>Or stop the pipeline (shortcircuit).</p>
    <p>Typical Order in the Pipeline</p>
    <p>Exception Handling → catches errors globally.</p>
    <p>Static Files → serves CSS, JS, images directly.</p>
    <p>Routing → decides which endpoint/controller to call.</p>
    <p>Authentication → checks who the user is.</p>
    <p>Authorization → checks what the user can do.</p>
    <p>Endpoints / MVC → executes controller actions or Razor pages.</p>
    
    
    
    `
  },
  "Custom Middleware?": {
    "answer": `
    
    
    
    <p>
       A custom middleware is a reusable component that intercepts every HTTP request and 
       response in the ASP.NET Core pipeline. We create a class that accepts RequestDelegate
        through constructor injection and implements an InvokeAsync(HttpContext context) method.
         Inside InvokeAsync, we execute our custom logic, call await _next(context) to pass the 
         request to the next middleware, and can also execute logic after the response returns.
          Finally, we register it in Program.cs using app.UseMiddleware<MiddlewareName>() or 
          a custom extension method. We typically use custom middleware for cross-cutting 
          concerns such as logging, global exception handling, API key validation, 
          request/response modification, custom headers, and performance monitoring.
    </p>

    <p><strong>Steps to Create Custom Middleware:</strong></p>

    <ol>
        <li>Create a middleware class.</li>
        <li>Inject <code>RequestDelegate</code> into the constructor.</li>
        <li>Implement the <code>InvokeAsync()</code> method.</li>
        <li>Register the middleware in <code>Program.cs</code>.</li>
    </ol>

    <p><strong>Step 1 - Create Middleware Class</strong></p>

    <pre><code class="language-csharp">
public class RequestLoggingMiddleware
{
    private readonly RequestDelegate _next;

    public RequestLoggingMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        Console.WriteLine($"Request: {context.Request.Path}");

        await _next(context);

        Console.WriteLine($"Response Status: {context.Response.StatusCode}");
    }
}
    </code></pre>

    <p><strong>Step 2 - Register Middleware</strong></p>

    <pre><code class="language-csharp">
app.UseMiddleware<RequestLoggingMiddleware>();
    </code></pre>
    <p><strong>Common Use Cases:</strong></p>
    <ul>
        <li>Global Exception Handling.</li>
        <li>Request and Response Logging.</li>
        <li>Authentication and Authorization.</li>
        <li>Performance Monitoring.</li>
        <li>Correlation ID Tracking.</li>
        <li>Custom Headers.</li>
    </ul>
    
    
    
    `
  },
  "Difference between Filter and middleware?": {
    "answer": `
    
    
    
    <table class='table table-bordered'><tr><th>Feature</th><th>Middleware</th><th>Filters</th></tr><tr><td>Execution Level</td><td>Runs in the HTTP request pipeline (before MVC)</td><td>Runs inside MVC pipeline (controller/action level)</td></tr><tr><td>Scope</td><td>Global - applies to all requests</td><td>Granular - applies to specific controllers/actions</td></tr><tr><td>Access</td><td>Works with HttpContext (raw request/response)</td><td>Works with ActionContext (controller, model binding, results)</td></tr><tr><td>Use Cases</td><td>Logging, Authentication, CORS, Global Exception Handling</td><td>Authorization per action, Validation, Actionspecific logging, Result manipulation</td></tr><tr><td>ShortCircuiting</td><td>Can stop request before reaching MVC</td><td>Can stop execution before/after action method</td></tr><tr><td>Registration</td><td>Added in Program.cs using app.UseMiddleware&lt;T&gt;()</td><td>Applied via attributes or DI: [ServiceFilter(typeof(MyFilter))]</td></tr></table>
    
    
    
    `
  },
  "Why .net core is lightweight?": {
    "answer": `
    
    
    
    <p>Crossplatform runtime → Runs on Windows, Linux, macOS without heavy dependencies.</p>
    <p>Modular design → You only add the packages you need (NuGetbased).</p>
    <p>No System.Web dependency → Unlike old .NET Framework, it doesn&#x27;t carry bulky libraries.</p>
    <p>Optimized performance → Built for speed with a smaller memory footprint.</p>
    <p>Selfcontained deployment → Apps ship only required runtime components, not the entire framework.</p>
    <p>Open source and modular CLR → Uses CoreCLR and CoreFX, trimmed down compared to full .NET Framework.</p>
    
    
    
    `
  },
  "If application calls multiple APIs, how to handle it? Use of HttpClientFactory": {
    "answer": `
    
    
    
    <pre><code>builder.Services.AddHttpClient(&quot;CustomerApi&quot;, client =&gt;{     client.BaseAddress = new Uri(&quot;https://customer-api/&quot;);     client.Timeout = TimeSpan.FromSeconds(10);});public class CustomerService{    private readonly IHttpClientFactory _httpClientFactory;    public CustomerService(IHttpClientFactory httpClientFactory)    {        _httpClientFactory = httpClientFactory;    }    public async Task&lt;Customer?&gt; GetCustomer(int id)    {        var client = _httpClientFactory.CreateClient(&quot;CustomerApi&quot;);        return await client.GetFromJsonAsync&lt;Customer&gt;(            $&quot;api/customers/{id}&quot;);    }}</code></pre>
    
    
    
    `
  },
  "App.use() and app.run()": {
    "answer": `
    
    
    
    <p>What is app.Use();</p>
    <p>app.Use() is used to add middleware to the request pipeline.</p>
    <p>It can perform some work before and after the next middleware.</p>
    <p>It passes the request to the next middleware by calling await next().</p>
    <p>It is used for logging, authentication, authorization, exception handling, etc.</p>
    <p>What is app.Run()?</p>
    <p>app.Run() is a terminal middleware.</p>
    <p>It does not call the next middleware.</p>
    <p>Once app.Run() executes, the pipeline ends.</p>
    <p>It is typically used to generate the final response.</p>
    
    
    
    `
  },
  "Temp table and Temp variable?": {
    "answer": `
    
    
    
    <ul>
        <li>Both Temporary Tables and Table Variables are used to store temporary data, but they differ in scope, performance, indexing capabilities, and the amount of data they are best suited for.</li>
    </ul>
    <p>Difference</p>
    <table class='table table-bordered'><tr><th>Temporary Table (#Temp)</th><th>Table Variable (@Table)</th></tr><tr><td>Created using CREATE TABLE or SELECT INTO.</td><td>Declared using DECLARE.</td></tr><tr><td>Stored in tempdb.</td><td>Also stored in tempdb (despite the name).</td></tr><tr><td>Suitable for large datasets.</td><td>Suitable for small datasets.</td></tr><tr><td>Supports creating indexes after creation.</td><td>Limited indexing support (mainly through PRIMARY KEY or UNIQUE constraints).</td></tr><tr><td>Statistics are maintained, helping the optimizer choose efficient execution plans.</td><td>Limited statistics, which can lead to less optimal execution plans for large data sets.</td></tr><tr><td>Visible throughout the current session (and can be visible to nested procedures).</td><td>Scope is limited to the current batch, stored procedure, or function.</td></tr><tr><td>Better choice for complex joins and large data manipulation.</td><td>Better for small intermediate results.</td></tr></table>
    
    
    
    `
  },
  "What is the benefit of using FOR over CURSOR?": {
    "answer": `
    
    
    
    <p>Detailed interview answer and explanation for <strong>What is the benefit of using FOR over CURSOR?</strong>.</p>
    
    
    
    `
  },
  "In SQL can we use try and catch block? Can finally block used inside SQL statement?": {
    "answer": `
    
    
    
    <p>In SQL Server, we can use <code>BEGIN TRY ... END TRY BEGIN CATCH ... END CATCH</code> blocks for structured error handling.</p>
<p>However, SQL Server <strong>does not have a FINALLY block</strong>. Clean-up logic is typically handled inside the CATCH block or right after the CATCH block.</p>
    
    
    
    `
  },
  "Temp table type?": {
    "answer": `
    
    
    
    <p>SQL Server provides two types of Temporary Tables:</p>
<ul>
    <li><strong>Local Temporary Table (<code>#TempTable</code>):</strong> Visible only to the current connection/session. Automatically dropped when the session ends.</li>
    <li><strong>Global Temporary Table (<code>##TempTable</code>):</strong> Visible to all sessions and connections. Dropped when all sessions referencing it are closed.</li>
</ul>
    
    
    
    `
  },
  "What will happen if same user want to update same data at same time in SQL?": {
    "answer": `
    
    
    
    <ul>
        <li>When two users try to update the same record at the same time, SQL Server uses locking and transaction isolation to control concurrent access.</li>
        <li>Normally, one transaction obtains an exclusive lock on the row/resource being updated.</li>
        <li>The second transaction has to wait until the first transaction completes.</li>
        <li>After the first transaction commits or rolls back, the second transaction can proceed.</li>
        <li>However, if both users read the old value first and then update it, we can face a lost update problem.</li>
        <li>To prevent this, we can use optimistic concurrency, such as a rowversion column, and detect whether the record was changed before updating it.</li>
    </ul>
    
    
    
    `
  },
  "Swap the column value in table.": {
    "answer": `
    
    
    
    <p>Use the case to update data into table.</p>
    
    
    
    `
  },
  "What will be impact if we hit database in a loop?": {
    "answer": `
    
    
    
    <p>When we hit database inside a loop, it can have significant impact on performance especially when loop runs many times.</p>
    <ul>
        <li>Performance degradation</li>
    </ul>
    <p>Every database call has network, connection, query execution, and result-transfer overhead.</p>
    <p>Thousands of round trips can make the application very slow.</p>
    <ul>
        <li>Increased database load</li>
    </ul>
    <p>The database has to process a large number of individual queries.</p>
    <p>This can consume CPU, memory, connections, and I/O.</p>
    <ul>
        <li>Connection pool exhaustion</li>
    </ul>
    <p>If many requests are simultaneously making repeated DB calls, the application&#x27;s connection pool can become heavily utilized or exhausted.</p>
    <ul>
        <li>Higher network traffic</li>
    </ul>
    <p>Each request/response between the application server and database creates network overhead.</p>
    <ul>
        <li>Poor scalability</li>
    </ul>
    <p>It may work with 100 records but become extremely slow when the data grows to 100,000 records or when many users access the application simultaneously.</p>
    
    
    
    `
  },
  "Difference between partition by and group by?": {
    "answer": `
    
    
    
    <p>GROUP BY</p>
    <p>GROUP BY is used to aggregate rows into groups based on column values.</p>
    <p>Each group returns one row after applying aggregate functions (SUM, COUNT, AVG, etc.).</p>
    <p>GROUP BY reduces rows.</p>
    <p>Example:</p>
    <pre><code>SELECT Department, COUNT(*) AS EmployeeCount</code></pre>
    <pre><code>FROM Employees</code></pre>
    <pre><code>GROUP BY Department;</code></pre>
    <p>→ Returns one row per department with employee count.</p>
    <p>PARTITION BY</p>
    <p>PARTITION BY is used with window functions (ROW_NUMBER, RANK, SUM OVER, etc.).</p>
    <p>It does not reduce rows; instead, it divides the result set into partitions and applies the function within each partition.</p>
    <p>Example:</p>
    <pre><code>SELECT EmployeeName, Department,</code></pre>
    <pre><code>RANK() OVER (PARTITION BY Department ORDER BY Salary DESC) AS RankInDept</code></pre>
    <pre><code>FROM Employees;</code></pre>
    <p>→ Each department is treated as a partition, and employees are ranked within their department.</p>
    
    
    
    `
  },
  "Tempdata and keep() and peek()": {
    "answer": `
    
    
    
    <p>TempData is used to maintain data between two HTTP requests, mainly during redirects. When I access TempData normally, the value is marked for deletion.</p>
    <p>Peek() allows me to read the value without marking it for deletion, whereas Keep() is used after accessing the value to tell MVC to retain it for the next request.</p>
    <p>TempData[&quot;Message&quot;] = &quot;Data saved successfully&quot;;</p>
    <pre><code>var message = TempData[&quot;Message&quot;];</code></pre>
    <p>TempData.Keep(&quot;Message&quot;);</p>
    <pre><code>var message = TempData.Peek(&quot;Message&quot;);</code></pre>
    <p>ViewData vs ViewBag</p>
    <table class='table table-bordered'><tr><th>Feature</th><th>ViewData</th><th>ViewBag</th></tr><tr><td>Type</td><td>ViewDataDictionary</td><td>Dynamic property</td></tr><tr><td>Syntax</td><td>ViewData[&quot;Name&quot;]</td><td>ViewBag.Name</td></tr><tr><td>Type safety</td><td>No</td><td>No</td></tr><tr><td>Introduced</td><td>MVC from early versions</td><td>MVC 3</td></tr><tr><td>Data transfer</td><td>Controller → View</td><td>Controller → View</td></tr><tr><td>Lifetime</td><td>Current request</td><td>Current request</td></tr><tr><td>Uses dictionary internally</td><td>Yes</td><td>Yes</td></tr></table>
    
    
    
    `
  },
  "What is no action method in MVC?": {
    "answer": `
    
    
    
    <p>[NonAction] is an attribute in ASP.NET MVC used to indicate that a controller method should not be treated as an action method. It is useful for helper methods inside a controller that should only be called internally and should not be accessible through routing</p>
    
    
    
    `
  },
  "What is verify method in unit texting?": {
    "answer": `
    
    
    
    <table class='table table-bordered'><tr><th>using Moq;</th></tr><tr><td>using Xunit;</td></tr><tr><td></td></tr><tr><td>public interface IRepository</td></tr><tr><td>{</td></tr><tr><td>void Save(User user);</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>public class UserService</td></tr><tr><td>{</td></tr><tr><td>private readonly IRepository _repository;</td></tr><tr><td></td></tr><tr><td>public UserService(IRepository repository)</td></tr><tr><td>{</td></tr><tr><td>_repository = repository;</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>public void Register(User user)</td></tr><tr><td>{</td></tr><tr><td>// Business logic...</td></tr><tr><td>_repository.Save(user);</td></tr><tr><td>}</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>public class UserServiceTests</td></tr><tr><td>{</td></tr><tr><td>[Fact]</td></tr><tr><td>public void Register_ShouldCallSaveOnce()</td></tr><tr><td>{</td></tr><tr><td>// Arrange</td></tr><tr><td>var mockRepo = new Mock&lt;IRepository&gt;();</td></tr><tr><td>var service = new UserService(mockRepo.Object);</td></tr><tr><td>var user = new User { Name = &quot;Suneel&quot; };</td></tr><tr><td></td></tr><tr><td>// Act</td></tr><tr><td>service.Register(user);</td></tr><tr><td></td></tr><tr><td>// Assert (verify interaction)</td></tr><tr><td>mockRepo.Verify(r =&gt; r.Save(user), Times.Once);</td></tr><tr><td>}</td></tr><tr><td>}</td></tr></table>
    
    
    
    `
  },
  "What is Middleware in ASP.NET Core?": {
    "answer": `
    
    
    
    <p>
    Middleware is a reusable software component in ASP.NET Core that sits in the HTTP request
    pipeline. It intercepts every incoming request and outgoing response, allowing us to execute
    custom logic before and after the next middleware by calling await next(). Middleware is
    primarily used to implement cross-cutting concerns such as authentication, authorization,
    logging, exception handling, CORS, rate limiting, response compression, and
    request/response transformation. It is registered in Program.cs, and the order of 
    registration is important because middleware executes in the same sequence in which
    it is added.
    </p>

    <p><strong>How Middleware Works</strong></p>

    <ul>
        <li>Receives the incoming HTTP request.</li>
        <li>Performs a specific task (logging, authentication, exception handling, etc.).</li>
        <li>Calls the next middleware in the pipeline using <strong>next()</strong>.</li>
        <li>Can modify the outgoing HTTP response.</li>
        <li>Can short-circuit the pipeline and return a response without calling the next middleware.</li>
    </ul>

    <p><strong>Built-in Middleware Examples</strong></p>

    <ul>
        <li>Exception Handling Middleware</li>
        <li>HTTPS Redirection Middleware</li>
        <li>Static File Middleware</li>
        <li>Routing Middleware</li>
        <li>Authentication Middleware</li>
        <li>Authorization Middleware</li>
        <li>CORS Middleware</li>
        <li>Rate Limiting Middleware</li>
    </ul>

    <p><strong>Register Middleware</strong></p>

    <pre><code class="language-csharp">
var app = builder.Build();

app.UseHttpsRedirection();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
    </code></pre>
    
    
    
    `
  },
  "Service lifetimes in ASP.NET Core": {
    "answer": `
    <p>
        ASP.NET Core provides three service lifetimes for Dependency Injection:
        <strong>Transient</strong>, <strong>Scoped</strong>, and
        <strong>Singleton</strong>. The lifetime determines how long a service
        instance is created and reused.
    </p>

    <p><strong>Service Lifetimes:</strong></p>

    <ul>
        <li><strong>Transient</strong> - A new instance is created every time the service is requested.</li>
        <li><strong>Scoped</strong> - One instance is created per HTTP request and shared throughout that request.</li>
        <li><strong>Singleton</strong> - A single instance is created once and shared throughout the application's lifetime.</li>
    </ul>
<p>A singleton cannot depend on a scoped service.</p>
    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li><strong>Transient</strong> - Lightweight, stateless services.</li>
        <li><strong>Scoped</strong> - Entity Framework DbContext, business services.</li>
        <li><strong>Singleton</strong> - Logging, configuration, caching, application-wide services.</li>
    </ul>

<figure>
  <img src="images/servicelifetime.png" alt="Servicelifetime" class="answer-img" />
  <figcaption>Servicelifetime</figcaption>
</figure>
    `
  },
  "Handle Garbage Collection in .net core": {
    "answer": `
    
    
    
    <p>
        <strong>ASP.NET Core</strong> relies on the <strong>.NET Garbage Collector (GC)</strong>
        to automatically manage memory. The Garbage Collector identifies objects that
        are no longer in use and releases their memory, reducing the need for manual
        memory management.
    </p>

    <p>
        The .NET Garbage Collector uses a <strong>Generational Garbage Collection</strong>
        approach, where objects are organized into <strong>Generation 0, Generation 1,
        and Generation 2</strong>. Most short-lived objects are collected quickly,
        while long-lived objects are collected less frequently to improve performance.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Automatically reclaiming unused memory.</li>
        <li>Preventing memory leaks caused by unused managed objects.</li>
        <li>Improving application performance through optimized memory management.</li>
        <li>Managing object lifetimes without manual memory deallocation.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        ASP.NET Core uses the .NET Garbage Collector (GC) to automatically manage memory by reclaiming unused objects using a generational garbage collection mechanism.
    </div>
    
    
    
    `
  },
  "How do you implement caching in ASP.NET Core?": {
    "answer": `
    
    
    
    <p>
        <strong>Caching</strong> is a technique used to temporarily store frequently
        accessed data in memory so that future requests can be served faster without
        repeatedly querying the database or calling external services.
    </p>

    <p>
        ASP.NET Core provides several caching mechanisms, with the most commonly used
        being <strong>In-Memory Cache (IMemoryCache)</strong>,
        <strong>Distributed Cache (IDistributedCache)</strong>, and
        <strong>Response Caching</strong>.
    </p>

    <p><strong>Types of Caching:</strong></p>

    <ul>
        <li><strong>IMemoryCache</strong> - Stores data in the application's memory. Suitable for single-server applications.</li>
        <li><strong>IDistributedCache</strong> - Stores data in a distributed cache such as Redis or SQL Server. Suitable for multi-server applications.</li>
        <li><strong>Response Caching</strong> - Caches HTTP responses to improve API performance.</li>
    </ul>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Caching frequently accessed database data.</li>
        <li>Reducing database load.</li>
        <li>Improving Web API response time.</li>
        <li>Caching product catalogs and lookup data.</li>
        <li>Storing session and user-specific data using Redis.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        ASP.NET Core supports caching using IMemoryCache, IDistributedCache, and Response Caching to improve application performance and reduce database load.
    </div>
    
    
    
    `
  },
  "Diff b/w Middleware and Filters in ASP.NET Core?": {
    "answer": `
    
    
    
    <p>
       Middleware executes for every HTTP request before the request reaches the MVC pipeline, 
       making it suitable for application-wide concerns. Filters execute only for MVC/Web 
       API actions and are used for controller or action-specific logic such as model validation,
       authorization, or action logging.
    </p>
    <p><strong>Key Differences:</strong></p>

    <ul>
        <li><strong>Middleware</strong> → Executes for every HTTP request.</li>
        <li><strong>Filters</strong> → Execute only for MVC/Web API actions.</li>
        <li><strong>Middleware</strong> → Configured in <code>Program.cs</code>.</li>
        <li><strong>Filters</strong> → Applied to controllers or action methods.</li>
        <li><strong>Middleware</strong> → Used for Authentication, CORS, Logging, Exception Handling.</li>
        <li><strong>Filters</strong> → Used for Authorization, Action Validation, Exception Handling, Result Processing.</li>
    </ul>
    
    
    
    `
  },
  "Explain the Request Processing Pipeline in ASP.NET Core": {
    "answer": `
    
    
    
    <p>
        The <strong>ASP.NET Core Request Processing Pipeline</strong> is a sequence
        of middleware components that process every incoming HTTP request and
        outgoing HTTP response. Each middleware can process the request, pass it
        to the next middleware, or terminate the pipeline.
    </p>

    <p>
        Middleware components are configured in <code>Program.cs</code> using methods
        such as <code>Use()</code>, <code>Run()</code>, and <code>Map()</code>.
        The order of middleware is important because each request passes through
        them sequentially.
    </p>

    <p><strong>Common Middleware:</strong></p>

    <pre><code class="language-csharp">
    Client (Browser/Postman/Angular)
        │
        ▼
Kestrel Web Server
        │
        ▼
Middleware Pipeline
        │
        ├── Exception Handling Middleware
        │
        ├── HTTPS Redirection
        │
        ├── Static Files Middleware
        │
        ├── Routing Middleware
        │
        ├── Authentication Middleware
        │
        ├── Authorization Middleware
        │
        ├── Custom Middleware (Logging, etc.)
        │
        └── Endpoint Middleware
                │
                ▼
          MVC / Web API
                │
                ▼
          Model Binding
                │
                ▼
      Action Filters (Before)
                │
                ▼
          Controller Action
                │
                ▼
      Business Logic (Service Layer)
                │
                ▼
          Repository Layer
                │
                ▼
          Entity Framework / ADO.NET
                │
                ▼
            SQL Server
                │
                ▲
           Database Result
                │
                ▲
      Repository Layer
                │
                ▲
      Business Logic
                │
                ▲
       Controller Action
                │
                ▲
      Action Filters (After)
                │
                ▲
     Result Filters (if applicable)
                │
                ▲
        Response Serialization (JSON)
                │
                ▲
       Middleware Pipeline (Reverse)
                │
                ▲
Client (Browser/Angular/Postman)
</code></pre>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        The ASP.NET Core request pipeline is a sequence of middleware components that process HTTP requests and responses before and after they reach the controller.
    </div>
    
    
    
    `
  },
  "Explain Session and State Management options in ASP.NET Core": {
    "answer": `
    
    
    
    <p>
        <strong>State Management</strong> is the technique used to preserve user
        data across multiple HTTP requests. Since HTTP is a stateless protocol,
        ASP.NET Core provides several mechanisms to maintain application and user state.
    </p>

    <p>
        <strong>Session</strong> stores user-specific data on the server and maintains
        it across multiple requests using a unique Session ID stored in a cookie.
    </p>

    <p><strong>State Management Options:</strong></p>

    <ul>
        <li><strong>Session</strong> - Stores user-specific data on the server.</li>
        <li><strong>Cookies</strong> - Stores small amounts of data in the browser.</li>
        <li><strong>TempData</strong> - Stores data for one subsequent request.</li>
        <li><strong>ViewData</strong> - Passes data from Controller to View.</li>
        <li><strong>ViewBag</strong> - Dynamic wrapper around ViewData.</li>
        <li><strong>Hidden Fields</strong> - Stores values in HTML forms.</li>
        <li><strong>Distributed Cache (Redis)</strong> - Stores session data across multiple servers.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        ASP.NET Core provides Session, Cookies, TempData, ViewData, ViewBag, Hidden Fields, and Distributed Cache to maintain application and user state across requests.
    </div>
    
    
    
    `
  },
  "How do you implement Unit Testing in a .NET Core application?": {
    "answer": `
    
    
    
    <p>
        <strong>Unit Testing</strong> is the process of testing individual methods
        or classes in isolation to verify that they work correctly. In .NET Core,
        unit testing is commonly implemented using
        <strong>xUnit</strong>, <strong>NUnit</strong>, or
        <strong>MSTest</strong>. Dependencies such as databases or external APIs
        are mocked using frameworks like <strong>Moq</strong> so that only the
        business logic is tested.
    </p>

    <p><strong>Implementation Steps:</strong></p>

    <ul>
        <li>Create a separate Test Project.</li>
        <li>Use <strong>xUnit</strong> as the testing framework.</li>
        <li>Use <strong>Moq</strong> to mock dependencies.</li>
        <li>Write test cases using the <strong>AAA Pattern</strong> (Arrange, Act, Assert).</li>
        <li>Execute tests and verify the expected results.</li>
    </ul>

    <p><strong>xUnit Concepts:</strong></p>

    <ul>
        <li><strong>[Fact]</strong> - Used for a single test scenario.</li>
        <li><strong>[Theory]</strong> - Used for testing multiple input values.</li>
        <li><strong>Assert</strong> - Verifies the expected result.</li>
        <li><strong>Moq</strong> - Creates fake dependencies for isolated testing.</li>
    </ul>

    <p><strong>AAA Pattern:</strong></p>

    <ul>
        <li><strong>Arrange</strong> - Prepare test data and mock objects.</li>
        <li><strong>Act</strong> - Execute the method being tested.</li>
        <li><strong>Assert</strong> - Verify the expected output.</li>
    </ul>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        Suppose an <strong>EmployeeService</strong> retrieves employee data using
        <strong>IEmployeeRepository</strong>. During unit testing, the repository
        is replaced with a <strong>Mock (Moq)</strong> instead of connecting to
        SQL Server. This allows testing only the business logic, making tests
        fast, reliable, and independent of the database.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Testing business logic.</li>
        <li>Testing service and repository classes.</li>
        <li>Preventing regression bugs.</li>
        <li>Supporting CI/CD pipelines.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Unit testing in .NET Core is commonly implemented using xUnit with Moq to test business logic in isolation by mocking external dependencies.
    </div>
    
    
    
    `
  },
  "How do you work with Parallelism and Concurrency in .NET Core / C#?": {
    "answer": `
    
    
    
    <p>
        <strong>Concurrency</strong> is the ability of an application to handle
        multiple tasks at the same time, while <strong>Parallelism</strong> is the
        execution of multiple tasks simultaneously using multiple CPU cores.
    </p>
<table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%;">
    <thead style="background-color: #f2f2f2;">
        <tr>
            <th>Concurrency</th>
            <th>Parallelism</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Multiple tasks make progress during the same period of time.</td>
            <td>Multiple tasks execute at the exact same time.</td>
        </tr>
        <tr>
            <td>Doesn't require multiple CPU cores.</td>
            <td>Usually requires multiple CPU cores.</td>
        </tr>
        <tr>
            <td>Focuses on handling many tasks efficiently.</td>
            <td>Focuses on completing work faster.</td>
        </tr>
    </tbody>
</table>
    <p>
        In .NET Core, <strong>Concurrency</strong> is commonly implemented using
        <code>Task</code>, <code>async/await</code>, and
        <code>Task.WhenAll()</code> for I/O-bound operations, whereas
        <strong>Parallelism</strong> is implemented using
        <code>Parallel.For()</code>, <code>Parallel.ForEach()</code>, or PLINQ
        for CPU-intensive operations.
    </p>

    <p><strong>Key Differences:</strong></p>

    <ul>
        <li><strong>Concurrency</strong> → Best for I/O-bound operations (API calls, Database, File I/O).</li>
        <li><strong>Parallelism</strong> → Best for CPU-bound operations (Image Processing, PDF Generation).</li>
        <li><strong>Concurrency</strong> → Uses <code>async/await</code> and <code>Task.WhenAll()</code>.</li>
        <li><strong>Parallelism</strong> → Uses <code>Parallel.ForEach()</code>.</li>
    </ul>

    <p><strong>Concurrency Example (Calling Multiple APIs):</strong></p>

    <pre><code class="language-csharp">
public async Task CreateOrder()
{
    var paymentTask = PaymentService.ProcessPaymentAsync();

    var inventoryTask = InventoryService.UpdateInventoryAsync();

    var emailTask = EmailService.SendEmailAsync();

    await Task.WhenAll(
        paymentTask,
        inventoryTask,
        emailTask);
}
    </code></pre>

    <p>
        <strong>Explanation:</strong><br>
        Instead of waiting for each API call to finish one by one,
        all three requests execute concurrently. The total execution
        time becomes approximately equal to the longest running task.
    </p>

    <p><strong>Parallelism Example (Processing Images):</strong></p>

    <pre><code class="language-csharp">
Parallel.ForEach(images, image =>
{
    Resize(image);
});
    </code></pre>

    <p>
        <strong>Explanation:</strong><br>
        Each CPU core processes different images simultaneously,
        reducing the total processing time.
    </p>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an e-commerce application, when an order is placed,
        <strong>Payment</strong>, <strong>Inventory</strong> and
        <strong>Email Notification</strong> can execute concurrently using
        <code>Task.WhenAll()</code>. However, if thousands of invoice PDFs
        need to be generated, <code>Parallel.ForEach()</code> is used to
        utilize multiple CPU cores.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li><strong>Concurrency</strong> - Calling multiple REST APIs.</li>
        <li><strong>Concurrency</strong> - Database operations.</li>
        <li><strong>Concurrency</strong> - Azure Blob Storage and Service Bus.</li>
        <li><strong>Parallelism</strong> - Image Processing.</li>
        <li><strong>Parallelism</strong> - PDF Generation.</li>
        <li><strong>Parallelism</strong> - Data Processing and Compression.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Use <code>async/await</code> with <code>Task.WhenAll()</code> for I/O-bound operations such as API and database calls, and use <code>Parallel.ForEach()</code> for CPU-intensive operations such as image or PDF processing.
    </div>
    
    
    
    `
  },
  "What is Health Check in ASP.NET Core?": {
    "answer": `
    
    
    
    <p>
        <strong>Health Checks</strong> in ASP.NET Core are used to monitor the
        health and availability of an application and its dependencies, such as
        databases, APIs, Redis, or Azure services.
    </p>

    <p>
        A health check endpoint allows monitoring tools, load balancers, or
        Kubernetes to verify whether the application is running correctly and
        ready to serve requests.
    </p>

    <p><strong>Common Health Checks:</strong></p>

    <ul>
        <li>SQL Server or Oracle database connectivity.</li>
        <li>Redis Cache availability.</li>
        <li>External API availability.</li>
        <li>Azure Service Bus connectivity.</li>
        <li>Disk space and memory checks.</li>
        <li>Application startup readiness.</li>
    </ul>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        Before routing traffic to an ASP.NET Core application, a load balancer
        or Kubernetes calls the <code>/health</code> endpoint. If the application
        returns <strong>Healthy (HTTP 200)</strong>, traffic is routed to it.
        Otherwise, requests are redirected to another healthy instance.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Health Checks in ASP.NET Core monitor the application's health and its dependencies, allowing monitoring tools to determine whether the application is ready to serve requests.
    </div>
<p><strong>How to Implement</strong></p><ul><li>Step 1: Register Health Checks &nbsp; &nbsp;builder.Services.AddHealthChecks();</li><li>Step 2: Map the Health Endpoint<br>&nbsp; app.MapHealthChecks("/health");</li></ul><p>Now you can access:</p><p>&nbsp; &nbsp; &nbsp; &nbsp; https://localhost:5001/health</p><p>If the application is healthy, it returns:</p>
    
    
    
    `
  },
  "What is AddHttpClient() in ASP.NET Core?": {
    "answer": `
    
    
    
    <p>AddHttpClient() is an extension method used to register IHttpClientFactory with the 
    Dependency Injection container. It enables creating and configuring HttpClient instances
     in a safe and efficient way.
    </p>
    <p>
        <strong>AddHttpClient()</strong> is an extension method used to register
        and configure <code>HttpClient</code> with the built-in Dependency Injection
        container in ASP.NET Core. It is provided by the
        <strong>HttpClientFactory</strong>, which manages the creation and lifetime
        of HttpClient instances.
    </p>

    <p>
        Using <code>AddHttpClient()</code> helps prevent problems such as
        <strong>Socket Exhaustion</strong> and allows centralized configuration,
        logging, resiliency, and retry policies.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Calling external REST APIs.</li>
        <li>Communication between microservices.</li>
        <li>Centralized HttpClient configuration.</li>
        <li>Adding retry and timeout policies using Polly.</li>
        <li>Injecting HttpClient using Dependency Injection.</li>
    </ul>

    <p><strong>Registration:</strong></p>

    <pre><code>
builder.Services.AddHttpClient();
    </code></pre>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        AddHttpClient() registers HttpClientFactory in ASP.NET Core, providing efficient HttpClient management, dependency injection, and preventing socket exhaustion.
    </div>
    
    
    
    `
  },
  "How do you enable Cross-Origin Requests (CORS) in ASP.NET Core?": {
    "answer": `
    
    
    
    <p>
        <strong>Cross-Origin Resource Sharing (CORS)</strong> is a security feature
        that allows a web application hosted on one domain to access resources
        from another domain. By default, browsers block cross-origin requests to
        protect users from unauthorized access.
    </p>

    <p>
        In ASP.NET Core, CORS is enabled by defining a CORS policy using
        <code>AddCors()</code> and applying it in the request pipeline using
        <code>UseCors()</code>.
    </p>

    <p><strong>Implementation Steps:</strong></p>

    <ul>
        <li>Register a CORS policy using <code>AddCors()</code>.</li>
        <li>Specify allowed origins, headers, and HTTP methods.</li>
        <li>Enable the policy using <code>UseCors()</code> in <code>Program.cs</code>.</li>
    </ul>

    <p><strong>Code Example:</strong></p>

    <pre><code class="language-csharp">
// Register CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("MyPolicy", policy =>
    {
        policy.WithOrigins("https://myangularapp.com")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// Enable CORS
app.UseCors("MyPolicy");
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        Suppose an Angular application is hosted on
        <strong>https://myangularapp.com</strong> and the ASP.NET Core Web API is
        hosted on <strong>https://api.company.com</strong>. Without CORS, the browser
        blocks API calls. After enabling CORS, the Angular application can securely
        access the Web API.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Angular or React calling ASP.NET Core APIs.</li>
        <li>Microservices accessed from different domains.</li>
        <li>Mobile applications consuming Web APIs.</li>
        <li>Third-party client integrations.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        CORS enables browsers to allow secure cross-origin requests by defining trusted origins, HTTP methods, and headers.
    </div>
    
    
    
    `
  },
  "How do you handle centralized error logging in ASP.NET Core?": {
    "answer": `
    
    
    
    <p>
        <strong>Centralized Error Logging</strong> is the process of capturing
        unhandled exceptions at a single location instead of writing
        <code>try-catch</code> blocks in every controller or service.
    </p>

    <p>
        In ASP.NET Core, centralized error handling is typically implemented
        using <strong>Global Exception Handling Middleware</strong> along with
        <strong>ILogger</strong> or logging frameworks such as
        <strong>Serilog</strong> or <strong>NLog</strong>.
    </p>

    <p><strong>Key Points:</strong></p>

    <ul>
        <li>Single place to handle all unhandled exceptions.</li>
        <li>Logs detailed error information.</li>
        <li>Returns a consistent error response to clients.</li>
        <li>Avoids duplicate try-catch blocks.</li>
        <li>Improves maintainability and debugging.</li>
    </ul>

    <p><strong>Implementation Example:</strong></p>

    <pre><code class="language-csharp">
// Program.cs

app.UseMiddleware&lt;ExceptionMiddleware&gt;();
    </code></pre>

    <pre><code class="language-csharp">
public class ExceptionMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger&lt;ExceptionMiddleware&gt; _logger;

    public ExceptionMiddleware(
        RequestDelegate next,
        ILogger&lt;ExceptionMiddleware&gt; logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task Invoke(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch(Exception ex)
        {
            _logger.LogError(ex, ex.Message);

            context.Response.StatusCode = 500;

            await context.Response.WriteAsync(
                "An unexpected error occurred.");
        }
    }
}
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        Suppose an Order API throws a SQL exception while saving an order.
        Instead of handling the exception in every controller,
        the Global Exception Middleware catches it, logs the error using
        <strong>ILogger</strong> or <strong>Serilog</strong>, and returns
        a standard HTTP 500 response to the client.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Logging database exceptions.</li>
        <li>Logging API failures.</li>
        <li>Logging unhandled application exceptions.</li>
        <li>Returning standardized error responses.</li>
        <li>Application monitoring and diagnostics.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Centralized error logging in ASP.NET Core is implemented using Global Exception Middleware with ILogger or Serilog to capture, log, and return consistent error responses for all unhandled exceptions.
    </div>
    
    
    
    `
  },
  "How would you design a URL Shortener in ASP.NET Core?": {
    "answer": `
    
    
    
    <p>
        A <strong>URL Shortener</strong> converts a long URL into a short,
        unique URL. When a user accesses the short URL, the application
        looks up the original URL in the database and redirects the user.
    </p>

    <p><strong>Implementation Steps:</strong></p>

    <ul>
        <li>Accept the original long URL.</li>
        <li>Generate a unique short code (e.g., Base62 or GUID).</li>
        <li>Store the mapping in the database.</li>
        <li>Return the shortened URL.</li>
        <li>On request, retrieve the original URL and redirect the user.</li>
    </ul>

    <p><strong>Architecture:</strong></p>

    <pre><code class="language-text">
Client
   │
   ▼
ASP.NET Core API
   │
Generate Short Code
   │
Store Mapping
   │
SQL Server / Redis
   │
Return Short URL
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        A user submits:
        https://www.mycompany.com/products/category/mobile/samsung/s24
        <br><br>
        The API generates:
        <strong>https://myurl.com/aB12Xy</strong>
        <br><br>
        When the user opens the short URL, the API retrieves the original
        URL from the database and returns an HTTP 301 or 302 redirect.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Bit.ly</li>
        <li>TinyURL</li>
        <li>Marketing Campaign Links</li>
        <li>QR Code Generation</li>
        <li>Social Media Links</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        A URL shortener generates a unique short code, stores the mapping between the short and original URL, and redirects users to the original URL when the short link is accessed.
    </div>
    
    
    
    `
  },
  "Thread Safety": {
    "answer": `
    
    
    <strong>Thread safety</strong> means multiple threads can access shared data simultaneously without causing inconsistent or corrupted state.
<p>2. Use lock for critical sections when state must change</p>

<pre><code>public class Example
{
    public void Process()
    {
        // Your code here
    }
}</code></pre>


<strong>Redis Cache</strong>
<p>Redis itself is a separate process — single-threaded for command execution — so individual Redis commands (GET, SET, INCR) are already atomic at the server level. The thread-safety concern is really on the application side: how your app coordinates reads/writes so you don't get stale data or double-processing across threads/instances.</p>
<p>Use SETNX / distributed locks for "only one thread/instance should do this" scenarios</p>

<pre><code>public class Example
{
    public void Process()
    {
        // Your code here
    }
}</code></pre>





<p>Cache-aside pattern with atomic check</p>

<pre><code>public class Example
{
    public void Process()
    {
        // Your code here
    }
}</code></pre>
    
    
    `
  }
};
