window.data.csharp = {
  "Can we create private constructor? How to initialize it.": {
    "answer": `
    
    
    
    <p>Yes, C# allows us to create a private constructor. A private constructor prevents object creation from outside the class. The object can only be created from within the same class, usually through a static method or static property. It is commonly used in the Singleton Design Pattern and Utility classes.</p>
    <p>The class itself creates the object through a static method or static property.</p>
    <pre><code>public class Logger{    private static Logger _instance;    private Logger()    {    }public static Logger GetInstance()    {        if (_instance == null)            _instance = new Logger();        return _instance;    }}</code></pre>
    
    
    
    `
  },
  "What is Pass by value and pass by reference?": {
    "answer": `
    
    
    
    <p>Pass by Value means a copy of the variable is passed to the method. Any changes made inside the method do not affect the original variable. Pass by Reference means the memory reference of the variable is passed, so changes inside the method are reflected in the original variable.</p>
    
    
    
    `
  },
  "What is ref and out in C#?": {
    "answer": `
    
    
    
    <p>Difference</p>
    <table class='table table-bordered'><tr><th>ref</th><th>out</th></tr><tr><td>Variable must be initialized</td><td>Variable need not be initialized</td></tr><tr><td>Method may or may not modify value</td><td>Method must assign value</td></tr><tr><td>Used for updating existing values</td><td>Used for returning additional values</td></tr></table>
    
    
    
    `
  },
  "What is Dependency injection?": {
    "answer": `
    
    
    
    <p>Dependency Injection (DI) is a design pattern in which the required dependencies of a class are provided from the outside instead of the class creating them itself.</p>
    <p>It helps achieve loose coupling, improves testability, and makes the application easier to maintain.</p>
    <p>In ASP.NET Core, the built-in IoC container manages object creation and dependency injection.</p>
    <p>Property Injection</p>
    <p>Definition Dependencies are assigned via public properties instead of the constructor.</p>
    <p>When to use:</p>
    <p>Dependency is optional (not always required).</p>
    <p>Dependency may be set later after object creation.</p>
    <p>Useful in scenarios like plugins, configuration, or test doubles where you want flexibility.</p>
    <p>Drawback:</p>
    <p>Object may be in an invalid state until the property is set.</p>
    <p>Less explicit than constructor injection.</p>
    <table class='table table-bordered'><tr><th>public class OrderService</th></tr><tr><td>{</td></tr><tr><td>public IAuditLogger? Logger { get; set; }  // Property Injection</td></tr><tr><td></td></tr><tr><td>public void CreateOrder()</td></tr><tr><td>{</td></tr><tr><td>Logger?.Log(&quot;Report generated&quot;); // Optional dependency</td></tr><tr><td>}</td></tr><tr><td>}</td></tr><tr><td></td></tr></table>
    <pre><code>Public interface IAuditLogger{{   public void Log(string orderid);}public class AuditLogger : IAuditLogger{public void Log(string orderid){  //write audit logic here }}builder.Services.AddScoped&lt;IAuditLogger, AuditLogger&gt;(); builder.Services.AddScoped&lt;OrderService&gt;();Controller :</code></pre>
    <table class='table table-bordered'><tr><th>public class OrderController : ControllerBase</th></tr><tr><td>{</td></tr><tr><td>private readonly OrderService _orderService;</td></tr><tr><td>private readonly IOrderLogger _logger;</td></tr><tr><td></td></tr><tr><td>public OrderController(</td></tr><tr><td>OrderService orderService,</td></tr><tr><td>IOrderLogger logger)</td></tr><tr><td>{</td></tr><tr><td>_orderService = orderService;</td></tr><tr><td>_logger = logger;</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>public IActionResult Create()</td></tr><tr><td>{</td></tr><tr><td>_orderService.Logger = _logger;</td></tr><tr><td></td></tr><tr><td>_orderService.CreateOrder();</td></tr><tr><td></td></tr><tr><td>return Ok();</td></tr><tr><td>}</td></tr><tr><td>}</td></tr></table>
    <p>Method Injection</p>
    <p>Definition Dependencies are passed directly into a method as parameters.</p>
    <p>When to use:</p>
    <p>Dependency is needed only for one specific operation, not for the entire lifetime of the object.</p>
    <p>Keeps the class lightweight by avoiding unnecessary dependencies.</p>
    <p>Common in utility methods, validation, or temporary services.</p>
    <p>Drawback:</p>
    <p>Can lead to long parameter lists if overused.</p>
    <p>Less reusable if the same dependency is needed across multiple methods.</p>
    <table class='table table-bordered'><tr><th>public class OrderService</th></tr><tr><td>{</td></tr><tr><td>public void CreateOrder(Order order, IAuditLogger logger) // Method Injection</td></tr><tr><td>{</td></tr><tr><td>logger.Log(&quot;Processing order: &quot; + order.Id);</td></tr><tr><td>// Payment logic...</td></tr><tr><td>}</td></tr><tr><td>}</td></tr></table>
    <table class='table table-bordered'><tr><th>public class OrderController : ControllerBase</th></tr><tr><td>{</td></tr><tr><td>private readonly OrderService _orderService;</td></tr><tr><td>private readonly IOrderLogger _logger;</td></tr><tr><td></td></tr><tr><td>public OrderController(</td></tr><tr><td>OrderService orderService,</td></tr><tr><td>IOrderLogger logger)</td></tr><tr><td>{</td></tr><tr><td>_orderService = orderService;</td></tr><tr><td>_logger = logger;</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>public IActionResult Create()</td></tr><tr><td>{</td></tr><tr><td>_orderService.CreateOrder(ordered,_logger);</td></tr><tr><td></td></tr><tr><td>return Ok();</td></tr><tr><td>}</td></tr><tr><td>}</td></tr></table>
    
    
    
    `
  },
  "What is Task and Thread?": {
    "answer": `
    
    
    
    <p>A Thread is the basic unit of execution within a process managed by the operating system, whereas a Task is a higher-level abstraction built on top of thread that represents an asynchronous operation managed by the .NET Task Parallel Library (TPL).</p>
    <p>Tasks are lightweight, easier to manage, and make efficient use of the .NET Thread Pool. In modern .NET applications, Task is preferred over manually creating threads.</p>
    <p>Key Differences:</p>
    <table class='table table-bordered'><tr><th>Aspect</th><th>Thread</th><th>Task</th></tr><tr><td>Definition</td><td>Lowlevel execution unit managed by the OS.</td><td>Highlevel abstraction built on top of threads, managed by .NET runtime.</td></tr><tr><td>Creation Cost</td><td>Expensive (OS allocates stack, scheduling).</td><td>Cheap (uses ThreadPool).</td></tr><tr><td>Resource Usage</td><td>Heavyweight, consumes more memory.</td><td>Lightweight, efficient.</td></tr><tr><td>Async Support</td><td>No builtin async support.</td><td>Full support with async/await.</td></tr><tr><td>Exception Handling</td><td>Must be handled manually.</td><td>Exceptions propagate naturally.</td></tr><tr><td>Best Use Case</td><td>Longrunning, dedicated background work.</td><td>Short, parallel, or async operations (API calls, DB queries).</td></tr></table>
    
    
    
    `
  },
  "Difference between Strut and Class?": {
    "answer": `
    
    
    
    <p>Both Struct and Class are user-defined types in C#, but the main difference is that a Class is a reference type, whereas a Struct is a value type.</p>
    <p>A Class is allocated on the managed heap and passed by reference, while a Struct stores its data directly (typically on the stack when it&#x27;s a local variable, though it can also be embedded in heap objects) and is copied when assigned or passed by value.</p>
    <p>Structs are best suited for small, immutable data, whereas Classes are used for complex business objects.</p>
    <p>Difference</p>
    <table class='table table-bordered'><tr><th>Struct</th><th>Class</th></tr><tr><td>Value Type</td><td>Reference Type</td></tr><tr><td>Usually stored inline (local variables are typically on the stack)</td><td>Object is allocated on the managed heap</td></tr><tr><td>Assignment creates a copy</td><td>Assignment copies the reference</td></tr><tr><td>Cannot inherit from another struct or class</td><td>Supports inheritance</td></tr><tr><td>Cannot have a parameterless constructor that you define (before C# 10; modern C# has additional support)</td><td>Can have any constructor</td></tr><tr><td>Best for small immutable data</td><td>Best for complex business objects</td></tr><tr><td>No finalizer (destructor)</td><td>Can have a finalizer</td></tr></table>
    
    
    
    `
  },
  "What is Garbage Collector (GC) and how does memory collection work?": {
    "answer": `
    
    
    
    <p>Garbage Collector (GC) is an automatic memory management component of the .NET CLR.</p>
    <p>Its responsibility is to identify managed objects that are no longer reachable and reclaim their memory from the managed heap.</p>
    <p>This helps prevent memory leaks and eliminates the need for manual memory management.</p>
    <p>However, the Garbage Collector manages only managed memory. It does not immediately release unmanaged resources such as database connections, file handles, or sockets. For those resources, we use Dispose() or the using statement. It releases unmanaged resources immediately. The managed memory is reclaimed later by the Garbage Collector.</p>
    <p>The Garbage Collector periodically scans the Managed Heap, identifies unreachable objects, and reclaims their memory.</p>
    <p>Do we call GC manually?</p>
    <p>Normally, No. The CLR automatically decides when to run the Garbage Collector based on memory pressure and application requirements. We should avoid calling GC.Collect() manually because it can negatively impact performance.</p>
    
    
    
    `
  },
  "How many generation in GC?": {
    "answer": `
    
    
    
    <p>The .NET Garbage Collector has three generations: Generation 0 (Gen 0), Generation 1 (Gen 1), and Generation 2 (Gen 2).</p>
    <p>Objects are initially created in Gen 0. If they survive a garbage collection, they are promoted to Gen 1, and if they continue to survive, they are promoted to Gen 2.</p>
    <p>This generational approach improves performance because most objects have a short lifetime and are collected quickly in Gen 0.</p>
    
    
    
    `
  },
  "Difference between dispose and finalize?": {
    "answer": `
    
    
    
    <p>Both Dispose() and Finalize() are used to release resources, but they work differently.</p>
    <p>Dispose() is called explicitly by the developer (or automatically by the using statement) to release unmanaged resources immediately.</p>
    <p>Finalize() is called automatically by the Garbage Collector before reclaiming the object&#x27;s memory. Since we don&#x27;t know when the GC will run, we should always prefer Dispose() for releasing unmanaged resources.</p>
    
    
    
    `
  },
  "What is the dispose() method in c#?": {
    "answer": `
    
    
    
    <p>Detailed interview answer and explanation for <strong>What is the dispose() method in c#?</strong>.</p>
    
    
    
    `
  },
  "What is destructor?": {
    "answer": `
    
    
    
    <p>A Destructor is a special method in C# that is called automatically by the Garbage Collector before an object is removed from memory.</p>
    <p>It is mainly used to perform final clean up of unmanaged resources if they were not released through Dispose().</p>
    <p>We cannot call a destructor explicitly, and we cannot predict when it will execute because it depends on the Garbage Collector.</p>
    
    
    
    `
  },
  "Can we have multiple catch block?": {
    "answer": `
    
    
    
    <p>Yes, C# allows <strong>multiple catch blocks</strong> to handle different types of exceptions.</p>
<ul>
    <li>Catch blocks must be arranged in order from <strong>most specific</strong> (derived exception classes like <code>ArgumentNullException</code> or <code>SqlException</code>) to <strong>most generic</strong> (<code>Exception</code>).</li>
    <li>Once a matching catch block executes, subsequent catch blocks are skipped.</li>
</ul>
    
    
    
    `
  },
  "If any exception occurs in catch block then How to show specific error message to user?": {
    "answer": `
    
    
    
    <p>Detailed interview answer and explanation for <strong>If any exception occurs in catch block then How to show specific error message to user?</strong>.</p>
    
    
    
    `
  },
  "Can we have multiple finally block?  No": {
    "answer": `
    
    
    
    <p><strong>No</strong>, in C# a <code>try</code> block can have only <strong>one</strong> <code>finally</code> block.</p>
<p>The <code>finally</code> block is guaranteed to execute whether an exception occurs or not, making it ideal for cleaning up unmanaged resources.</p>
    
    
    
    `
  },
  "Abstraction and Encapsulation?": {
    "answer": `
    
    
    
    <p>Abstraction and Encapsulation are two important OOP principles, but they solve different problems.</p>
    <p>Abstraction focuses on what an object does by exposing only the essential functionality and hiding the implementation details.</p>
    <p>Encapsulation focuses on how data is protected by wrapping data and methods together inside a class and controlling access using access modifiers like private, protected, and public.</p>
    <p>Difference</p>
    <table class='table table-bordered'><tr><th>Abstraction</th><th>Encapsulation</th></tr><tr><td>Hides implementation</td><td>Hides data</td></tr><tr><td>Focuses on What</td><td>Focuses on How</td></tr><tr><td>Achieved using Interface or Abstract Class</td><td>Achieved using Classes and Access Modifiers</td></tr><tr><td>Reduces complexity</td><td>Protects data and maintains integrity</td></tr></table>
    
    
    
    `
  },
  "What is use of IDisposable interface? What is the benefit of using this?": {
    "answer": `
    
    
    
    <p>IDisposable is an interface used to release unmanaged resources explicitly as soon as they are no longer required. It contains a single method, Dispose(). By implementing IDisposable, we can free resources such as database connections, file handles, sockets, and streams immediately instead of waiting for the Garbage Collector. This improves application performance and prevents resource leaks.</p>
    
    
    
    `
  },
  "Async/await Task and Parallel Task execution difference?": {
    "answer": `
    
    
    
    <p>In C#, async and await are keywords used to write asynchronous and  non-blocking code.</p>
    <p>async keyword</p>
    <p>Declares a method as asynchronous.</p>
    <pre><code>Must return Task, Task&lt;T&gt;, or void (for event handlers).</code></pre>
    <p>Allows use of await inside the method.</p>
    <p>await keyword</p>
    <p>Suspends execution of the method until the awaited task finishes.</p>
    <p>Returns control to the caller without blocking the thread.</p>
    <p>Resumes execution once the task completes.</p>
    <p>Task represents an asynchronous operation.</p>
    <p>Parallel execution is used to execute multiple CPU-bound operations simultaneously using multiple threads.</p>
    <p>In simple terms, async/await is mainly used for I/O-bound operations, whereas Parallel is used for CPU-bound operations</p>
    
    
    
    `
  },
  "What is Threading?": {
    "answer": `
    
    
    
    <p>Threading is the ability of an application to execute multiple tasks concurrently.</p>
    <p>A thread is the smallest unit of execution within a process. By using multiple threads, an application can perform different operations simultaneously, improving responsiveness and making better use of CPU resources.</p>
    
    
    
    `
  },
  "String and string builder?": {
    "answer": `
    
    
    
    <p>The main difference between String and StringBuilder is mutability. A String is immutable, which means once it is created, its value cannot be changed.</p>
    <p>Any modification creates a new object in memory. StringBuilder is mutable, meaning it modifies the same object without creating new objects.</p>
    <p>Therefore, String is suitable for read-only or infrequent modifications, while StringBuilder is preferred when performing multiple string operations such as concatenation inside loops.</p>
    
    
    
    `
  },
  "Managed and unmanaged resource?": {
    "answer": `
    
    
    
    <p>Managed resources are objects whose memory is managed automatically by the .NET Garbage Collector.</p>
    <p>Unmanaged resources are resources that are outside the control of the Garbage Collector, such as database connections, file handles, network sockets, and printer handles.</p>
    <p>Managed resources are cleaned up automatically by the GC, whereas unmanaged resources should be released explicitly using Dispose() or the using statement.</p>
    
    
    
    `
  },
  "What is throw and throw ex?": {
    "answer": `
    
    
    
    <ul>
        <li>Both throw and throw ex are used to re-throw exceptions, but they behave differently.</li>
        <li>throw preserves the original exception stack trace, making it easier to identify where the exception actually occurred.</li>
        <li>throw ex resets the stack trace and makes it appear as if the exception originated from the current catch block.</li>
        <li>Therefore, in production applications, we should always prefer throw over throw ex.</li>
    </ul>
    
    
    
    `
  },
  "Constructor type in c#? can we have both constructor like default and static/": {
    "answer": `
    
    
    
    <ul>
        <li>A constructor is a special method that is automatically called when an object of a class is created.</li>
        <li>Its primary purpose is to initialize the object's state.</li>
        <li>C# supports multiple types of constructors, including Default, Parameterized, Copy (user-defined), Static, and Private constructors.</li>
        <li>Yes, a class can have both a Default (instance) constructor and a Static constructor. The Static constructor executes only once when the class is first accessed, whereas the Default constructor executes every time an object is created.</li>
    </ul>
    
    
    
    `
  },
  "What is memory management?": {
    "answer": `
    
    
    
    <p>Memory Management is the process of allocating, using, and releasing memory efficiently during an application&#x27;s execution.</p>
    <p>In .NET, memory management is handled automatically by the CLR. When we create an object using the new keyword, memory is allocated on the Managed Heap.</p>
    <p>The Garbage Collector automatically reclaims the memory of objects that are no longer referenced. For unmanaged resources such as database connections, file handles, and sockets, we use Dispose() or the using statement to release them explicitly.</p>
    
    
    
    `
  },
  "Extension Method?": {
    "answer": `
    
    
    
    <p>An Extension Method is a feature in C# that allows us to add new methods to an existing class without modifying its source code, inheriting from it, or recompiling it. It is defined as a static method inside a static class, and the first parameter is prefixed with the this keyword to specify the type being extended.</p>
    <p>User Extention method to add new  feature</p>
    
    
    
    `
  },
  "What is OOPs?": {
    "answer": `
    
    
    
    <p>OOPs (Object-Oriented Programming System) is a programming paradigm that organizes software around objects instead of functions.</p>
    <p>An object contains both data (properties) and behavior (methods). OOP helps build applications that are modular, reusable, maintainable, and scalable.</p>
    <p>The four main principles of OOP are Encapsulation, Abstraction, Inheritance, and Polymorphism.</p>
    <ul>
        <li>Encapsulation - Hiding data and controlling access using access modifiers.</li>
        <li>Abstraction - Hiding implementation details and exposing only the required functionality.</li>
        <li>Inheritance - Reusing properties and methods of an existing class.</li>
        <li>Polymorphism - One interface, multiple implementations.</li>
    </ul>
    <p>Inheritance is an OOP principle that allows a child class to inherit the properties and methods of a parent class. It promotes code reusability, reduces duplication, and allows common functionality to be defined in a base class while enabling derived classes to add or customize behavior.</p>
    
    
    
    `
  },
  "When we use abstract and Interface?": {
    "answer": `
    
    
    
    <p>Both Abstract Classes and Interfaces are used to achieve abstraction, but they are used in different scenarios.</p>
    <p>An Interface defines a contract that multiple unrelated classes can implement, whereas an Abstract Class is used when multiple related classes share common functionality and state. In simple terms, if I want to define only a contract, I use an Interface.</p>
    <p>If I want to provide both a common implementation and enforce a contract, I use an Abstract Class.</p>
    <p>Difference</p>
    <table class='table table-bordered'><tr><th>Abstract Class</th><th>Interface</th></tr><tr><td>Used for related classes</td><td>Used for unrelated classes sharing a common contract</td></tr><tr><td>Can have implemented methods</td><td>Traditionally defines only the contract (modern C# also allows default implementations, but interfaces are still primarily used for contracts)</td></tr><tr><td>Can have fields and constructors</td><td>Cannot have instance fields or constructors</td></tr><tr><td>A class can inherit only one abstract class</td><td>A class can implement multiple interfaces</td></tr><tr><td>Supports code reuse</td><td>Supports multiple behaviors through contracts</td></tr></table>
    
    
    
    `
  },
  "Overloading and overriding?": {
    "answer": `
    
    
    
    <p>Overloading and Overriding are both examples of polymorphism in C#, but they are used in different scenarios.</p>
    <p>Method Overloading means defining multiple methods with the same name but different parameter lists within the same class.</p>
    <p>Method Overriding means redefining a base class method in a derived class using the virtual and override keywords to provide a different implementation.</p>
    
    
    
    `
  },
  "Asynchronous Programming?": {
    "answer": `
    
    
    
    <p>Asynchronous Programming is a programming model that allows long-running operations to execute without blocking the calling thread.</p>
    <p>Instead of waiting for an operation such as a database call, file operation, or Web API call to complete, the thread is released to perform other work.</p>
    <p>In C#, asynchronous programming is implemented using async, await, and Task. This improves application scalability and responsiveness.</p>
    
    
    
    `
  },
  "What is delegates?": {
    "answer": `
    
    
    
    <ul>
        <li>A Delegate is a type-safe function pointer in C#.</li>
        <li>It allows us to store the reference of a method and invoke it dynamically at runtime.</li>
        <li>Delegates enable loose coupling between components and are widely used for implementing callbacks, events, and asynchronous programming.</li>
    </ul>
    <table class='table table-bordered'><tr><th>using System;</th></tr><tr><td></td></tr><tr><td>public class Program</td></tr><tr><td>{</td></tr><tr><td>// Delegate</td></tr><tr><td>public delegate void EmployeeAction(string name);</td></tr><tr><td></td></tr><tr><td>static void Main()</td></tr><tr><td>{</td></tr><tr><td>ProcessEmployee(&quot;Suneel&quot;, SendEmail);</td></tr><tr><td></td></tr><tr><td>ProcessEmployee(&quot;Rahul&quot;, SendSMS);</td></tr><tr><td></td></tr><tr><td>ProcessEmployee(&quot;Amit&quot;, WriteLog);</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>static void ProcessEmployee(</td></tr><tr><td>string name,</td></tr><tr><td>EmployeeAction action)</td></tr><tr><td>{</td></tr><tr><td>Console.WriteLine(&quot;Processing &quot; + name);</td></tr><tr><td></td></tr><tr><td>// जो method बाहर से आया है,</td></tr><tr><td>// उसे execute करो</td></tr><tr><td>action(name);</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>static void SendEmail(string name)</td></tr><tr><td>{</td></tr><tr><td>Console.WriteLine(&quot;Email sent to &quot; + name);</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>static void SendSMS(string name)</td></tr><tr><td>{</td></tr><tr><td>Console.WriteLine(&quot;SMS sent to &quot; + name);</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>static void WriteLog(string name)</td></tr><tr><td>{</td></tr><tr><td>Console.WriteLine(&quot;Log written for &quot; + name);</td></tr><tr><td>}</td></tr><tr><td>}</td></tr></table>
    
    
    
    `
  },
  "Sealed keyword?": {
    "answer": `
    
    
    
    <ul>
        <li>The sealed keyword is used to prevent inheritance. If a class is marked as sealed, no other class can inherit from it.</li>
        <li>We can also use the sealed keyword on an overridden method to prevent further overriding in derived classes.</li>
        <li>It is mainly used to improve security, protect business logic, and prevent unintended modifications.</li>
    </ul>
    
    
    
    `
  },
  "Task and ValueTask?": {
    "answer": `
    
    
    
    <p>Both Task and ValueTask represent asynchronous operations in C#.</p>
    <p>The main difference is that Task is a reference type, whereas ValueTask is a value type.</p>
    <p>Task always creates an object (unless a cached task is reused), while ValueTask can avoid allocation when the result is already available, reducing memory allocations and improving performance in high-throughput scenarios.</p>
    <p>However, ValueTask should be used only when there is a proven performance benefit because it has more usage restrictions than Task.</p>
    <p>Difference</p>
    <table class='table table-bordered'><tr><th>Task</th><th>ValueTask</th></tr><tr><td>Reference Type</td><td>Value Type</td></tr><tr><td>May allocate an object</td><td>Can avoid allocation when the result is already available</td></tr><tr><td>Simpler to use</td><td>More complex to use correctly</td></tr><tr><td>Suitable for most asynchronous methods</td><td>Suitable for high-performance scenarios where synchronous completion is common</td></tr><tr><td>Can be awaited multiple times</td><td>Should generally be awaited only once</td></tr></table>
    
    
    
    `
  },
  "Record and Class, Struct": {
    "answer": `
    
    
    
    <p>Class, Struct, and Record are all user-defined types in C#, but they are designed for different purposes.</p>
    <p>A Class is a reference type used for business objects with identity. A Struct is a value type used for small, lightweight data.</p>
    <p>A Record is a special reference type (or value type if declared as a record struct) introduced in C# 9 that is designed for immutable data and value-based equality.</p>
    <p>public record Employee(int Id, string Name);</p>
    <p>Comparison</p>
    <pre><code>var e1 = new Employee(1, &quot;Suneel&quot;);</code></pre>
    <pre><code>var e2 = new Employee(1, &quot;Suneel&quot;);</code></pre>
    <p>Console.WriteLine(e1 == e2);</p>
    <p>Difference</p>
    <table class='table table-bordered'><tr><th>Class</th><th>Struct</th><th>Record</th></tr><tr><td>Reference Type</td><td>Value Type</td><td>Reference Type (by default)</td></tr><tr><td>Compared by reference</td><td>Copied by value</td><td>Compared by value</td></tr><tr><td>Mutable by default</td><td>Mutable (unless designed otherwise)</td><td>Intended for immutable data</td></tr><tr><td>Supports inheritance</td><td>Cannot inherit from another class/struct</td><td>Supports inheritance between records</td></tr><tr><td>Best for business entities</td><td>Best for lightweight value types</td><td>Best for DTOs, Value Objects, configuration models</td></tr></table>
    
    
    
    `
  },
  "How to c# code get converted into machine language": {
    "answer": `
    
    
    
    <p>We write code in C# (.cs).</p>
    <p>The C# Compiler (Roslyn) compiles it into IL (Intermediate Language), also called MSIL or CIL.</p>
    <p>The IL code is stored inside an assembly (.exe or .dll) along with metadata.</p>
    <p>When the application runs, the CLR (Common Language Runtime) loads the assembly.</p>
    <p>The JIT (Just-In-Time) Compiler converts the IL into native machine code for the current operating system and processor.</p>
    <p>Finally, the CPU executes the machine code.</p>
    
    
    
    `
  },
  "Array [2,5,8,1,0,9] without any in-built function find 2nd small number": {
    "answer": `
    
    
    
    <table class='table table-bordered'><tr><th>int[] arr = { 2, 5, 8, 1, 0, 9 };</th></tr><tr><td></td></tr><tr><td>int smallest = int.MaxValue;</td></tr><tr><td>int secondSmallest = int.MaxValue;</td></tr><tr><td></td></tr><tr><td>for (int i = 0; i &lt; arr.Length; i++)</td></tr><tr><td>{</td></tr><tr><td>if (arr[i] &lt; smallest)</td></tr><tr><td>{</td></tr><tr><td>secondSmallest = smallest;</td></tr><tr><td>smallest = arr[i];</td></tr><tr><td>}</td></tr><tr><td>else if (arr[i] &lt; secondSmallest &amp;&amp; arr[i] != smallest)</td></tr><tr><td>{</td></tr><tr><td>secondSmallest = arr[i];</td></tr><tr><td>}</td></tr><tr><td>}Console.WriteLine(&quot;Second smallest: &quot; + secondSmallest);</td></tr></table>
    
    
    
    `
  },
  "Program Reverse String in C#": {
    "answer": `
    
    
    
    <table class='table table-bordered'><tr><th>String name=&quot;Suneel&quot;;</th></tr><tr><td>String reverseStr=&quot;&quot;;</td></tr><tr><td>Char[] arr=name.ToCharArray();</td></tr><tr><td>For(int i= arr.length-1, i&gt;0,i--){</td></tr><tr><td>reverseStr+=arr[i];</td></tr><tr><td>}</td></tr></table>
    
    
    
    `
  },
  "Program Duplication string {'a','b','c',1,2}": {
    "answer": `
    
    
    
    <table class='table table-bordered'><tr><th>object[] input ={&#x27;a&#x27;,&#x27;b&#x27;,&#x27;c&#x27;,1,2};</th></tr><tr><td>HashSet&lt;object&gt; hashset=new HashSet&lt;object&gt;();</td></tr><tr><td></td></tr><tr><td>Foreach(var item in input){</td></tr><tr><td>hashset.Add(item);</td></tr><tr><td>}</td></tr><tr><td>List&lt;object&gt; list=new List&lt;object&gt;(hashset)</td></tr><tr><td>Foreach(var item in list){</td></tr><tr><td>Console.writeline(item);</td></tr><tr><td>}</td></tr></table>
    
    
    
    `
  },
  "Program Palindrome string='MADAM'": {
    "answer": `
    
    
    
    <table class='table table-bordered'><tr><th>string name=&quot;MADAM&quot;;</th></tr><tr><td>char[] arr=name.ToCharArray();</td></tr><tr><td>Array.Reverse(arr);</td></tr><tr><td>string reverse=new string(arr);</td></tr><tr><td>if(reverse==name){</td></tr><tr><td>Console.WriteLine(&quot;True&quot;);</td></tr><tr><td>}</td></tr></table>
    <table class='table table-bordered'><tr><th>string str=&quot;MADAM&quot;;</th></tr><tr><td></td></tr><tr><td>char [] arr=str.ToCharArray();</td></tr><tr><td>bool isPolindrom=true;</td></tr><tr><td>int left=0;</td></tr><tr><td>int right=str.Length  -1;</td></tr><tr><td>while(left&lt;right){</td></tr><tr><td>if(arr[left]!=arr[right]){</td></tr><tr><td>isPolindrom=false;</td></tr><tr><td>break;</td></tr><tr><td>}</td></tr><tr><td>right--;</td></tr><tr><td>left++;</td></tr><tr><td>}</td></tr><tr><td>Console.WriteLine(isPolindrom</td></tr><tr><td>? &quot;Palindrome&quot;</td></tr><tr><td>: &quot;Not Palindrome&quot;);</td></tr></table>
    
    
    
    `
  },
  "Reverse first vowel with last vowel": {
    "answer": `
    
    
    
    <table class='table table-bordered'><tr><th>public static void Main(string[] args)</th></tr><tr><td>{</td></tr><tr><td></td></tr><tr><td>string strName = &quot;My name is sunil. I am a dot developer.&quot;;</td></tr><tr><td>char[] arr=strName.ToCharArray();</td></tr><tr><td></td></tr><tr><td>Console.WriteLine(arr.Length);</td></tr><tr><td>int firstvovel=-1;</td></tr><tr><td>int lastvovel=-1;</td></tr><tr><td></td></tr><tr><td>for (int i = 0; i &lt; arr.Length; i++){</td></tr><tr><td>if(IsVowel(arr[i]))</td></tr><tr><td>{</td></tr><tr><td>firstvovel=i;</td></tr><tr><td>break;</td></tr><tr><td>}</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>for (int j = arr.Length - 1; j &gt;= 0; j--){</td></tr><tr><td>if(IsVowel(arr[j])){</td></tr><tr><td>lastvovel=j;</td></tr><tr><td>break;</td></tr><tr><td>}</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>if(firstvovel!=-1 &amp;&amp; lastvovel!=-1){</td></tr><tr><td>char temp=arr[firstvovel];</td></tr><tr><td>arr[firstvovel]=arr[lastvovel];</td></tr><tr><td>arr[lastvovel]=temp;</td></tr><tr><td>}</td></tr><tr><td>Console.WriteLine(&quot;Original String:&quot;);</td></tr><tr><td>Console.WriteLine(strName);</td></tr><tr><td></td></tr><tr><td>Console.WriteLine(&quot;
Modified String:&quot;);</td></tr><tr><td>Console.WriteLine(new string(arr));</td></tr><tr><td>}</td></tr><tr><td>static bool IsVowel(char c)</td></tr><tr><td>{</td></tr><tr><td>c = char.ToLower(c);</td></tr><tr><td>return c == &#x27;a&#x27; || c == &#x27;e&#x27; || c == &#x27;i&#x27; || c == &#x27;o&#x27; || c == &#x27;u&#x27;;</td></tr><tr><td>}</td></tr></table>
    
    
    
    `
  },
  "Reverse the word in string \"My name is sunil\" = Sunil is name my\"": {
    "answer": `
    
    
    
    <table class='table table-bordered'><tr><th>static void Main(string[] args)</th></tr><tr><td>{</td></tr><tr><td>string str = &quot;My name is Sunil&quot;;</td></tr><tr><td></td></tr><tr><td>string[] words = str.Split(&#x27; &#x27;);</td></tr><tr><td></td></tr><tr><td>Array.Reverse(words);</td></tr><tr><td></td></tr><tr><td>string result = string.Join(&quot; &quot;, words);</td></tr><tr><td></td></tr><tr><td>Console.WriteLine(&quot;Original: &quot; + str);</td></tr><tr><td>Console.WriteLine(&quot;Reversed: &quot; + result);</td></tr><tr><td>}</td></tr></table>
    
    
    
    `
  },
  "ref and out in c#": {
    "answer": `
    
    
    
    <ul>
        <li>
            Both <code>ref</code> and <code>out</code> pass parameters by reference.
        </li>

        <li>
            With <code>ref</code>, the variable <strong>must be initialized</strong> before calling the method
            because the method can read and modify its existing value.
        </li>

        <li>
            With <code>out</code>, the variable <strong>does not need to be initialized</strong>.
            However, the called method <strong>must assign a value</strong> before returning.
        </li>

        <li>
            <code>ref</code> is mainly used to <strong>modify existing data</strong>,
            while <code>out</code> is primarily used to
            <strong>return additional values</strong>, such as in
            <code>int.TryParse()</code>.
        </li>
    </ul>
    
    
    
    `
  },
  "Benefit of using statement in C#": {
    "answer": `
    
    
    
    <p>
        The <code>using</code> statement ensures that an object is
        <strong>automatically disposed</strong> after it is used, even if an exception occurs.
        It helps prevent resource leaks by releasing unmanaged resources such as files,
        database connections, streams, and network objects.
    </p>

    <ul>
        <li>Automatically calls the <code>Dispose()</code> method.</li>
        <li>Prevents memory and resource leaks.</li>
        <li>Makes code cleaner and easier to maintain.</li>
        <li>Works with classes that implement the <code>IDisposable</code> interface.</li>
    </ul>

    <div class="tip">
        <strong>Interview Tip:</strong><br>
        <code>using</code> is syntactic sugar for a <code>try-finally</code> block where
        <code>Dispose()</code> is called in the <code>finally</code> block.
    </div>
    
    
    
    `
  },
  "finally block and Finalize() method": {
    "answer": `
    
    
    
    <table class="table table-bordered">
        <tr>
            <th>finally Block</th>
            <th>Finalize() Method</th>
        </tr>

        <tr>
            <td>Used for resource cleanup.</td>
            <td>Used to clean up unmanaged resources before an object is garbage collected.</td>
        </tr>

        <tr>
            <td>Executes immediately after the <code>try</code> block, whether or not an exception occurs.</td>
            <td>Executed by the Garbage Collector (GC) before the object is destroyed.</td>
        </tr>

        <tr>
            <td>Execution is deterministic (runs at a known time).</td>
            <td>Execution is non-deterministic (GC decides when to run it).</td>
        </tr>

        <tr>
            <td>Can be used with <code>try-catch</code> or <code>try</code>.</td>
            <td>Cannot be called directly by user code.</td>
        </tr>

        <tr>
            <td>Mainly used to close files, database connections, streams, etc.</td>
            <td>Mainly used to release unmanaged resources if <code>IDisposable</code> is not implemented.</td>
        </tr>
    </table>
    
    
    
    `
  },
  "Partial Class": {
    "answer": `
    
    
    
    <p>
        A <code>Partial Class</code> allows the definition of a single class to be
        split across multiple source files. At compile time, the C# compiler combines
        all the partial class definitions into a single class.
    </p>

    <ul>
        <li>Splits a large class into multiple files for better maintainability.</li>
        <li>All parts must use the <code>partial</code> keyword.</li>
        <li>All partial class files must have the same class name and namespace.</li>
        <li>Commonly used in Windows Forms, Entity Framework, and code generated by Visual Studio.</li>
    </ul>

    <div class="tip">
        <strong>🎯 Interview Tip:</strong><br>
        A <code>Partial Class</code> helps separate developer-written code from
        auto-generated code, preventing custom changes from being overwritten when
        the generated code is regenerated.
    </div>
    
    
    
    `
  },
  "Reference Types and Value Types": {
    "answer": `
    
    
    
    <p>
        <strong>Value Types</strong> store the actual data and usually reside on the stack.
        Each variable has its own copy, so changes to one variable don't affect another.
        Examples include <code>int</code>, <code>bool</code>, <code>double</code>, and <code>struct</code>.
    </p>

    <p>
        <strong>Reference Types</strong> store a reference to an object that resides on the heap.
        Multiple variables can reference the same object, so changes made through one reference
        are reflected in the others. Examples include <code>class</code>, <code>string</code>,
        <code>array</code>, and <code>interface</code>.
    </p>
    
    
    
    `
  },
  "Sealed Classes & Static": {
    "answer": `
    
    
    
    <p>
        A sealed class is a class that can be instantiated but cannot be inherited, whereas a static
        class cannot be instantiated or inherited and can contain only static members.
        We use a sealed class when we want to prevent inheritance while still allowing object 
        creation. We use a static class when we want to group utility or helper methods that 
        don't require object state, such as Math or Convert.
    </p>
    
    
    
    `
  },
  "What are Nullable Reference Types (C# 8+)?": {
    "answer": `
    
    
    
    <p>
        <strong>Nullable Reference Types</strong>, introduced in <strong>C# 8.0</strong>,
        help developers avoid <strong>NullReferenceException</strong> by making the compiler
        distinguish between nullable and non-nullable reference types.
    </p>

    <p>
        By default, a reference type is considered <strong>non-nullable</strong>. To allow
        null values, the type must be declared using the <code>?</code> operator, such as
        <code>string?</code>. The compiler generates warnings if a nullable value is not
        handled properly.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Preventing <code>NullReferenceException</code>.</li>
        <li>Writing safer and more reliable code.</li>
        <li>Improving code quality through compile-time null checks.</li>
        <li>Making APIs more self-documenting by indicating whether null values are allowed.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Nullable Reference Types help prevent NullReferenceException by enabling compile-time null checking for reference types.
    </div>
    
    
    
    `
  },
  "What is Reflection in C#?": {
    "answer": `
    
    
    
    <p>
        <strong>Reflection</strong> is a feature in C# that allows a program to
        inspect and interact with its own metadata at runtime. Using Reflection,
        you can examine assemblies, classes, methods, properties, fields, and
        dynamically create objects or invoke methods.<br/>
    </p>

    <p>
        Reflection is provided by the <code>System.Reflection</code> namespace
        and is commonly used in frameworks, dependency injection, unit testing,
        serialization, and plugin-based applications.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Inspecting types and assemblies at runtime.</li>
        <li>Dynamically creating objects and invoking methods.</li>
        <li>Building Dependency Injection (DI) frameworks.</li>
        <li>Serialization and deserialization.</li>
        <li>Loading plugins or external assemblies dynamically.</li>
        <li>Creating testing and ORM frameworks.</li>
    </ul>
     <pre><code class="language-sql">
using System;
using System.Reflection;


    Assembly assembly = Assembly.LoadFrom("payment.dll");
    Type type = assembly.GetType("UPI");
    object obj= Activator.CreateInstance(type);
    MethodInfo method = type.GetMethod("Pay");
    method.Invoke(obj,null);

    
class Program
{
    static void Main()
    {
        Assembly assembly = Assembly.GetExecutingAssembly();

        Console.WriteLine("Assembly Name: " + assembly.FullName);

        foreach (Type type in assembly.GetTypes())
        {
            Console.WriteLine("
Class: " + type.Name);

            Console.WriteLine("Properties:");

            foreach (PropertyInfo property in type.GetProperties())
            {
                Console.WriteLine(property.Name);
            }

            Console.WriteLine("Methods:");

            foreach (MethodInfo method in type.GetMethods())
            {
                Console.WriteLine(method.Name);
            }
        }
    }
}
 </pre></code>
    
    
    
    `
  },
  "constant and readonly in C#?": {
    "answer": `
    
    
    
    <p>
        Both <code>const</code> and <code>readonly</code> are used to define values
        that should not be modified after initialization, but they differ in when
        and how they are assigned.
    </p>

    <p>
        A <code>const</code> variable is a compile-time constant. Its value must
        be assigned at the time of declaration and cannot be changed.
        A <code>readonly</code> field is a runtime constant that can be assigned
        either at declaration or inside the constructor.
    </p>

    <p><strong>Key Differences:</strong></p>

    <ul>
        <li><strong>const</strong> → Value is fixed at compile time.</li>
        <li><strong>readonly</strong> → Value is assigned at runtime.</li>
        <li><strong>const</strong> must be initialized during declaration.</li>
        <li><strong>readonly</strong> can be initialized at declaration or in the constructor.</li>
        <li><strong>const</strong> is implicitly static.</li>
        <li><strong>readonly</strong> can be either instance-level or static.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Use <code>const</code> for values that never change and are known at compile time, and <code>readonly</code> for values that are initialized at runtime and remain unchanged thereafter.
    </div>
    
    
    
    `
  },
  "Deep Copy and Shallow Copy in C#?": {
    "answer": `
    
    
    
    <p>
        Both <strong>Shallow Copy</strong> and <strong>Deep Copy</strong> are used
        to create copies of objects, but they differ in how reference type members
        are copied.
    </p>

    <p>
        A <strong>Shallow Copy</strong> copies the object's value type fields but
        copies only the references of reference type fields. As a result, both
        objects share the same referenced objects.
    </p>

    <p>
        A <strong>Deep Copy</strong> creates a completely independent copy of the
        object, including all nested reference type objects. Changes made to one
        object do not affect the other.
    </p>

    <p><strong>Key Differences:</strong></p>

    <ul>
        <li><strong>Shallow Copy</strong> → Copies object references.</li>
        <li><strong>Deep Copy</strong> → Copies the entire object graph.</li>
        <li><strong>Shallow Copy</strong> → Changes to nested objects affect both copies.</li>
        <li><strong>Deep Copy</strong> → Changes to nested objects do not affect the original object.</li>
        <li><strong>Shallow Copy</strong> → Faster and uses less memory.</li>
        <li><strong>Deep Copy</strong> → Slower but creates completely independent objects.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        A shallow copy copies object references, whereas a deep copy creates a completely independent copy of the object and all its referenced objects.
    </div>
    
    
    
    `
  },
  "How is Encapsulation done in C#?": {
    "answer": `
    
    
    
    <p>
        <strong>Encapsulation</strong> is one of the four fundamental principles
        of Object-Oriented Programming (OOP). It is the process of binding data
        (fields) and methods into a single unit (class) while restricting direct
        access to the data.
    </p>

    <p>
        In C#, encapsulation is achieved by declaring fields as
        <code>private</code> and providing controlled access through
        <code>public</code> properties or methods.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Protecting sensitive data from unauthorized access.</li>
        <li>Validating data before updating object state.</li>
        <li>Hiding implementation details.</li>
        <li>Improving code security and maintainability.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Encapsulation in C# is achieved by making data members private and exposing them through public properties or methods to provide controlled access.
    </div>
    
    
    
    `
  },
  "How is Abstraction done in C#?": {
    "answer": `
    
    
    
    <p>
       <strong>Show only what is necessary</strong></br>
       Abstraction happens during design phase what has to be shown and what has to be hidden.
       During implementation phase, developer uses encapsulation to implent the thought
    process of abstraction.
    <br>
    Encapsulation implement abstraction. Encalsulation and abstraction is complements to each other. 
    </p>
<pre><code class="language-csharp">
static void Main(string[] arg)
{
    Console.WriteLine("This is the main method.");
    Emplyee emplyee = new Emplyee();
    emplyee.validate();
}

public class Emplyee
{

    public string Name { get; set; }
    public int Age { get; set; }

    public void validate()
    {
        validateName();
        validateAge();
    }
    private void validateName()
    {
    }
    private void validateAge()
    {
    }

}
    </pre></code>
    
    
    
    `
  },
  "Abstract Class and an Interface?": {
    "answer": `
    
    
    <p><strong>Abstract class</strong> is partially defined parent class. It can have both abstract and concrete methods.
     It can have constructors and instance fields. A class can inherit only one abstract class.</p>
    <table class="table table-bordered">
        <tr>
            <th>Abstract Class</th>
            <th>Interface</th>
        </tr>

        <tr>
            <td>Can contain both abstract and concrete (implemented) methods.</td>
            <td>Contains method declarations. (Modern C# also supports default implementations.)</td>
        </tr>

        <tr>
            <td>Can have constructors.</td>
            <td>Cannot have constructors.</td>
        </tr>

        <tr>
            <td>Can have instance fields.</td>
            <td>Cannot have instance fields.</td>
        </tr>

        <tr>
            <td>A class can inherit only one abstract class.</td>
            <td>A class can implement multiple interfaces.</td>
        </tr>

        <tr>
            <td>Used to share common code and state among related classes.</td>
            <td>Used to define a contract that unrelated classes can implement.</td>
        </tr>
    </table>
    
    
    `
  },
  "Why Interface Does Not Have Constructor": {
    "answer": `
    
    
    
    <h3>Answer</h3>

<ul>
<li>Interface cannot contain fields</li>
<li>Interface does not maintain state</li>
<li>No object can be created from interface</li>
<li>Nothing exists to initialize</li>
</ul>

<h3>Interview Answer</h3>

<p>
Since interfaces only define contracts and do not
store data, constructors are not required.
</p>
    
    
    
    `
  },
  "Why Abstract Class Can Have Constructor": {
    "answer": `
    
    
    
    <h2>Why Abstract Class Can Have Constructor</h2>

<h3>Answer</h3>

<ul>
<li>Abstract class can contain fields</li>
<li>Can maintain shared state</li>
<li>Used to initialize common data</li>
<li>Called automatically by derived class constructor</li>
</ul>

<h3>Example</h3>

<pre>
public abstract class Employee
{
    protected string Name;

    protected Employee(string name)
    {
        Name = name;
    }
}
</pre>
    
    
    
    `
  },
  "Parameterized Constructor": {
    "answer": `
    
    
    
    <h2>Parameterized Constructor</h2>

<h3>Definition</h3>

<p>
A constructor that accepts parameters.
</p>

<h3>Example</h3>

<pre>
public class Employee
{
    public string Name;

    public Employee(string name)
    {
        Name = name;
    }
}
</pre>

<h3>Benefits</h3>

<ul>
<li>Initialize custom values</li>
<li>Improve object consistency</li>
<li>Used in Dependency Injection</li>
</ul>
    
    
    
    `
  },
  "Polymorphism": {
    "answer": `
    
    
    
    <h2>Polymorphism</h2>

<h3>Definition</h3>

<p>
One Interface, Many Forms.
The same method can behave differently depending on implementation.
</p>

<h3>Types of Polymorphism</h3>

<h4>1. Compile Time Polymorphism</h4>

<p>Method Overloading</p>

<pre>
public int Add(int a,int b) n{ n    return a+b; n} n
public int Add(int a,int b,int c) n{ n    return a+b+c; n} n</pre> n
<h4>2. Runtime Polymorphism</h4> n
<p>Method Overriding</p> n
<pre"> npublic virtual void Print() n{ n} n
public override void Print() n{ n} n</pre"> n
<h3>Interview Answer</h3> n
<p"> nRuntime Polymorphism is heavily used in enterprise applications
through interfaces, abstract classes and dependency injection. n</p"> n
    
    
    
    `
  },
  "What is a Destructor in C# and when is it used?": {
    "answer": `
    
    
    
    <p>
        A <strong>Destructor</strong> is a special method in C# that is
        automatically called by the <strong>Garbage Collector (GC)</strong>
        before an object is removed from memory. It is used to perform
        cleanup of unmanaged resources.
    </p>

    <p>
        A destructor has the same name as the class, prefixed with a
        <code>~</code> (tilde), and it has no return type or parameters.
        Developers cannot call a destructor explicitly.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Releasing unmanaged resources.</li>
        <li>Closing file handles or database connections (when not handled by IDisposable).</li>
        <li>Cleaning up native resources before an object is destroyed.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        A destructor is automatically executed by the Garbage Collector to clean up unmanaged resources before an object is destroyed.
    </div>
    
    
    
    `
  },
  "What is the let keyword in C#?": {
    "answer": `
    
    
    
    <p>
        The <strong>let</strong> keyword is used in <strong>LINQ query syntax</strong>
        to create a temporary variable that stores the result of an expression.
        This variable can be reused later in the same query, improving readability
        and avoiding repeated calculations.
    </p>

    <p>
        The <code>let</code> keyword is available only in LINQ query expressions
        and is not used for declaring variables in regular C# code.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Storing intermediate calculation results.</li>
        <li>Avoiding repeated expressions in LINQ queries.</li>
        <li>Improving the readability of complex LINQ queries.</li>
        <li>Reusing calculated values in filtering and projection.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        The <code>let</code> keyword in LINQ creates a temporary variable to store an expression result, making queries more readable and efficient.
    </div>
    
    
    
    `
  },
  "What is the difference between Task and Thread in C#?": {
    "answer": `
    
    
    
    <p>
        A <strong>Thread</strong> is the basic unit of execution managed by the
        operating system, whereas a <strong>Task</strong> is a higher-level
        abstraction that represents an asynchronous operation managed by the
        .NET Task Parallel Library (TPL).
    </p>

    <p>
        Tasks are lightweight, easier to manage, and make efficient use of the
        .NET Thread Pool. In modern .NET applications, <strong>Task</strong> is
        preferred over manually creating threads.
    </p>

    <p><strong>Key Differences:</strong></p>

    <ul>
        <li><strong>Thread</strong> → Managed by the Operating System.</li>
        <li><strong>Task</strong> → Managed by the .NET Task Parallel Library (TPL).</li>
        <li><strong>Thread</strong> → Creates a dedicated thread.</li>
        <li><strong>Task</strong> → Reuses Thread Pool threads whenever possible.</li>
        <li><strong>Thread</strong> → More memory and resource intensive.</li>
        <li><strong>Task</strong> → Lightweight and better performing.</li>
        <li><strong>Task</strong> → Supports <code>async/await</code>, continuation, cancellation and exception handling.</li>
    </ul>

    <p><strong>Implementation Example:</strong></p>

    <p><strong>Using Thread</strong></p>

    <pre><code class="language-csharp">
Thread thread = new Thread(() =>
{
    Console.WriteLine("Running on Thread");
});

thread.Start();
    </code></pre>

    <p><strong>Using Task</strong></p>

    <pre><code class="language-csharp">
Task.Run(() =>
{
    Console.WriteLine("Running on Task");
});
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an ASP.NET Core application, when calling an external Payment API,
        developers typically use <code>Task</code> with
        <code>async/await</code> because it efficiently uses thread pool
        threads. Creating dedicated threads for every API request would consume
        unnecessary resources and reduce scalability.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li><strong>Task</strong> - Web APIs, database calls, file I/O, microservices.</li>
        <li><strong>Thread</strong> - Long-running background processing requiring a dedicated thread (rare in modern .NET applications).</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        A Thread is an operating system-level execution unit, while a Task is a lightweight abstraction managed by the .NET Task Parallel Library. In modern .NET applications, Task is preferred because it efficiently uses the Thread Pool and supports async programming.
    </div>
    
    
    
    `
  },
  "Caching and What are its types in C#?": {
    "answer": `
    
    
    
    <p>
        <strong>Caching</strong> is the process of storing frequently accessed
        data in temporary storage so that future requests can be served faster
        without repeatedly fetching data from the database or external services.
    </p>

    <p>
        Caching improves application performance, reduces database load,
        minimizes network calls, and enhances the overall user experience.
    </p>

    <p><strong>Types of Caching:</strong></p>

    <ul>
        <li><strong>In-Memory Cache (IMemoryCache)</strong> - Stores data in the application's memory. Best for single-server applications.</li>
        <li><strong>Distributed Cache (IDistributedCache)</strong> - Stores data in distributed storage such as Redis or SQL Server. Best for multi-server applications.</li>
        <li><strong>Response Caching</strong> - Caches HTTP responses to improve Web API performance.</li>
        <li><strong>Output Caching (.NET 7+)</strong> - Caches the output of API endpoints or pages for improved scalability.</li>
    </ul>

    <p><strong>Implementation Example (IMemoryCache):</strong></p>

    <pre><code class="language-csharp">
// Register Memory Cache
builder.Services.AddMemoryCache();
    </code></pre>

    <pre><code class="language-csharp">
public class ProductService
{
    private readonly IMemoryCache _cache;

    public ProductService(IMemoryCache cache)
    {
        _cache = cache;
    }

    public List&lt;Product&gt; GetProducts()
    {
        return _cache.GetOrCreate("Products", entry =>
        {
            entry.AbsoluteExpirationRelativeToNow =
                TimeSpan.FromMinutes(10);

            return GetProductsFromDatabase();
        });
    }
}
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an e-commerce application, the product catalog is frequently requested.
        Instead of querying the database for every request, the product list is
        stored in the cache. Subsequent requests retrieve the data directly from
        the cache, significantly improving response time and reducing database load.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Product catalogs.</li>
        <li>Lookup and master data.</li>
        <li>User profile information.</li>
        <li>Configuration settings.</li>
        <li>Frequently accessed API responses.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Caching improves application performance by storing frequently accessed data in temporary storage. ASP.NET Core supports IMemoryCache, IDistributedCache, Response Caching, and Output Caching.
    </div>
    
    
    
    `
  },
  "Cross-Site Scripting (XSS) attacks": {
    "answer": `
    
    
    
    <p>
        <strong>Cross-Site Scripting (XSS)</strong> is a security vulnerability
        in which an attacker injects malicious JavaScript into a web page.
        When other users open the page, the malicious script executes in their
        browser, potentially stealing cookies, session tokens, or sensitive data.
    </p>

    <p>
        ASP.NET Core provides built-in features to protect applications from XSS,
        such as automatic HTML encoding in Razor views. Additional protection
        includes input validation, Content Security Policy (CSP), and secure cookies.
    </p>

    <p><strong>Protection Strategies:</strong></p>

    <ul>
        <li>Use Razor's automatic HTML encoding.</li>
        <li>Validate and sanitize all user input.</li>
        <li>Avoid rendering raw HTML unless absolutely necessary.</li>
        <li>Implement Content Security Policy (CSP).</li>
        <li>Use HttpOnly and Secure cookies.</li>
        <li>Encode output before displaying user input.</li>
    </ul>

    <p><strong>Implementation Example:</strong></p>

    <p><strong>Safe (Automatically Encoded)</strong></p>

    <pre><code class="language-csharp">
@Model.UserName
    </code></pre>

    <p><strong>Unsafe (Avoid)</strong></p>

    <pre><code class="language-csharp">
@Html.Raw(Model.UserName)
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        Suppose a user enters
        <code>&lt;script&gt;alert('Hacked')&lt;/script&gt;</code>
        as their name. Razor automatically encodes the value and displays it as
        plain text instead of executing it as JavaScript, preventing an XSS attack.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Login and Registration forms.</li>
        <li>Comment sections.</li>
        <li>Contact forms.</li>
        <li>User profile pages.</li>
        <li>Any page displaying user-generated content.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Protect ASP.NET Core applications from XSS by using automatic HTML encoding, validating user input, avoiding raw HTML rendering, implementing CSP, and using secure cookies.
    </div>
    
    
    
    `
  },
  "Difference between Delegate and Event in C#": {
    "answer": `
    
    
    
    <p>
        Both <strong>Delegate</strong> and <strong>Event</strong> are used to
        implement callbacks and event-driven programming in C#. An
        <strong>Event</strong> is built on top of a <strong>Delegate</strong>,
        but it provides additional security by restricting who can invoke it.
    </p>
    <p>
    A delegate in C# is a type-safe function pointer. It stores the reference of one or 
    more methods, allowing us to invoke those methods indirectly.
     Delegates are commonly used for callbacks and passing methods as parameters.
    </p>
    <p>
    An event is built on top of a delegate. It follows the publisher-subscriber model. 
    The publisher raises the event, and all subscribed methods are automatically notified.
     Events are commonly used in UI applications, notifications, and asynchronous programming.
    </p>
    <p>a delegate knows which methods to call, while an event knows when to call them.</p>
Browny points - Delegate is to decouple method logic<br>

Delegate is meant for callbacks<br>

Delegates can be converted to Multicast += =-<br>

In Multicast delegate client can manipulate the Senders de
In multicast delegate the delegates is naked.<br>

Event is PURE Publisher subcriber model<br>

Event is a encapsulation over delegates.<br>
    <p><strong>Key Differences:</strong></p>

    <table border="1" cellpadding="5" cellspacing="0">
        <tr>
            <th>Delegate</th>
            <th>Event</th>
        </tr>

        <tr>
            <td>Represents a reference to one or more methods.</td>
            <td>Represents a notification mechanism built on delegates.</td>
        </tr>

        <tr>
            <td>Can be invoked from anywhere if accessible.</td>
            <td>Can only be raised by the class that declares it.</td>
        </tr>

        <tr>
            <td>Used for callbacks and passing methods as parameters.</td>
            <td>Used for publisher-subscriber communication.</td>
        </tr>

        <tr>
            <td>Supports direct method invocation.</td>
            <td>Subscribers can only subscribe or unsubscribe using += or -=.</td>
        </tr>
    </table>

    <p><strong>Implementation Example:</strong></p>

    <p><strong>Delegate</strong></p>

    <pre><code class="language-csharp">
public delegate void Notify();

Notify notify = ShowMessage;
notify();

void ShowMessage()
{
    Console.WriteLine("Hello");
}
    </code></pre>

    <p><strong>Event</strong></p>

    <pre><code class="language-csharp">
public class OrderService
{
    public event Action OrderPlaced;

    public void PlaceOrder()
    {
        Console.WriteLine("Order Created");

        OrderPlaced?.Invoke();
    }
}
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an e-commerce application, when an order is placed, the
        <strong>OrderService</strong> raises an event. Multiple subscribers
        such as <strong>Email Service</strong>, <strong>SMS Service</strong>,
        and <strong>Inventory Service</strong> receive the notification and
        perform their respective actions.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li><strong>Delegate</strong> - Callbacks, LINQ, asynchronous programming.</li>
        <li><strong>Event</strong> - Button click events, Order notifications, Publisher-Subscriber pattern.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        A Delegate is a type-safe function pointer used to invoke methods, whereas an Event is a delegate-based notification mechanism that allows only the publisher to raise the event.
    </div>
    
    
    
    `
  },
  "Difference between Hashtable and Generic Collections": {
    "answer": `
    
    
    
    <p>
        <strong>Hashtable</strong> is a non-generic collection introduced in .NET 1.0
        that stores key-value pairs as <strong>object</strong> types.
        <strong>Generic Collections</strong>, introduced in .NET 2.0, provide
        type-safe collections such as Dictionary&lt;TKey, TValue&gt;, List&lt;T&gt;,
        and HashSet&lt;T&gt;.
    </p>

    <p><strong>Comparison</strong></p>

    <pre><code class="language-text">
Hashtable
      │
      ├── Non-Generic
      ├── Stores object/object
      ├── Boxing/Unboxing
      └── Runtime Type Checking

                VS

Generic Collections
      │
      ├── Type Safe
      ├── Better Performance
      ├── Compile-time Type Checking
      └── No Boxing/Unboxing
    </code></pre>

    <p><strong>Hashtable Example</strong></p>

    <pre><code class="language-csharp">
Hashtable ht = new Hashtable();

ht.Add(1, "John");
ht.Add(2, "David");

string name = (string)ht[1];
    </code></pre>

    <p><strong>Dictionary Example</strong></p>

    <pre><code class="language-csharp">
Dictionary&lt;int, string&gt; users =
    new Dictionary&lt;int, string&gt;();

users.Add(1, "John");
users.Add(2, "David");

string name = users[1];
    </code></pre>

    <p><strong>Key Differences</strong></p>

    <ul>
        <li>Hashtable is non-generic; Dictionary is generic.</li>
        <li>Hashtable stores keys and values as object; Dictionary uses specific data types.</li>
        <li>Hashtable requires casting; Dictionary does not.</li>
        <li>Dictionary provides compile-time type safety.</li>
        <li>Dictionary avoids boxing and unboxing for value types.</li>
        <li>Dictionary generally offers better performance.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Hashtable is a legacy non-generic collection that stores object types,
        whereas Generic Collections like Dictionary&lt;TKey, TValue&gt; are
        type-safe, faster, and preferred in modern .NET applications.
    </div>
    
    
    
    `
  },
  "What is the null-coalescing operator (??) and null-conditional operator (?.)?": {
    "answer": `
    
    
    
    <p>
        The <strong>null-coalescing operator (??)</strong> returns the left-hand
        operand if it is not <strong>null</strong>; otherwise, it returns the
        right-hand operand. It is commonly used to provide default values.
    </p>

    <p>
        The <strong>null-conditional operator (?.)</strong> safely accesses
        members of an object. If the object is <strong>null</strong>, the
        operation stops and returns <strong>null</strong> instead of throwing
        a <strong>NullReferenceException</strong>.
    </p>

    <p><strong>Example</strong></p>

    <pre><code class="language-csharp">
string name = null;

string display = name ?? "Guest";
// Output: Guest

int? len = name?.Length;
// Output: null (No Exception)

Console.WriteLine(name?.ToUpper() ?? "No name");
// Output: No name
    </code></pre>

    <p><strong>Use Cases</strong></p>

    <ul>
        <li><strong>??</strong> - Assign a default value when an object is null.</li>
        <li><strong>?.</strong> - Safely access properties, methods, or fields without null checks.</li>
        <li>Both operators can be combined to write concise, null-safe code.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        The <strong>??</strong> operator provides a default value when an object
        is null, while the <strong>?.</strong> operator safely accesses object
        members without throwing a NullReferenceException. Together, they simplify
        null handling and improve code readability.
    </div>
    
    
    
    `
  },
  "What are init-only setters and what problem do they solve?": {
    "answer": `
    
    
    
    <p>
        <strong>Init-only setters</strong> were introduced in <strong>C# 9.0</strong>.
        They allow a property to be assigned only during <strong>object initialization</strong>
        or inside a constructor. Once the object is created, the property becomes
        <strong>read-only</strong> and cannot be modified.
    </p>

    <p>
        Init-only setters solve the problem of creating
        <strong>immutable objects</strong> while still allowing the convenient
        object initializer syntax. They are commonly used for
        <strong>DTOs, configuration objects, and records</strong>.
    </p>

    <p><strong>How init Works</strong></p>

    <pre><code class="language-text">
Object Creation
      │
      ▼
Initialize Properties
(using init)
      │
      ▼
Object Created
      │
      ▼
Properties Become Read-Only
    </code></pre>

    <p><strong>Example</strong></p>

    <pre><code class="language-csharp">
public class Order
{
    public int Id { get; init; }

    public string Product { get; init; }
}

var order = new Order
{
    Id = 1,
    Product = "Book"
};

// Compile-time Error
order.Id = 2;
    </code></pre>

    <p><strong>Benefits</strong></p>

    <ul>
        <li>Supports immutable object design.</li>
        <li>Allows object initializer syntax.</li>
        <li>Prevents accidental property modification.</li>
        <li>Improves thread safety.</li>
        <li>Ideal for DTOs, records, and configuration classes.</li>
    </ul>

    <p><strong>init vs set</strong></p>

    <ul>
        <li><strong>set</strong> - Property can be modified anytime.</li>
        <li><strong>init</strong> - Property can only be assigned during object creation.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Init-only setters allow properties to be assigned only during object
        initialization, providing immutable objects while retaining the simplicity
        of object initializer syntax. They are commonly used for DTOs, records,
        and configuration objects.
    </div>
    
    
    
    `
  },
  "Difference between ASP.NET Framework and ASP.NET Core": {
    "answer": `
    
    
    
    <p>
        <strong>ASP.NET Framework</strong> is the traditional Microsoft web
        framework that runs only on Windows and is tightly coupled with the
        .NET Framework. <strong>ASP.NET Core</strong> is a modern, lightweight,
        open-source, cross-platform framework for building cloud-native and
        high-performance web applications.
    </p>

    <p><strong>Architecture Overview</strong></p>

    <pre><code class="language-text">
ASP.NET Framework
       │
       ▼
.NET Framework
       │
       ▼
Windows Only
       │
       ▼
IIS


ASP.NET Core
       │
       ▼
.NET (.NET Core / .NET 5+)
       │
       ▼
Windows | Linux | macOS
       │
       ▼
Kestrel + IIS / Nginx / Apache
    </code></pre>

    <p><strong>Key Differences</strong></p>

    <ul>
        <li><strong>Platform</strong> - ASP.NET Framework runs only on Windows, whereas ASP.NET Core is cross-platform.</li>
        <li><strong>Performance</strong> - ASP.NET Core is significantly faster and optimized for modern applications.</li>
        <li><strong>Hosting</strong> - ASP.NET Framework uses IIS, whereas ASP.NET Core uses Kestrel and can also run behind IIS, Nginx, or Apache.</li>
        <li><strong>Dependency Injection</strong> - Built-in support in ASP.NET Core; external libraries are typically required in ASP.NET Framework.</li>
        <li><strong>Configuration</strong> - ASP.NET Framework uses Web.config, whereas ASP.NET Core uses appsettings.json and Program.cs.</li>
        <li><strong>Deployment</strong> - ASP.NET Core supports self-contained deployment and side-by-side runtime versions.</li>
        <li><strong>Middleware</strong> - ASP.NET Core uses a middleware pipeline; ASP.NET Framework uses the HTTP Module and HTTP Handler pipeline.</li>
        <li><strong>Cloud Support</strong> - ASP.NET Core is designed for cloud and microservices architectures.</li>
    </ul>

    <p><strong>Configuration Example</strong></p>

    <pre><code class="language-text">
ASP.NET Framework
-----------------
Web.config
Global.asax


ASP.NET Core
------------
Program.cs
appsettings.json
Middleware
    </code></pre>

    <p><strong>Advantages of ASP.NET Core</strong></p>

    <ul>
        <li>Cross-platform support.</li>
        <li>High performance.</li>
        <li>Built-in Dependency Injection.</li>
        <li>Built-in Middleware pipeline.</li>
        <li>Cloud-ready and container-friendly.</li>
        <li>Excellent support for Microservices and REST APIs.</li>
    </ul>

    <p><strong>Real-Time Example</strong></p>

    <p>
        In my current project, we migrated applications from
        <strong>ASP.NET Framework 3.5/4.x</strong> to a modern platform by
        upgrading frameworks and related libraries, improving browser
        compatibility, application performance, and maintainability.
        For new development, we use ASP.NET Core because of its better
        performance, built-in Dependency Injection, middleware pipeline,
        and cloud support.
    </p>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        ASP.NET Framework is a Windows-only web framework built on the .NET Framework,
        whereas ASP.NET Core is a modern, cross-platform, high-performance framework
        with built-in Dependency Injection, middleware, and cloud-native support.
    </div>
    
    
    
    `
  },
  "program to concatnate two list with alternative items.": {
    "answer": `
    <code>List<string> a1 = new() { "1", "2" };</code><br>
<code>List<string> a2 = new() { "a", "b", "c" };</code>
Output- 1a2bc


<pre><code>public class Example
{
    public void Process()
    {
        StringBuilder result = new StringBuilder();

int max = Math.Max(a1.Count, a2.Count);

for (int i = 0; i < max; i++)
{
    if (i < a1.Count)
        result.Append(a1[i]);

    if (i < a2.Count)
        result.Append(a2[i]);
}

Console.WriteLine(result);
    }
}</code></pre>
    `
  }
};
