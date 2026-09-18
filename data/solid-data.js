window.data.solid = {
  "Lis cove Substitution in SOLID Principle.": {
    "answer": `
    <table class='table table-bordered'><tr><th>public interface IPayment</th></tr><tr><td>{</td></tr><tr><td>void Pay(decimal amount);</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>public class CreditCardPayment : IPayment</td></tr><tr><td>{</td></tr><tr><td>public void Pay(decimal amount)</td></tr><tr><td>{</td></tr><tr><td>Console.WriteLine($&quot;Paid ₹{amount} using Credit Card&quot;);</td></tr><tr><td>}</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>public class UpiPayment : IPayment</td></tr><tr><td>{</td></tr><tr><td>public void Pay(decimal amount)</td></tr><tr><td>{</td></tr><tr><td>Console.WriteLine($&quot;Paid ₹{amount} using UPI&quot;);</td></tr><tr><td>}</td></tr><tr><td>}</td></tr></table>
    <table class='table table-bordered'><tr><th>public class PaymentService</th></tr><tr><td>{</td></tr><tr><td>public void ProcessPayment(IPayment payment)</td></tr><tr><td>{</td></tr><tr><td>payment.Pay(1000);</td></tr><tr><td>}</td></tr><tr><td>}</td></tr><tr><td></td></tr></table>
    <table class='table table-bordered'><tr><th>PaymentService service = new PaymentService();</th></tr><tr><td></td></tr><tr><td>service.ProcessPayment(new CreditCardPayment());</td></tr><tr><td>service.ProcessPayment(new UpiPayment());</td></tr></table>
    `
  },
  "What is the Singleton design pattern? What are the rules we have to follow?": {
    "answer": `
    <p>Singleton is a Creational Design Pattern that ensures only one instance of a class is created throughout the application&#x27;s lifetime and provides a global access point to that instance.</p>
    <p>It is used when exactly one object should be shared across the entire application, such as a Logger, Configuration Manager, or Cache Manager.</p>
    `
  },
  "Factory Design pattern? Write the code?": {
    "answer": `
    <p>The Factory Pattern is a Creational Design Pattern.</p>
    <p>It provides an interface for creating objects, but lets subclasses decide which class to instantiate.</p>
    <p>The main goal is to decouple object creation from business logic.</p>
    <p>Why Use It?</p>
    <p>Encapsulation of object creation → Client code doesn&#x27;t need to know the exact class.</p>
    <p>Flexibility → Easily extendable for new types.</p>
    <p>Loose coupling → Reduces dependency between classes.</p>
    <table class='table table-bordered'><tr><th>// Step 1: Define Product Interface</th></tr><tr><td>public interface IShape</td></tr><tr><td>{</td></tr><tr><td>void Draw();</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>// Step 2: Concrete Implementations</td></tr><tr><td>public class Circle : IShape</td></tr><tr><td>{</td></tr><tr><td>public void Draw() =&gt; Console.WriteLine(&quot;Drawing Circle&quot;);</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>public class Square : IShape</td></tr><tr><td>{</td></tr><tr><td>public void Draw() =&gt; Console.WriteLine(&quot;Drawing Square&quot;);</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>// Step 3: Factory Class</td></tr><tr><td>public static class ShapeFactory</td></tr><tr><td>{</td></tr><tr><td>public static IShape GetShape(string shapeType)</td></tr><tr><td>{</td></tr><tr><td>return shapeType.ToLower() switch</td></tr><tr><td>{</td></tr><tr><td>&quot;circle&quot; =&gt; new Circle(),</td></tr><tr><td>&quot;square&quot; =&gt; new Square(),</td></tr><tr><td>_ =&gt; throw new ArgumentException(&quot;Invalid shape type&quot;)</td></tr><tr><td>};</td></tr><tr><td>}</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>// Step 4: Client Code</td></tr><tr><td>class Program</td></tr><tr><td>{</td></tr><tr><td>static void Main()</td></tr><tr><td>{</td></tr><tr><td>IShape circle = ShapeFactory.GetShape(&quot;circle&quot;);</td></tr><tr><td>circle.Draw();  // Output: Drawing Circle</td></tr><tr><td></td></tr><tr><td>IShape square = ShapeFactory.GetShape(&quot;square&quot;);</td></tr><tr><td>square.Draw();  // Output: Drawing Square</td></tr><tr><td>}</td></tr><tr><td>}</td></tr></table>
    `
  },
  "Explain Repository Design pattern? What type of design pattern it is?": {
    "answer": `
    <p>The Repository Pattern is a design pattern that acts as an abstraction layer between the Business Logic and the Data Access Layer. It encapsulates all database operations, making the application easier to maintain, test, and extend.</p>
    <p>Instead of accessing Entity Framework directly from controllers, controllers interact with a repository interface, which hides the underlying data access implementation.</p>
    <p>Implementation Steps:</p>
    <p>Create a repository interface.</p>
    <p>Implement the repository using Entity Framework Core.</p>
    <p>Register the repository in Dependency Injection.</p>
    <p>Inject the repository into services or controllers.</p>
    `
  },
  "What is Design Pattern?": {
    "answer": `
    <p>Design pattern are time testes solutions for recurring architecture problems.</p>
Example:

Respository Pattern.<br>
Factory Pattern<br>
CQRS<br>

<strong>Types of Design Pattern</strong><br>
1.Creational - problems and solutions around object creation- Singlton, factory<br>
2.Behavioral - problems and solutions around communication between object -  Mediator<br>
3. Structural- Solving concerns around class structure and object composition.<br>
Adapter- match interfaces of diferent class <br>
Composite<br>
Decorator -  add responsibility to object dynamically.<br>
    `
  },
  "What is SRP (Single Responsibility Principle)?": {
    "answer": `
    <p>
        <strong>SRP (Single Responsibility Principle)</strong> is the first
        principle of <strong>SOLID</strong>. It states that a class should have
        <strong>only one responsibility</strong> or <strong>one reason to change</strong>.
    </p>

    <p>
        In other words, a class should focus on a single task. If a class handles
        multiple responsibilities, it becomes difficult to maintain, test, and
        extend.
    </p>

    <p><strong>Without SRP</strong></p>

    <pre><code class="language-text">
OrderService
      │
      ├── Validate Order
      ├── Save Order
      ├── Send Email
      ├── Generate Invoice
      └── Write Logs

Too Many Responsibilities
    </code></pre>

    <p><strong>With SRP</strong></p>

    <pre><code class="language-text">
OrderService
      │
      ├── Validate Order
      └── Save Order

EmailService
      │
      └── Send Email

InvoiceService
      │
      └── Generate Invoice

LoggerService
      │
      └── Write Logs
    </code></pre>

    <p><strong>Without SRP Example</strong></p>

    <pre><code class="language-csharp">
public class OrderService
{
    public void PlaceOrder()
    {
        // Validate Order

        // Save Order

        // Send Email

        // Generate Invoice
    }
}
    </code></pre>

    <p><strong>With SRP Example</strong></p>

    <pre><code class="language-csharp">
public class OrderService
{
    public void PlaceOrder()
    {
        // Save Order
    }
}

public class EmailService
{
    public void SendEmail() { }
}

public class InvoiceService
{
    public void GenerateInvoice() { }
}
    </code></pre>

    <p><strong>Benefits</strong></p>

    <ul>
        <li>Improves maintainability.</li>
        <li>Reduces code complexity.</li>
        <li>Makes unit testing easier.</li>
        <li>Promotes code reusability.</li>
        <li>Reduces the impact of changes.</li>
    </ul>

    <p><strong>Real-Time Example</strong></p>

    <p>
        In an e-commerce application, the <strong>OrderService</strong> should
        only manage order-related operations. Sending emails, generating invoices,
        and logging should be handled by separate services.
    </p>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        The Single Responsibility Principle states that a class should have only
        one responsibility or one reason to change. Each class should focus on a
        single functionality, making the application easier to maintain and test.
    </div>
    `
  },
  "What is OCP (Open/Closed Principle)?": {
    "answer": `
    <p>
        <strong>OCP (Open/Closed Principle)</strong> is the second principle of
        <strong>SOLID</strong>. It states that software entities such as classes,
        modules, and methods should be <strong>open for extension</strong> but
        <strong>closed for modification</strong>.
    </p>

    <p>
        This means we should be able to add new functionality without modifying
        existing, tested code. We typically achieve this using
        <strong>interfaces, abstract classes, and polymorphism</strong>.
    </p>

    <p><strong>Without OCP</strong></p>

    <pre><code class="language-text">
PaymentService
      │
      ├── Credit Card
      ├── UPI
      └── Net Banking

New Payment Method?
      │
      ▼
Modify Existing Class ❌
    </code></pre>

    <p><strong>With OCP</strong></p>

    <pre><code class="language-text">
            IPayment
               ▲
      ┌────────┼────────┐
      │        │        │
CreditCard   UPI   NetBanking
      │        │        │
      └────────┼────────┘
               ▼
        PaymentService

New Payment?
      │
      ▼
Create New Class ✔
    </code></pre>

    <p><strong>Without OCP Example</strong></p>

    <pre><code class="language-csharp">
public class PaymentService
{
    public void Pay(string paymentType)
    {
        if (paymentType == "Card")
        {
            // Card Payment
        }
        else if (paymentType == "UPI")
        {
            // UPI Payment
        }
    }
}
    </code></pre>

    <p><strong>With OCP Example</strong></p>

    <pre><code class="language-csharp">
public interface IPayment
{
    void Pay();
}

public class CardPayment : IPayment
{
    public void Pay()
    {
        Console.WriteLine("Card Payment");
    }
}

public class UpiPayment : IPayment
{
    public void Pay()
    {
        Console.WriteLine("UPI Payment");
    }
}

public class PaymentService
{
    public void ProcessPayment(IPayment payment)
    {
        payment.Pay();
    }
}
    </code></pre>

    <p><strong>Benefits</strong></p>

    <ul>
        <li>Existing code remains unchanged.</li>
        <li>Reduces the risk of introducing bugs.</li>
        <li>Improves maintainability.</li>
        <li>Supports scalability.</li>
        <li>Promotes polymorphism and loose coupling.</li>
    </ul>

    <p><strong>Real-Time Example</strong></p>

    <p>
        In an e-commerce application, when a new payment method such as
        <strong>Wallet</strong> or <strong>PayPal</strong> is introduced,
        we simply create a new class implementing
        <strong>IPayment</strong>. The existing
        <strong>PaymentService</strong> does not need to be modified.
    </p>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        The Open/Closed Principle states that software should be open for
        extension but closed for modification. New functionality should be
        added by extending existing code rather than changing tested code.
    </div>
    `
  },
  "Liskov Substitution Principle (LSP)": {
    "answer": `
    <p>
    The Child class should be able to implement all the method of the parent class 
    seamlessly and smoothly without any issues.<br>
        <strong>Liskov Substitution Principle (LSP)</strong> states that a
        derived (child) class should be able to replace its base (parent)
        class without changing the correctness or behavior of the application.
    </p>

    <p>
        In simple terms, if a class inherits from another class, it should
        behave like the parent class and should not break the existing
        functionality.
    </p>

    <p><strong>Real-Life Example:</strong></p>

    <p>
        If you know how to drive a car, you should be able to drive a
        <strong>Honda</strong>, <strong>Toyota</strong>, or
        <strong>Hyundai</strong> without learning a new way of driving.
        Each car can replace another because they all follow the same behavior.
    </p>

    <p><strong>Implementation Example:</strong></p>

    <pre><code class="language-csharp">
public abstract class Payment
{
    public abstract void Pay(decimal amount);
}

public class CreditCardPayment : Payment
{
    public override void Pay(decimal amount)
    {
        Console.WriteLine("Paid using Credit Card");
    }
}

public class UPIPayment : Payment
{
    public override void Pay(decimal amount)
    {
        Console.WriteLine("Paid using UPI");
    }
}
    </code></pre>

    <pre><code class="language-csharp">
Payment payment = new CreditCardPayment();
payment.Pay(1000);

payment = new UPIPayment();
payment.Pay(1000);
    </code></pre>

    <p>
        Both <strong>CreditCardPayment</strong> and
        <strong>UPIPayment</strong> can replace the
        <strong>Payment</strong> class without changing the client code.
        This follows the Liskov Substitution Principle.
    </p>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an e-commerce application, multiple payment methods such as
        Credit Card, UPI, and PayPal implement the same payment contract.
        The checkout process works with the base Payment type, so new payment
        methods can be introduced without changing the checkout logic.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Payment Gateway implementations.</li>
        <li>Notification providers (Email, SMS, Push).</li>
        <li>Storage providers (Local, Azure Blob, AWS S3).</li>
        <li>Logging providers.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Liskov Substitution Principle states that any child class should be able to replace its parent class without changing the application's behavior or breaking existing functionality.
    </div>
    `
  },
  "What is ISP (Interface Segregation Principle)?": {
    "answer": `
    <p>
        <strong>ISP (Interface Segregation Principle)</strong> is the fourth
        principle of <strong>SOLID</strong>. It states that
        <strong>clients should not be forced to depend on interfaces they do not use.</strong>
    </p>

    <p>
        Instead of creating one large interface with many methods, we should
        create multiple small and specific interfaces so that each class
        implements only the methods it actually needs.
    </p>

    <p><strong>Without ISP</strong></p>

    <pre><code class="language-text">
        IWorker
           │
   ┌───────┴────────┐
   │                │
Developer       Robot
   │                │
Work()          Work()
Eat()  ✔        Eat() ❌
    </code></pre>

    <p><strong>With ISP</strong></p>

    <pre><code class="language-text">
      IWork
         ▲
         │
   Developer
      Robot

      IEat
        ▲
        │
   Developer
    </code></pre>

    <p><strong>Without ISP Example</strong></p>

    <pre><code class="language-csharp">
public interface IWorker
{
    void Work();
    void Eat();
}

public class Robot : IWorker
{
    public void Work()
    {
        Console.WriteLine("Robot Working");
    }

    public void Eat()
    {
        throw new NotImplementedException();
    }
}
    </code></pre>

    <p><strong>With ISP Example</strong></p>

    <pre><code class="language-csharp">
public interface IWork
{
    void Work();
}

public interface IEat
{
    void Eat();
}

public class Developer : IWork, IEat
{
    public void Work()
    {
        Console.WriteLine("Coding...");
    }

    public void Eat()
    {
        Console.WriteLine("Having Lunch");
    }
}

public class Robot : IWork
{
    public void Work()
    {
        Console.WriteLine("Robot Working");
    }
}
    </code></pre>

    <p><strong>Benefits</strong></p>

    <ul>
        <li>Smaller and focused interfaces.</li>
        <li>Reduces unnecessary implementation.</li>
        <li>Improves maintainability.</li>
        <li>Promotes loose coupling.</li>
        <li>Makes code easier to extend and test.</li>
    </ul>

    <p><strong>Real-Time Example</strong></p>

    <p>
        In an e-commerce application, instead of creating one
        <strong>IUserService</strong> interface containing methods like
        Register(), Login(), PlaceOrder(), CancelOrder(), GenerateReport(),
        and ApproveRefund(), split them into smaller interfaces such as
        <strong>IAuthentication</strong>,
        <strong>IOrderService</strong>, and
        <strong>IReportService</strong>.
        Each class implements only the interfaces it requires.
    </p>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        The Interface Segregation Principle states that a class should not be
        forced to implement methods it does not use. Large interfaces should be
        split into smaller, more specific interfaces.
    </div>
    `
  },
  "What is DIP (Dependency Inversion Principle)?": {
    "answer": `
    <p>
        <strong>DIP (Dependency Inversion Principle)</strong> is the fifth and
        final principle of <strong>SOLID</strong>. It states that
        <strong>high-level modules should not depend on low-level modules.
        Both should depend on abstractions (interfaces).</strong>
    </p>

    <p>
        In simple terms, instead of directly creating objects using
        <strong>new</strong>, classes should depend on interfaces.
        The actual implementation is provided through
        <strong>Dependency Injection (DI)</strong>.
    </p>

    <p><strong>Without DIP</strong></p>

    <pre><code class="language-text">
OrderService
      │
      ▼
EmailService

Tightly Coupled
    </code></pre>

    <p><strong>With DIP</strong></p>

    <pre><code class="language-text">
          INotification
                ▲
        ┌───────┴────────┐
        │                │
 EmailService      SmsService
        │                │
        └───────┬────────┘
                ▼
          OrderService

Loosely Coupled
    </code></pre>

    <p><strong>Without DIP Example</strong></p>

    <pre><code class="language-csharp">
public class OrderService
{
    private EmailService emailService =
        new EmailService();

    public void PlaceOrder()
    {
        emailService.Send();
    }
}
    </code></pre>

    <p><strong>With DIP Example</strong></p>

    <pre><code class="language-csharp">
public interface INotification
{
    void Send();
}

public class EmailService : INotification
{
    public void Send()
    {
        Console.WriteLine("Email Sent");
    }
}

public class SmsService : INotification
{
    public void Send()
    {
        Console.WriteLine("SMS Sent");
    }
}

public class OrderService
{
    private readonly INotification notification;

    public OrderService(INotification notification)
    {
        this.notification = notification;
    }

    public void PlaceOrder()
    {
        notification.Send();
    }
}
    </code></pre>

    <p><strong>Benefits</strong></p>

    <ul>
        <li>Reduces tight coupling.</li>
        <li>Improves flexibility.</li>
        <li>Makes unit testing easier using mock implementations.</li>
        <li>Supports Dependency Injection.</li>
        <li>Allows implementations to change without modifying business logic.</li>
    </ul>

    <p><strong>Real-Time Example</strong></p>

    <p>
        In an e-commerce application, <strong>OrderService</strong> depends on
        the <strong>INotification</strong> interface instead of directly
        depending on <strong>EmailService</strong>. If the business later
        requires SMS, WhatsApp, or Push Notifications, we simply create new
        implementations without changing <strong>OrderService</strong>.
    </p>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        The Dependency Inversion Principle states that high-level modules should
        depend on abstractions rather than concrete implementations. This reduces
        coupling and is typically achieved using interfaces and Dependency Injection.
    </div>
    `
  },
  "SOLID Principles with Real-Life Examples": {
    "answer": `
    <p>
        <strong>SOLID</strong> is a set of five object-oriented design principles
        that help developers build software that is maintainable, scalable,
        flexible, and easy to test.
    </p>

    <p><strong>S - Single Responsibility Principle (SRP)</strong></p>

    <p>
        A class should have only <strong>one responsibility</strong> or one reason
        to change.
    </p>

    <p><strong>Real-Life Example:</strong></p>

    <p>
        A <strong>Teacher</strong> teaches students, while the
        <strong>Account Department</strong> manages salaries.
        A teacher should not be responsible for payroll.
    </p>

    <hr>

    <p><strong>O - Open/Closed Principle (OCP)</strong></p>

    <p>
        Software entities should be <strong>open for extension</strong> but
        <strong>closed for modification</strong>.
    </p>

    <p><strong>Real-Life Example:</strong></p>

    <p>
        A mobile phone charger works with different mobile brands.
        You can buy a new phone without changing the charger design.
        The system is extended without modifying the existing charger.
    </p>

    <hr>

    <p><strong>L - Liskov Substitution Principle (LSP)</strong></p>

    <p>
        A derived class should be able to replace its base class without
        changing the application's behavior.
    </p>

    <p><strong>Real-Life Example:</strong></p>

    <p>
        Any car can be driven by someone who knows how to drive.
        Whether it's a Honda or a Toyota, the driver should not need to
        change the way they drive.
    </p>

    <hr>

    <p><strong>I - Interface Segregation Principle (ISP)</strong></p>

    <p>
        Clients should not be forced to implement methods they do not use.
    </p>

    <p><strong>Real-Life Example:</strong></p>

    <p>
        A printer should not be forced to support scanning or faxing.
        A simple printer should only implement printing functionality.
    </p>

    <hr>

    <p><strong>D - Dependency Inversion Principle (DIP)</strong></p>

    <p>
        High-level modules should depend on abstractions rather than concrete
        implementations.
    </p>

    <p><strong>Real-Life Example:</strong></p>

    <p>
        A person plugs a laptop into any compatible power socket without
        knowing how electricity is generated. The laptop depends on the
        power interface, not on the power plant.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        SOLID principles help build maintainable, loosely coupled, scalable,
        and easily testable applications by following five object-oriented
        design principles.
    </div>
    `
  },
  "Repository Design Pattern in ASP.NET Core": {
    "answer": `
    <p>
        The <strong>Repository Pattern</strong> is a design pattern that
        acts as an abstraction layer between the Business Logic and the
        Data Access Layer. It encapsulates all database operations,
        making the application easier to maintain, test, and extend.
    </p>

    <p>
        Instead of accessing Entity Framework directly from controllers,
        controllers interact with a repository interface, which hides the
        underlying data access implementation.
    </p>

    <p><strong>Implementation Steps:</strong></p>

    <ul>
        <li>Create a repository interface.</li>
        <li>Implement the repository using Entity Framework Core.</li>
        <li>Register the repository in Dependency Injection.</li>
        <li>Inject the repository into services or controllers.</li>
    </ul>

    <p><strong>Implementation Example:</strong></p>

    <pre><code class="language-csharp">
// Repository Interface
public interface IEmployeeRepository
{
    Task&lt;Employee&gt; GetByIdAsync(int id);
    Task AddAsync(Employee employee);
}
    </code></pre>

    <pre><code class="language-csharp">
// Repository Implementation
public class EmployeeRepository : IEmployeeRepository
{
    private readonly AppDbContext _context;

    public EmployeeRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task&lt;Employee&gt; GetByIdAsync(int id)
    {
        return await _context.Employees.FindAsync(id);
    }

    public async Task AddAsync(Employee employee)
    {
        _context.Employees.Add(employee);
        await _context.SaveChangesAsync();
    }
}
    </code></pre>

    <pre><code class="language-csharp">
// Register DI
builder.Services.AddScoped&lt;IEmployeeRepository, EmployeeRepository&gt;();
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an Employee Management System, the controller calls
        <strong>IEmployeeRepository</strong> instead of directly using
        Entity Framework. If the data source changes from SQL Server
        to another database, only the repository implementation changes,
        while the controller and business logic remain unchanged.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>ASP.NET Core Web APIs.</li>
        <li>Entity Framework Core applications.</li>
        <li>Microservices.</li>
        <li>Applications requiring unit testing.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Repository Pattern separates business logic from data access by encapsulating database operations behind an interface, improving maintainability, testability, and flexibility.
    </div>
    `
  },
  "Singleton Design Pattern in C#": {
    "answer": `
    <p>
        The <strong>Singleton Design Pattern</strong> ensures that a class has
        <strong>only one instance</strong> throughout the application's lifetime
        and provides a global point of access to that instance.
    </p>

    <p><strong>Characteristics:</strong></p>

    <ul>
        <li>Only one object is created.</li>
        <li>Global access to the object.</li>
        <li>Private constructor prevents external instantiation.</li>
        <li>Static property returns the single instance.</li>
    </ul>

    <p><strong>Thread-Safe Singleton Example</strong></p>

    <pre><code class="language-csharp">
public sealed class Logger
{
    private static Logger _instance;

    private Logger()
    {
    }

    public static Logger GetInstance()
    {
        if (_instance == null)
        {
            _instance = new Logger();
        }

        return _instance;
    }

    public void Log(string message)
    {
        Console.WriteLine(message);
    }
}
    <p>Usage:</p>
    Logger logger1 = Logger.GetInstance();
    </code></pre>
    <p><strong>Real-Time Example:</strong></p>

    <p>
        A logging service is shared by the entire application.
        Instead of creating multiple Logger objects, a Singleton
        ensures that all components use the same logging instance.
    </p>

    <p><strong>Common Use Cases:</strong></p>

    <ul>
        <li>Logging.</li>
        <li>Configuration Manager.</li>
        <li>Cache Manager.</li>
        <li>Application Settings.</li>
        <li>Memory Cache.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Singleton ensures that only one instance of a class exists and provides
        a global access point to that instance.
    </div>
    `
  },
  "Factory Design Pattern in C#": {
    "answer": `
    <p>
        The <strong>Factory Design Pattern</strong> is a Creational Design
        Pattern that creates objects without exposing the object creation
        logic to the client. Instead of using the <code>new</code> keyword
        directly, the client requests an object from a Factory class.
    </p>

    <p><strong>Advantages:</strong></p>

    <ul>
        <li>Encapsulates object creation.</li>
        <li>Reduces tight coupling.</li>
        <li>Makes code easier to maintain and extend.</li>
        <li>Supports the Open/Closed Principle.</li>
    </ul>

    <p><strong>Step 1 - Create Interface</strong></p>

    <pre><code class="language-csharp">
public interface INotification
{
    void Send();
}
    </code></pre>

    <p><strong>Step 2 - Implement Classes</strong></p>

    <pre><code class="language-csharp">
public class EmailNotification : INotification
{
    public void Send()
    {
        Console.WriteLine("Email Sent");
    }
}

public class SmsNotification : INotification
{
    public void Send()
    {
        Console.WriteLine("SMS Sent");
    }
}
    </code></pre>

    <p><strong>Step 3 - Create Factory</strong></p>

    <pre><code class="language-csharp">
public class NotificationFactory
{
    public static INotification Create(string type)
    {
        return type.ToLower() switch
        {
            "email" => new EmailNotification(),
            "sms" => new SmsNotification(),
            _ => throw new ArgumentException("Invalid notification type")
        };
    }
}
    </code></pre>

    <p><strong>Step 4 - Client Code</strong></p>

    <pre><code class="language-csharp">
INotification notification =
    NotificationFactory.Create("email");

notification.Send();
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an e-commerce application, different notification providers
        (Email, SMS, Push Notification) can be created through a Factory
        without changing the client code.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        The Factory Pattern centralizes object creation and returns objects
        through a common interface without exposing the creation logic to
        the client.
    </div>
    `
  },
  "Explain Design Patterns. Which Design Patterns have you used in your application?": {
    "answer": `
    <p>
        A <strong>Design Pattern</strong> is a proven and reusable solution to
        commonly occurring software design problems. It is not a ready-made code,
        but a best practice or template that helps developers build applications
        that are maintainable, scalable, loosely coupled, and easy to test.
    </p>

    <p><strong>Design Pattern Categories</strong></p>

    <pre><code class="language-text">
Design Patterns
      │
      ├── Creational
      │      ├── Singleton
      │      ├── Factory
      │      └── Builder
      │
      ├── Structural
      │      ├── Adapter
      │      ├── Facade
      │      └── Decorator
      │
      └── Behavioral
             ├── Observer
             ├── Strategy
             └── Command
    </code></pre>

    <p><strong>Design Patterns I Have Used</strong></p>

    <ul>
        <li>Repository Pattern</li>
        <li>Dependency Injection (DI)</li>
        <li>Singleton Pattern</li>
        <li>Factory Pattern</li>
        <li>Observer Pattern (RxJS Observables)</li>
        <li>Mediator Pattern (MediatR in .NET Core, if applicable)</li>
    </ul>

    <p><strong>Real-Time Examples</strong></p>

    <ul>
        <li><strong>Repository Pattern</strong> - Used to separate business logic from data access.</li>
        <li><strong>Dependency Injection</strong> - Used to inject services into controllers and components.</li>
        <li><strong>Singleton Pattern</strong> - Used for services like logging, configuration, and caching.</li>
        <li><strong>Factory Pattern</strong> - Used to create objects based on runtime conditions.</li>
        <li><strong>Observer Pattern</strong> - Used in Angular with RxJS Observables and Subjects.</li>
    </ul>

    <p><strong>Benefits</strong></p>

    <ul>
        <li>Promotes code reusability.</li>
        <li>Reduces tight coupling.</li>
        <li>Improves maintainability.</li>
        <li>Makes applications easier to test.</li>
        <li>Supports scalable application architecture.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Design patterns are reusable solutions to common software design problems.
        In my projects, I have primarily used Repository Pattern, Dependency Injection,
        Singleton, Factory, and the Observer Pattern with RxJS in Angular.
    </div>
    `
  },
  "What is the Observer Design Pattern?": {
    "answer": `
    <p>
        The <strong>Observer Design Pattern</strong> is a <strong>Behavioral Design Pattern</strong>
        in which one object (called the <strong>Subject</strong>) maintains a list of dependent
        objects (called <strong>Observers</strong>) and automatically notifies them whenever
        its state changes.
    </p>

    <p>
        It establishes a <strong>one-to-many relationship</strong>, meaning one subject can have
        multiple observers listening for changes.
    </p>

    <p><strong>Observer Pattern Flow</strong></p>

    <pre><code class="language-text">
                    Subject
              (Order Service)
                     │
          Order Status Changed
                     │
             Notify All Observers
                     │
      ┌──────────────┼──────────────┐
      ▼              ▼              ▼
 Email Service   SMS Service   Audit Service
    </code></pre>

    <p><strong>When do we use it?</strong></p>

    <ul>
        <li>When multiple objects should react automatically to a change.</li>
        <li>To reduce tight coupling between components.</li>
        <li>For event-driven applications.</li>
        <li>Notification systems.</li>
        <li>Logging, auditing, caching, messaging, etc.</li>
    </ul>

    <p><strong>Real-Time Scenario (.NET Core)</strong></p>

    <p>
        Consider an <strong>E-Commerce Application</strong>.
        When an order is placed successfully:
    </p>

    <ul>
        <li>Email Service should send an email.</li>
        <li>SMS Service should send a message.</li>
        <li>Audit Service should write logs.</li>
    </ul>

    <p>
        Instead of OrderService directly calling all these services,
        it simply notifies the observers.
    </p>

    <hr>

    <p><strong>Step 1 - Observer Interface</strong></p>

    <pre><code class="language-csharp">
public interface IOrderObserver
{
    void Update(Order order);
}
    </code></pre>

    <p><strong>Step 2 - Model</strong></p>

    <pre><code class="language-csharp">
public class Order
{
    public int Id { get; set; }

    public string CustomerName { get; set; }

    public decimal Amount { get; set; }
}
    </code></pre>

    <p><strong>Step 3 - Email Observer</strong></p>

    <pre><code class="language-csharp">
public class EmailService : IOrderObserver
{
    public void Update(Order order)
    {
        Console.WriteLine(
            $"Email sent to {order.CustomerName} for Order {order.Id}");
    }
}
    </code></pre>

    <p><strong>Step 4 - SMS Observer</strong></p>

    <pre><code class="language-csharp">
public class SmsService : IOrderObserver
{
    public void Update(Order order)
    {
        Console.WriteLine(
            $"SMS sent for Order {order.Id}");
    }
}
    </code></pre>

    <p><strong>Step 5 - Audit Observer</strong></p>

    <pre><code class="language-csharp">
public class AuditService : IOrderObserver
{
    public void Update(Order order)
    {
        Console.WriteLine(
            $"Audit Log Created for Order {order.Id}");
    }
}
    </code></pre>

    <p><strong>Step 6 - Subject (OrderService)</strong></p>

    <pre><code class="language-csharp">
public class OrderService
{
    private readonly List&lt;IOrderObserver&gt; _observers = new();

    public void Subscribe(IOrderObserver observer)
    {
        _observers.Add(observer);
    }

    public void Unsubscribe(IOrderObserver observer)
    {
        _observers.Remove(observer);
    }

    public void PlaceOrder(Order order)
    {
        Console.WriteLine("Order Placed Successfully");

        Notify(order);
    }

    private void Notify(Order order)
    {
        foreach (var observer in _observers)
        {
            observer.Update(order);
        }
    }
}
    </code></pre>

    <p><strong>Step 7 - Program.cs</strong></p>

    <pre><code class="language-csharp">
var orderService = new OrderService();

orderService.Subscribe(new EmailService());

orderService.Subscribe(new SmsService());

orderService.Subscribe(new AuditService());

var order = new Order
{
    Id = 101,
    CustomerName = "John",
    Amount = 2500
};

orderService.PlaceOrder(order);
    </code></pre>

    <p><strong>Output</strong></p>

    <pre><code class="language-text">
Order Placed Successfully

Email sent to John for Order 101

SMS sent for Order 101

Audit Log Created for Order 101
    </code></pre>

    <p><strong>How it Works</strong></p>

    <ol>
        <li>User places an order.</li>
        <li>OrderService creates the order.</li>
        <li>OrderService calls Notify().</li>
        <li>Notify() loops through all subscribed observers.</li>
        <li>EmailService sends email.</li>
        <li>SmsService sends SMS.</li>
        <li>AuditService creates log.</li>
        <li>If tomorrow a WhatsAppService is introduced, simply create another observer and subscribe it. No changes are required in OrderService.</li>
    </ol>

    <p><strong>Advantages</strong></p>

    <ul>
        <li>Loose coupling between Subject and Observers.</li>
        <li>Easy to add new functionality.</li>
        <li>Follows the Open/Closed Principle.</li>
        <li>Highly scalable.</li>
        <li>Ideal for event-driven architectures.</li>
    </ul>
    `
  }
};
