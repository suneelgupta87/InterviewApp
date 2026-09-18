window.data.microservices = {
  "Clean Architecture?": {
    "answer": `
    <p>Clean Architecture is a software architecture pattern that separates an application into independent layers with clear responsibilities.</p>
    <p>The main goal is to keep the business logic independent of frameworks, databases, and user interfaces.</p>
    <p>Layers of Clean Architecture:</p>
    <ul>
        <li>Domain Layer - Contains Entities, Business Rules and Interfaces.</li>
        <li>Application Layer - Contains Use Cases, DTOs, Services and Business Logic.</li>
        <li>Infrastructure Layer - Contains Entity Framework Core, Repository Implementations, External APIs and Database access.</li>
        <li>Presentation Layer - ASP.NET Core Web API, Controllers and UI.</li>
    </ul>
    `
  },
  "How do you handle duplicate messages / idempotency / retry failures?": {
    "answer": `
    <p>What to say:</p>
    <p>&quot;Because messages can be delivered more than once, consumers should be idempotent. I usually use a unique message or transaction ID and store processed IDs to prevent duplicate processing.&quot;</p>
    <p>Techniques:</p>
    <p>Unique Message ID</p>
    <p>Idempotency key</p>
    <p>Processed-message table</p>
    <p>Unique database constraint</p>
    <p>Transactional Outbox</p>
    <p>Dead Letter Queue</p>
    `
  },
  "How do you prevent cascading failure?": {
    "answer": `
    <p>A cascading failure happens when one service fails and that failure spreads to other dependent services, eventually bringing down the whole system.</p>
    <p>Example: Payment service fails → Order service fails → Inventory service fails.</p>
    <p>Strategies to Prevent Cascading Failure</p>
    <p>Circuit Breaker Pattern</p>
    <p>Stops calls to a failing service after repeated failures.</p>
    <p>Allows recovery time before retrying.</p>
    <p>Retry with Backoff</p>
    <p>Retry failed requests with increasing delay.</p>
    <p>Prevents overwhelming the failing service.</p>
    <p>Timeouts</p>
    <p>Set strict time limits for service calls.</p>
    <p>Prevents one slow service from blocking others.</p>
    <p>Fallback Mechanism</p>
    <p>Provide default or cached responses when a service is unavailable.</p>
    <p>Bulkhead Isolation</p>
    <p>Isolate resources (threads, memory) per service.</p>
    <p>Prevents one service from consuming all resources.</p>
    <p>Load Shedding</p>
    <p>Drop lowpriority requests when system is overloaded.</p>
    <p>Health Checks &amp; Monitoring</p>
    <p>Detect failing services early.</p>
    <p>Restart or reroute traffic automatically.</p>
    `
  },
  "Describe your project architecture?": {
    "answer": `
    <ul>
        <li>Architecture Style</li>
    </ul>
    <p>&quot;We are following a Clean Architecture / Layered Architecture approach with clear separation of concerns.&quot;</p>
    <p>Mention if it&#x27;s Monolithic or Microservices based.</p>
    <ul>
        <li>Layers</li>
    </ul>
    <p>Presentation Layer → ASP.NET Core Web API / Angular / React for UI.</p>
    <p>Application Layer → Business logic, use cases, DTOs.</p>
    <p>Domain Layer → Entities, value objects, core rules.</p>
    <p>Infrastructure Layer → Database (SQL Server/PostgreSQL), external services, logging.</p>
    <ul>
        <li>Database & Data Access</li>
    </ul>
    <p>Using Entity Framework Core for ORM.</p>
    <p>In performancecritical scenarios, fallback to ADO.NET for bulk operations.</p>
    <ul>
        <li>Integration</li>
    </ul>
    <p>REST APIs for communication.</p>
    <p>External services integrated via HTTP clients or gRPC.</p>
    <ul>
        <li>Security</li>
    </ul>
    <p>Implemented JWT Authentication and Rolebased Authorization.</p>
    <p>Applied CORS policies for safe crossorigin requests.</p>
    <ul>
        <li>DevOps & Deployment</li>
    </ul>
    <p>CI/CD pipelines with Azure DevOps / GitHub Actions.</p>
    <p>Containerized with Docker, orchestrated via Kubernetes.</p>
    <ul>
        <li>Monitoring & Health Checks</li>
    </ul>
    <p>Implemented Health Checks for DB, cache, and external APIs.</p>
    <p>Logging with Serilog / ELK stack.</p>
    <ul>
        <li>Scalability</li>
    </ul>
    <p>Load balancer distributes traffic across multiple instances.</p>
    <p>Microservices allow independent scaling.</p>
    `
  },
  "What is difference between Monolithic and Micro services architecture?": {
    "answer": `
    <table class='table table-bordered'><tr><th>Aspect</th><th>Monolithic Architecture</th><th>Microservices Architecture</th></tr><tr><td>Structure</td><td>Single, large codebase (all modules tightly coupled).</td><td>Application split into small, independent services.</td></tr><tr><td>Deployment</td><td>Entire app deployed as one unit.</td><td>Each service deployed independently.</td></tr><tr><td>Scalability</td><td>Hard to scale specific modules; must scale whole app.</td><td>Easy to scale individual services based on demand.</td></tr><tr><td>Technology Stack</td><td>Usually one stack for the whole app.</td><td>Different services can use different stacks.</td></tr><tr><td>Fault Isolation</td><td>One bug can crash the whole system.</td><td>Failure in one service doesn&#x27;t break others.</td></tr><tr><td>Development Speed</td><td>Slows down as app grows (tight coupling).</td><td>Faster development with independent teams.</td></tr><tr><td>Maintenance</td><td>Difficult to maintain large codebase.</td><td>Easier to maintain smaller, focused services.</td></tr></table>
    `
  },
  "How does micro services communicate with each other?": {
    "answer": `
    <p>Microservices Communication</p>
    <p>Microservices need to talk to each other to complete business workflows. Communication happens in two main ways:</p>
    <p>Synchronous Communication</p>
    <p>Direct request/response.</p>
    <p>Common protocols: HTTP/REST, gRPC.</p>
    <p>Example: Order service calls Payment service via REST API.</p>
    <p>✅ Simple, immediate response.</p>
    <p>❌ Can cause tight coupling and latency issues.</p>
    <p>Asynchronous Communication</p>
    <p>Messagebased, no immediate response.</p>
    <p>Common tools: Message Queues (RabbitMQ, Azure Service Bus, Kafka).</p>
    <p>Example: Order service publishes an event → Inventory service consumes it.</p>
    <p>✅ Loose coupling, scalable, resilient.</p>
    <p>❌ More complex to design and debug.</p>
    <p>Common Communication Patterns</p>
    <p>REST APIs → Simple, widely used.</p>
    <p>gRPC → Highperformance, strongly typed contracts.</p>
    <p>Message Brokers → Eventdriven, scalable.</p>
    <p>Service Discovery → Helps services find each other dynamically.</p>
    <p>API Gateway → Central entry point, handles routing, security, throttling</p>
    <p>ORDER service</p>
    <table class='table table-bordered'><tr><th>var sender = serviceBusClient.CreateSender(&quot;order-events&quot;);</th></tr><tr><td></td></tr><tr><td>var message = new ServiceBusMessage(</td></tr><tr><td>BinaryData.FromObjectAsJson(new</td></tr><tr><td>{</td></tr><tr><td>OrderId = 1001,</td></tr><tr><td>CustomerId = 5001,</td></tr><tr><td>EventType = &quot;OrderCreated&quot;</td></tr><tr><td>}));</td></tr></table>
    <p>OrderConsumerService-</p>
    <pre><code>using Azure.Messaging.ServiceBus;</code></pre>
    <pre><code>namespace DemoDockerAPI</code></pre>
    <pre><code>{</code></pre>
    <pre><code>public class OrderCreatedConsumer : BackgroundService</code></pre>
    <pre><code>{</code></pre>
    <pre><code>private readonly ServiceBusProcessor _processor;</code></pre>
    <pre><code>public OrderCreatedConsumer(ServiceBusClient client)</code></pre>
    <pre><code>{</code></pre>
    <pre><code>_processor = client.CreateProcessor(</code></pre>
    <pre><code>&quot;order-events&quot;,</code></pre>
    <pre><code>&quot;notification-subscription&quot;);</code></pre>
    <pre><code>}</code></pre>
    <pre><code>protected override async Task ExecuteAsync(</code></pre>
    <pre><code>CancellationToken stoppingToken)</code></pre>
    <pre><code>{</code></pre>
    <pre><code>_processor.ProcessMessageAsync += ProcessMessageAsync;</code></pre>
    <pre><code>_processor.ProcessErrorAsync += ProcessErrorAsync;</code></pre>
    <pre><code>await _processor.StartProcessingAsync(stoppingToken);</code></pre>
    <pre><code>}</code></pre>
    <pre><code>private async Task ProcessMessageAsync(</code></pre>
    <pre><code>ProcessMessageEventArgs args)</code></pre>
    <pre><code>{</code></pre>
    <pre><code>var message = args.Message;</code></pre>
    <pre><code>var order =</code></pre>
    <pre><code>message.Body.ToObjectFromJson&lt;OrderCreatedEvent&gt;();</code></pre>
    <pre><code>// Business logic</code></pre>
    <pre><code>await SendNotification(order);</code></pre>
    <pre><code>// Message successfully processed</code></pre>
    <pre><code>await args.CompleteMessageAsync(message);</code></pre>
    <pre><code>}</code></pre>
    <pre><code>private Task ProcessErrorAsync(</code></pre>
    <pre><code>ProcessErrorEventArgs args)</code></pre>
    <pre><code>{</code></pre>
    <pre><code>Console.WriteLine(</code></pre>
    <pre><code>$&quot;Service Bus Error: {args.Exception}&quot;);</code></pre>
    <pre><code>return Task.CompletedTask;</code></pre>
    <pre><code>}</code></pre>
    <pre><code>private async Task SendNotification(</code></pre>
    <pre><code>OrderCreatedEvent order)</code></pre>
    <pre><code>{</code></pre>
    <pre><code>Console.WriteLine(</code></pre>
    <pre><code>$&quot;Sending notification for Order {order.OrderId}&quot;);</code></pre>
    <pre><code>await Task.CompletedTask;</code></pre>
    <pre><code>}</code></pre>
    <pre><code>}</code></pre>
    <pre><code>}</code></pre>
    `
  },
  "When an order fails in Microservices, how to revert/rollback database changes?": {
    "answer": `
    <p>Detailed interview answer and explanation for <strong>When an order fails in Microservices, how to revert/rollback database changes?</strong>.</p>
    `
  },
  "What is Saga Design pattern?": {
    "answer": `
    <p>Saga Design Pattern</p>
    <p>Saga Pattern is used in microservices architecture to manage distributed transactions.</p>
    <p>Instead of one big transaction across services, it breaks the workflow into smaller local transactions.</p>
    <p>If a step fails, it triggers a compensating action to undo previous steps, ensuring eventual consistency.</p>
    <p>Types of Saga</p>
    <p>Choreography Saga</p>
    <p>Eventdriven.</p>
    <p>Each service publishes events and other services react.</p>
    <p>Simple, decentralized, but harder to manage complex flows.</p>
    <p>Orchestration Saga</p>
    <p>Central Saga Orchestrator coordinates the sequence.</p>
    <p>Easier to manage complex workflows, but adds dependency on orchestrator.</p>
    `
  },
  "If my One service (API) getting failed again and again then how to handle it?": {
    "answer": `
    <p>  Monitoring &amp; Logging</p>
    <p>Enable detailed logs (Serilog, Application Insights, ELK).</p>
    <p>Track error frequency, stack traces, and failure points.</p>
    <p>  Retry Policy</p>
    <p>Use libraries like Polly to automatically retry failed calls.</p>
    <p>Example: Retry 3 times with exponential backoff.</p>
    <p>  Circuit Breaker Pattern</p>
    <p>Temporarily stop calling the failing service to prevent cascading failures.</p>
    <p>After a cooldown, try again.</p>
    <p>  Fallback Mechanism</p>
    <p>Provide an alternate response (cached data, default value, or another service).</p>
    <p>  Health Checks</p>
    <p>Implement /health endpoints to detect unhealthy services early.</p>
    <p>Use Kubernetes or Azure Service Fabric to restart failing pods/services.</p>
    <p>  Isolation &amp; Resilience</p>
    <p>Deploy services independently so one failure doesn&#x27;t crash the whole system.</p>
    <p>Use bulkhead isolation to limit resource impact.</p>
    <p>  Root Cause Analysis</p>
    <p>Check for database bottlenecks, network latency, or external dependency issues.</p>
    <p>Fix underlying problem instead of just masking it.</p>
    `
  },
  "What happened if one of the subscriber is down?": {
    "answer": `
    <p>  Message Broker Responsibility</p>
    <p>In pubsub systems (like Kafka, RabbitMQ, Azure Service Bus), the broker ensures delivery.</p>
    <p>If a subscriber is down, the broker holds the message until the subscriber comes back online (depending on configuration).</p>
    <p>  Durable Queues</p>
    <p>Messages are persisted in the queue/topic.</p>
    <p>Once the subscriber reconnects, it can consume pending messages.</p>
    <p>  Dead Letter Queue</p>
    <p>If a subscriber fails repeatedly or cannot process a message, the broker may move it to a DLQ for later analysis.</p>
    <p>  Retry &amp; Backoff</p>
    <p>Subscribers often implement retry logic with exponential backoff.</p>
    <p>Prevents overwhelming the system when a service is temporarily unavailable.</p>
    <p>  High Availability</p>
    <p>In critical systems, multiple subscribers or replicas are used.</p>
    <p>If one subscriber is down, others can continue processing.</p>
    `
  },
  "What is Dead Letter Queue?": {
    "answer": `
    <p>What is Dead Letter Queue?</p>
    <p>A Dead Letter Queue is a special queue where messages that cannot be delivered or processed are sent.</p>
    <p>Reasons a message goes to DLQ:</p>
    <p>Exceeded retries → Message failed multiple times.</p>
    <p>Invalid format → Schema mismatch or corruption.</p>
    <p>Expired message → TTL (TimetoLive) exceeded.</p>
    <p>Authorization/processing errors → Consumer couldn&#x27;t handle the message.</p>
    <p>⚙️ Process to Move Message from DLQ to Main Queue</p>
    <p>Read messages from DLQ</p>
    <p>Use Service Bus Explorer, Azure Portal, or SDK (e.g., ServiceBusReceiver).</p>
    <p>Inspect and fix</p>
    <p>Check why the message failed (bad payload, missing dependency, etc.).</p>
    <p>Correct the issue before resubmitting.</p>
    <p>Resubmit to main queue</p>
    <p>Use code or tools to send the message back to the original queue.</p>
    `
  },
  "How do you handle timeout in micro services. Inside a request, you are calling multiple serv...": {
    "answer": `
    <p>When a request depends on multiple services, a single failure can block the whole workflow. To handle this:</p>
    <p>Timeouts</p>
    <p>Set strict time limits for service calls (e.g., 2-5 seconds).</p>
    <p>Prevents one slow service from blocking the entire request.</p>
    <p>Retry with Backoff</p>
    <p>Retry transient failures with exponential delay.</p>
    <p>Avoids overwhelming the failing service.</p>
    <p>Circuit Breaker Pattern</p>
    <p>Stop calling a failing service after repeated timeouts.</p>
    <p>Allows recovery before retrying.</p>
    <p>Fallback Mechanism</p>
    <p>Return cached/default data if a service is unavailable.</p>
    <p>Example: If recommendation service is down, show popular products instead.</p>
    <p>Parallel + Independent Calls</p>
    <p>Call services asynchronously in parallel.</p>
    <pre><code>If one fails, return partial results instead of blocking everything.</code></pre>
    <p>Bulkhead Isolation</p>
    <p>Allocate separate resources (threads, memory) per service.</p>
    <p>Prevents one timeout from consuming all resources.</p>
    <p>API Gateway Timeout Policy</p>
    <p>Configure gateway to enforce global timeout rules.</p>
    <p>Ensures client gets a response even if one service hangs.</p>
    <table class='table table-bordered'><tr><th>builder.Services.AddHttpClient(&quot;InventoryService&quot;)</th></tr><tr><td>.AddTransientHttpErrorPolicy(policy =&gt;</td></tr><tr><td>policy.WaitAndRetryAsync(3, retryAttempt =&gt;</td></tr><tr><td>TimeSpan.FromSeconds(Math.Pow(2, retryAttempt))))</td></tr><tr><td>.AddPolicyHandler(Policy.TimeoutAsync&lt;HttpResponseMessage&gt;(TimeSpan.FromSeconds(5)))</td></tr><tr><td>.AddPolicyHandler(Policy.CircuitBreakerAsync&lt;HttpResponseMessage&gt;(</td></tr><tr><td>handledEventsAllowedBeforeBreaking: 2,</td></tr><tr><td>durationOfBreak: TimeSpan.FromSeconds(30)));</td></tr></table>
    `
  },
  "What is CQRS design pattern? In which scenario you have used this?": {
    "answer": `
    <p>CQRS (Command Query Responsibility Segregation) is a design pattern that separates read and write operations in an application.</p>
    <p>Instead of one model handling both, we can organize models in two way-</p>
    <p>Command Model → Handles writes (create, update, delete).</p>
    <p>Query Model → Handles reads (fetch data).</p>
    <p>⚙️ Why Use CQRS?</p>
    <p>Performance → Read and write workloads can be optimized separately.</p>
    <p>Scalability → Queries can scale independently of commands.</p>
    <p>Flexibility → Different data models for reads vs writes.</p>
    <p>Maintainability → Clear separation of concerns.</p>
    <p>Event Sourcing Often combined with CQRS for audit trails and replaying history.</p>
    `
  },
  "How do you maintain data consistency / eventual consistency?": {
    "answer": `
    <p>What to say:</p>
    <p>&quot;In Microservices, each service may own its data, so maintaining strong consistency across services can be difficult. We commonly use eventual consistency with events, Saga and reliable messaging.&quot;</p>
    `
  },
  "Difference between Saga and CQRS?": {
    "answer": `
    <table class='table table-bordered'><tr><th>Aspect</th><th>Saga Pattern</th><th>CQRS Pattern</th></tr><tr><td>Purpose</td><td>Manages distributed transactions across multiple microservices.</td><td>Separates read and write operations into different models.</td></tr><tr><td>Focus</td><td>Ensures eventual consistency using local transactions + compensating actions.</td><td>Improves scalability and performance by optimizing queries and commands separately.</td></tr><tr><td>Implementation</td><td>Two approaches: Choreography (eventdriven) and Orchestration (central coordinator).</td><td>Two models: Command Model for writes, Query Model for reads.</td></tr><tr><td>Use Case</td><td>Ecommerce order workflow (Order → Payment → Inventory → Shipping).</td><td>Large systems with heavy read/write imbalance (e.g., reporting dashboards vs transactional updates).</td></tr><tr><td>Consistency</td><td>Provides eventual consistency across services.</td><td>Provides clear separation of concerns but consistency depends on implementation (often paired with Event Sourcing).</td></tr><tr><td>Problem Solved</td><td>Distributed transaction management without 2PC.</td><td>Performance, scalability, and maintainability of read/write operations.</td></tr></table>
    `
  },
  "DDD - Domain-Driven Design": {
    "answer": `
    <p>Domain-Driven Design is an approach to software design where the application is built around the business domain and business rules rather than the database or UI.</p>
    <p>DDD stands for Domain-Driven Design. It focuses on modeling the software around business requirements. Instead of designing the application around database tables, we identify business entities, business rules, and workflows. This makes the application easier to maintain, test, and extend.</p>
    <p>Building Blocks of DDD</p>
    <ul>
        <li>Entity</li>
    </ul>
    <p>Has a unique identity.</p>
    <p>Customer , Product</p>
    <p>If Customer name changes but It&#x27;s Id remains same.</p>
    <p>Even if data changes, the identity remains the same.</p>
    <ul>
        <li>Value Object</li>
        <li>Has no identity. - Address , Email</li>
        <li>If an address changes, you usually replace it with a new value object.</li>
        <li>Aggregate</li>
        <li>A group of related entities treated as a single unit.</li>
        <li>Order (it is aggregate items and every things can access through it)</li>
        <li>├── Order Items</li>
        <li>├── Payment</li>
        <li>└── Shipping Address</li>
        <li>Repository</li>
        <li>Provides access to data.</li>
        <li>Domain Service</li>
        <li>Contains business logic that doesn't naturally belong to a single entity.</li>
        <li>Domain Events</li>
        <li>Something important happened.</li>
        <li>Order Created</li>
        <li>Payment Completed</li>
        <li>Invoice Generated</li>
        <li>DDD Layers</li>
        <li>Presentation Layer</li>
        <li>↓</li>
        <li>Application Layer</li>
        <li>↓</li>
    </ul>
    <p>Domain Layer (  Entities   Value Objects   Aggregates   Business Rules)</p>
    <ul>
        <li>↓</li>
        <li>Infrastructure Layer</li>
    </ul>
    `
  },
  "Event-Driven Architecture (EDA)": {
    "answer": `
    <p>EDA is an architectural style where components communicate by producing and consuming events instead of directly calling each other.</p>
    <p>Order Service</p>
    <p>Publishes</p>
    <p>OrderPlaced Event</p>
    <p>│</p>
    <p>▼</p>
    <p>Message Broker</p>
    <p>│</p>
    <p>┌──────┼────────┐</p>
    <p>▼      ▼        ▼</p>
    <p>Payment Inventory Email</p>
    <p>Service  Service Service</p>
    `
  },
  "Test-Driven Development (TDD)": {
    "answer": `
    <p>TDD is a development methodology where you write automated tests before writing the actual application code.</p>
    `
  },
  "What are Microservices? Explain Microservices Architecture.": {
    "answer": `
    <p>What to say:</p>
    <p>&quot;Microservices is an architectural style where a large application is divided into small, independent services. Each service focuses on a specific business capability and can be developed, deployed and scaled independently.&quot;</p>
    <p>Key points:</p>
    <p>Small, independent services</p>
    <p>Each service handles one business capability</p>
    <p>Each service can have its own database</p>
    <p>Services communicate through APIs or messaging</p>
    <p>Independent deployment and scaling</p>
    <p>Failure of one service should not bring down the entire application</p>
    `
  },
  "How do Microservices communicate with each other?": {
    "answer": `
    <p>What to say:</p>
    <p>&quot;Microservices generally communicate using synchronous protocols like REST/gRPC or asynchronous messaging using a message broker such as Azure Service Bus.&quot;</p>
    <p>Key points:</p>
    <p>Synchronous: REST API, gRPC</p>
    <p>Asynchronous: Message Queue/Event Bus</p>
    <p>REST is useful when immediate response is required</p>
    <p>Messaging is useful for decoupling and background processing</p>
    <p>If I need an immediate response, I prefer synchronous communication. If the operation can happen in the background, I prefer asynchronous communication.</p>
    <p>Synchronous</p>
    <p>Caller waits for response</p>
    <p>Usually REST/gRPC</p>
    <p>Simple to implement</p>
    <p>Creates runtime dependency</p>
    <p>Useful when immediate response is required</p>
    <p>Asynchronous</p>
    <p>Caller sends message and continues</p>
    <p>Uses Service Bus, RabbitMQ, Kafka etc.</p>
    <p>Loose coupling</p>
    <p>Better for background processing</p>
    <p>More resilient to temporary service failures</p>
    `
  },
  "What is an API Gateway?": {
    "answer": `
    <p>
        An <strong>API Gateway</strong> is a single entry point for all client
        requests in a <strong>Microservices Architecture</strong>. Instead of
        clients communicating directly with multiple microservices, they send
        requests to the API Gateway, which routes the requests to the appropriate
        service.
    </p>

    <p>
        The API Gateway can also handle common cross-cutting concerns such as
        authentication, authorization, routing, load balancing, rate limiting,
        caching, logging, and request aggregation.
    </p>

    <p><strong>Architecture Flow</strong></p>

    <pre><code class="language-text">
            Client
              │
              ▼
        +-------------+
        | API Gateway |
        +-------------+
         │     │     │
         ▼     ▼     ▼
   User Service
   Order Service
   Payment Service
         │
         ▼
      Databases
    </code></pre>

    <p><strong>Responsibilities of an API Gateway</strong></p>

    <ul>
        <li>Routes requests to the appropriate microservice.</li>
        <li>Performs authentication and authorization.</li>
        <li>Implements rate limiting and throttling.</li>
        <li>Performs load balancing.</li>
        <li>Aggregates responses from multiple services.</li>
        <li>Logs requests and responses.</li>
        <li>Caches frequently requested data.</li>
        <li>Transforms requests and responses if required.</li>
    </ul>

    <p><strong>Benefits</strong></p>

    <ul>
        <li>Single entry point for clients.</li>
        <li>Hides internal microservice implementation.</li>
        <li>Reduces client complexity.</li>
        <li>Centralizes security and monitoring.</li>
        <li>Improves scalability and maintainability.</li>
    </ul>

    <p><strong>Common API Gateway Technologies</strong></p>

    <ul>
        <li>Ocelot (.NET)</li>
        <li>YARP (Yet Another Reverse Proxy)</li>
        <li>Azure API Management</li>
        <li>NGINX</li>
        <li>Kong</li>
        <li>AWS API Gateway</li>
    </ul>

    <p><strong>Real-Time Example</strong></p>

    <p>
        In an e-commerce application, when a user opens the dashboard,
        the API Gateway receives the request and internally calls the
        User Service, Order Service, and Payment Service. It combines
        the responses into a single response and returns it to the client,
        reducing multiple client-side API calls.
    </p>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        An API Gateway is the single entry point for client requests in a
        microservices architecture. It routes requests to the appropriate
        services while handling authentication, routing, load balancing,
        caching, logging, and request aggregation.
    </div>
    `
  },
  "What is Service Discovery in Microservices?": {
    "answer": `
    <p>
         <strong>Service Discovery</strong>  is a mechanism that enables one microservice to find the network location (IP address and port) of another microservice dynamically.
</br>
Instead of hardcoding URLs, services register themselves with a Service Registry, and clients query the registry to locate the required service.
    </p>

    <p>
        In a microservices architecture, service instances can be created,
        removed, or scaled dynamically. Service Discovery maintains a registry
        of available service instances and provides the correct endpoint to
        requesting services.
    </p>

    <p><strong>How It Works:</strong></p>

    <ul>
        <li>A service starts and registers itself with a Service Registry.</li>
        <li>The registry stores the service name and network address.</li>
        <li>When another service needs to communicate, it queries the registry.</li>
        <li>The registry returns the available service instance.</li>
        <li>The requesting service communicates with the discovered endpoint.</li>
    </ul>

    <p><strong>Architecture:</strong></p>

    <pre><code class="language-text">
                Service Registry
          (Consul / Eureka / Kubernetes)

                   ▲
          Register │ Lookup
                   │
    ┌──────────────┼──────────────┐
    ▼              ▼              ▼
Order Service  Payment Service  Inventory Service
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        Suppose three instances of the Payment Service are running.
        Instead of hardcoding an IP address, the Order Service requests
        the Payment Service endpoint from the Service Registry. The registry
        returns one of the available instances, allowing communication even
        when services are scaled or restarted.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Kubernetes.</li>
        <li>Azure Kubernetes Service (AKS).</li>
        <li>Docker Swarm.</li>
        <li>Consul.</li>
        <li>Netflix Eureka.</li>
        <li>Large-scale Microservices.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Service Discovery allows microservices to dynamically locate each other through a service registry instead of using hardcoded IP addresses or URLs.
    </div>
    `
  },
  "Explain Circuit Breaker Pattern in Microservices": {
    "answer": `
    <p>
        The <strong>Circuit Breaker Pattern</strong> is a resilience pattern
        used in microservices to prevent repeated requests to a failing service.
        Instead of continuously calling an unavailable service, the circuit
        breaker temporarily stops requests, allowing the service time to recover.
    </p>

    <p><strong>Circuit Breaker States:</strong></p>

    <ul>
        <li><strong>Closed</strong> - Requests are allowed to reach the service.</li>
        <li><strong>Open</strong> - Requests are blocked after repeated failures.</li>
        <li><strong>Half-Open</strong> - A limited number of requests are allowed to test if the service has recovered.</li>
    </ul>

    <p><strong>Implementation Example:</strong></p>

    <pre><code class="language-csharp">
builder.Services.AddHttpClient("PaymentAPI")
    .AddPolicyHandler(
        Policy
            .Handle&lt;Exception&gt;()
            .CircuitBreakerAsync(
                handledEventsAllowedBeforeBreaking: 3,
                durationOfBreak: TimeSpan.FromSeconds(30)));
    </code></pre>

    <p><strong>Architecture:</strong></p>

    <pre><code class="language-text">
Order Service
      │
      ▼
Circuit Breaker
      │
      ▼
Payment Service
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an e-commerce application, the Order Service calls the Payment
        Service. If the Payment Service fails three consecutive times, the
        Circuit Breaker opens and immediately rejects further requests for
        30 seconds. After that period, it enters the Half-Open state and
        allows a test request. If the request succeeds, the circuit closes;
        otherwise, it opens again.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Payment Gateway integration.</li>
        <li>External REST APIs.</li>
        <li>Microservice-to-Microservice communication.</li>
        <li>Cloud applications.</li>
        <li>High-traffic distributed systems.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        A Circuit Breaker prevents cascading failures by temporarily stopping requests to an unhealthy service and automatically retrying after a recovery period.
    </div>
    `
  },
  "Inventory has been deducted but Payment fails. What will you do?": {
    "answer": `
    <p>
        In a Microservices architecture, a single database transaction cannot
        span multiple services. If inventory is deducted successfully but the
        payment fails, we cannot simply roll back the inventory using a SQL
        transaction because each service owns its own database.
    </p>

    <p>
        The recommended solution is to use the
        <strong>Saga Pattern</strong> with a
        <strong>Compensating Transaction</strong>.
    </p>

    <p><strong>Flow:</strong></p>

    <pre><code class="language-text">
Customer Places Order
        │
        ▼
Order Service
        │
        ▼
Inventory Service
(Deduct Stock)
        │
        ▼
Payment Service
        │
        ├── Success
        │      │
        │      ▼
        │ Notification Service
        │
        └── Failed
               │
               ▼
Publish InventoryRestore Event
               │
               ▼
Inventory Service
(Add Stock Back)
               │
               ▼
Order Status = Cancelled
    </code></pre>

    <p><strong>Compensating Transaction Example:</strong></p>

    <pre><code class="language-csharp">
// Payment Failed

await _serviceBus.PublishAsync(
    new InventoryRestoreEvent
    {
        ProductId = productId,
        Quantity = quantity
    });
    </code></pre>

    <p><strong>Inventory Service</strong></p>

    <pre><code class="language-csharp">
public async Task Handle(InventoryRestoreEvent message)
{
    inventory.Quantity += message.Quantity;

    await _repository.SaveAsync(inventory);
}
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an e-commerce application, if stock is reserved but the customer's
        payment is declined, the Payment Service publishes an
        InventoryRestore event. The Inventory Service consumes the event,
        restores the stock, and the Order Service marks the order as
        Cancelled. This keeps all services eventually consistent.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        I would use the Saga Pattern with compensating transactions. If payment
        fails after inventory deduction, the Payment Service publishes an
        InventoryRestore event, the Inventory Service restores the stock, and
        the Order Service updates the order status to Cancelled, ensuring
        eventual consistency.
    </div>
    `
  },
  "What is CQRS?": {
    "answer": `
    <p>
        <strong>CQRS (Command Query Responsibility Segregation)</strong> is a
        design pattern that separates the read and write operations of a system
        into different models. The main idea is to use one model for updating
        data (commands) and another model for reading data (queries).
    </p>

    <p><strong>How It Works:</strong></p>

    <ul>
        <li><strong>Command Model:</strong> Handles all write operations, such as creating, updating, or deleting data.</li>
        <li><strong>Query Model:</strong> Handles all read operations, optimized for retrieving data.</li>
    </ul>

    <p><strong>Architecture:</strong></p>

    <pre><code class="language-text">
          +-------------------+
          |   Command Model   |
          +-------------------+
          | Create / Update   |
          | Delete          |
          +-------------------+
                  │
                  ▼
          +-------------------+
          |   Query Model     |
          +-------------------+
          | Read Operations   |
          +-------------------+
    </code></pre>

    <p><strong>Benefits:</strong></p>

    <ul>
        <li>Improved performance and scalability by optimizing read and write models separately.</li>
        <li>Clear separation of concerns, making the system easier to maintain.</li>
        <li>Supports complex business logic in the command model without affecting read performance.</li>
        <li>Enables event sourcing and eventual consistency.</li>
    </ul>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an e-commerce application, the Order Service can use a command model to handle order creation and updates, while a separate query model can be used to retrieve order details for display in the user interface. This allows for optimized read performance without impacting the write operations.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        CQRS is a design pattern that separates read and write operations into different models, allowing for optimized performance, scalability, and clear separation of concerns.
    </div>
    `
  },
  "What is Event-Driven Architecture?": {
    "answer": `
    <p>
    Event-Driven Architecture is an architectural pattern in which services communicate 
    through events instead of direct API calls.<br> Whenever an important action happens,
     such as an order being created or a payment being completed, the service publishes
      an event to a message broker. <br>Other interested services subscribe to that event 
      and perform their own tasks independently. <br>
    This makes the system loosely coupled, scalable, resilient, and easier to maintain.
    </p>
    `
  },
  "What is Domain-Driven Design?": {
    "answer": `
    Domain-Driven Design (DDD) is an approach to designing software based on the business domain requirements.<br>
    It divides the application into different domains or bounded contexts, such as Order, Payment, Customer, and Inventory.<br>
     Each domain contains its own business logic and models, making the application easier to maintain, scale, and understand.<br>
      DDD is commonly used in large enterprise and microservices applications where business logic is complex.
    `
  }
};
