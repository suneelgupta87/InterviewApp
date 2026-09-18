window.data.angular = {
  "What is the component in Angular?": {
    "answer": `
    <ul>
        <li>A Component is the basic building block of an Angular application.</li>
        <li>It controls a specific part of the UI and contains the logic required for that UI.</li>
        <li>A component generally consists of:</li>
    </ul>
    <p>TypeScript class → contains business/UI logic.</p>
    <p>HTML template → defines the UI.</p>
    <p>CSS/SCSS → defines the styling.</p>
    <p>Decorator (@Component) → tells Angular that the class is a component.</p>
    <ul>
        <li>Components help us divide a large application into small, reusable and maintainable UI parts.Suppose there is class in angular then how to make it as component in angular?</li>
    </ul>
    `
  },
  "Observable vs Promise": {
    "answer": `
    <p>Both Observable and Promise are used for handling asynchronous operations in Angular. The main difference is that a Promise returns one value only, whereas an Observable can emit(return) multiple values (stream of data) over time.You can subscribe and unsubscribes stream but in promise, you cannot cancel the promise.</p>
    `
  },
  "Scope of dependency injection in angular?": {
    "answer": `
    <p>The scope of Dependency Injection (DI) in Angular defines how long a service instance lives and where that instance can be shared.</p>
    <p>Angular mainly provides DI at these levels:</p>
    <p>Root level - Service is available throughout the application and normally a singleton.  @Injetible{ providedIn:root}</p>
    <p>Module level - Service is available to components/services within that module.</p>
    <p>Component level - A new service instance is created for that component and its child components.</p>
    <p>Element/Directive level - A service can also be provided specifically for a directive or component instance.</p>
    `
  },
  "What is RxJs Library?": {
    "answer": `
    <p>RxJS (Reactive Extensions for JavaScript) is a reactive programming library used in Angular to work with asynchronous data streams.</p>
    <p>It provides Observables, Observers, and Operators to efficiently handle asynchronous operations such as HTTP requests, user events, routing, WebSockets, and timers.</p>
    <p>RxJS Operators are functions used to transform, filter, combine, or handle data emitted by an Observable. Operators are chained using the pipe() method.</p>
    <pre><code>this.http.get(&#x27;/api/employees&#x27;)</code></pre>
    <pre><code>.pipe(</code></pre>
    <pre><code>map(data =&gt; data),</code></pre>
    <pre><code>catchError(err =&gt; throwError(() =&gt; err))</code></pre>
    <pre><code>)</code></pre>
    <pre><code>.subscribe();</code></pre>
    <p>Most Common Operators</p>
    <table class='table table-bordered'><tr><th>Operator</th><th>Purpose</th><th>Real-Time Example</th></tr><tr><td>map()</td><td>Transform data</td><td>Format API response</td></tr><tr><td>filter()</td><td>Filter data</td><td>Active employees only</td></tr><tr><td>tap()</td><td>Logging / Debugging</td><td>Log API response</td></tr><tr><td>switchMap()</td><td>Cancel previous request</td><td>Search AutoComplete</td></tr><tr><td>mergeMap()</td><td>Run requests in parallel</td><td>Load multiple employee details</td></tr><tr><td>concatMap()</td><td>Run requests sequentially</td><td>Upload multiple files</td></tr><tr><td>catchError()</td><td>Handle errors</td><td>API failure</td></tr><tr><td>retry()</td><td>Retry failed requests</td><td>Network timeout</td></tr><tr><td>debounceTime()</td><td>Delay rapid events</td><td>Search box</td></tr><tr><td>distinctUntilChanged()</td><td>Ignore duplicate values</td><td>Avoid duplicate API calls</td></tr><tr><td>forkJoin()</td><td>Wait for multiple APIs</td><td>Dashboard loading</td></tr><tr><td>combineLatest()</td><td>Combine latest values</td><td>Filters + Search</td></tr></table>
    <p>subscribe() is a method used to receive data from an Observable. It starts the Observable execution and allows you to handle emitted values, errors, and completion events.</p>
    `
  },
  "Suppose we have multiple api calling from angular then if a api fail then how to use retry p...": {
    "answer": `
    <p>API calls are handled using HttpClient, which returns RxJS Observables. We can implement retry logic using the RxJS retry() operator.</p>
    <p>If an API call fails due to a temporary/network error, retry() can automatically call the API again.</p>
    <p>We can specify how many times we want to retry.</p>
    <p>For more advanced scenarios, we can use retryWhen() to apply custom retry conditions or delays.</p>
    <p>I would generally implement common retry logic in an HTTP interceptor, rather than writing the same retry code in every component/service.</p>
    <p>We should not blindly retry every error. For example, 400, 401, or 403 normally should not be retried.</p>
    <table class='table table-bordered'><tr><th>import { HttpErrorResponse, HttpInterceptorFn } from &#x27;@angular/common/http&#x27;;</th></tr><tr><td>import { retry } from &#x27;rxjs/operators&#x27;;</td></tr><tr><td></td></tr><tr><td>export const retryInterceptor: HttpInterceptorFn = (req, next) =&gt; {</td></tr><tr><td></td></tr><tr><td>return next(req).pipe(</td></tr><tr><td>retry({</td></tr><tr><td>count: 2,</td></tr><tr><td>delay: (error: HttpErrorResponse) =&gt; {</td></tr><tr><td>if (error.status &gt;= 500 || error.status === 0) {</td></tr><tr><td>return 1000; // retry after 1 second</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>throw error; // don&#x27;t retry 400, 401, 403, etc.</td></tr><tr><td>}</td></tr><tr><td>})</td></tr><tr><td>);</td></tr><tr><td>};</td></tr></table>
    `
  },
  "When web API return 401 error then how to redirect it to login screen?": {
    "answer": `
    <table class='table table-bordered'><tr><th>import { HttpInterceptorFn } from &#x27;@angular/common/http&#x27;;</th></tr><tr><td>import { inject } from &#x27;@angular/core&#x27;;</td></tr><tr><td>import { Router } from &#x27;@angular/router&#x27;;</td></tr><tr><td>import { catchError, throwError } from &#x27;rxjs&#x27;;</td></tr><tr><td></td></tr><tr><td>export const authInterceptor: HttpInterceptorFn = (req, next) =&gt; {</td></tr><tr><td>const router = inject(Router);</td></tr><tr><td>return next(req).pipe(</td></tr><tr><td>catchError(error =&gt; {</td></tr><tr><td>if (error.status === 401) {</td></tr><tr><td></td></tr><tr><td>// Remove expired/invalid token</td></tr><tr><td>localStorage.removeItem(&#x27;token&#x27;);</td></tr><tr><td></td></tr><tr><td>// Redirect to login</td></tr><tr><td>router.navigate([&#x27;/login&#x27;]);</td></tr><tr><td>}</td></tr><tr><td></td></tr><tr><td>return throwError(() =&gt; error);</td></tr><tr><td>})</td></tr><tr><td>);</td></tr><tr><td>};</td></tr></table>
    `
  },
  "How to connect API within your angular projects?": {
    "answer": `
    <p>In Angular, we connect to backend APIs using HttpClient.We create service class and import HttpClientModule or provide HttpClient and inject httpclient dependency and call methods like get(), post(), put() and delete().</p>
    <table class='table table-bordered'><tr><th>@Injectable({</th></tr><tr><td>providedIn: &#x27;root&#x27;</td></tr><tr><td>})</td></tr><tr><td>export class UserService {</td></tr><tr><td>constructor(private http: HttpClient) {}</td></tr><tr><td>getUsers() {</td></tr><tr><td>return this.http.get(&#x27;/api/users&#x27;);</td></tr><tr><td>}</td></tr><tr><td>getUserById(id: number) {</td></tr><tr><td>return this.http.get(&#x27;/api/users/\${id}&#x27;);</td></tr><tr><td>}</td></tr><tr><td>}</td></tr></table>
    <p>The component subscribes to the Observable or uses async pipe to consume the response.</p>
    <table class='table table-bordered'><tr><th>export class UserComponent {</th></tr><tr><td>users: any[] = [];</td></tr><tr><td>constructor(private userService: UserService) {}</td></tr><tr><td>loadUsers() {</td></tr><tr><td>this.userService.getUsers().subscribe(response =&gt; {</td></tr><tr><td>this.users = response as any[];</td></tr><tr><td>});</td></tr><tr><td>}</td></tr><tr><td>}</td></tr></table>
    `
  },
  "If angular application loading slow then what you will check and how to handle it?": {
    "answer": `
    <p>First, I will identify whether the slowness is coming from the browser, Angular application, API calls, or network. Then I will optimize the specific bottleneck.</p>
    <p>Browser Performance -Browser DevTool , which resources are taking more time. Check JavaScript bundle size and loading time.</p>
    <p>Bundle Size</p>
    <p>Check whether the application has large JS/CSS bundles.</p>
    <p>Use lazy loading for modules/routes.</p>
    <p>Remove unused libraries and dependencies.</p>
    <p>API Performance</p>
    <p>Check API response time in the Network tab.</p>
    <p>If API is slow, optimize the backend/API/database.</p>
    <p>Avoid calling unnecessary APIs during application startup.</p>
    <p>Angular Rendering</p>
    <p>Avoid unnecessary component re-rendering.</p>
    <p>Use ChangeDetectionStrategy.OnPush where appropriate.</p>
    <p>Use trackBy with *ngFor/appropriate tracking for lists.</p>
    <p>Avoid heavy calculations directly inside templates.</p>
    <p>Lazy Loading</p>
    <p>Load only the code required for the current page.</p>
    <p>Load other modules/components when the user navigates to them.</p>
    <p>Images and Static Files</p>
    <p>Compress large images.</p>
    <p>Use modern image formats where appropriate.</p>
    <p>Use caching/CDN for static content.</p>
    <p>Caching</p>
    <p>Use browser/server caching where appropriate.</p>
    <p>Cache data that doesn&#x27;t change frequently.</p>
    <p>Network</p>
    <p>Check slow network requests, DNS, server response time and large files.</p>
    <p>Use compression such as Gzip/Brotli where supported.</p>
    `
  },
  "What is the databinding in angular?": {
    "answer": `
    <p>Data Binding is the mechanism that synchronizes data between the Component (TypeScript) and the View (HTML). It allows data to flow from the component to the view, from the view to the component, or in both directions.</p>
    <p>Types of Data Binding:</p>
    <p>Interpolation - Display data in the view using {{ }}.</p>
    <p>Property Binding - Bind component values to HTML element properties.</p>
    <p>Event Binding - Capture user actions such as clicks and key presses.</p>
    <p>Two-Way Binding - Synchronize data between the component and the view using ngModel.</p>
    `
  },
  "A user facing an issue on angular UI but not all users then how to trace the issue?": {
    "answer": `
    <p>If the issue is happening only for a specific user, I first try to reproduce it using the same user, browser and environment. Then I check browser console/network logs, API responses and user-specific data or permissions. I also use a Correlation ID/User ID to trace the request in backend logs and monitoring tools.&quot;</p>
    <p>Key points:</p>
    <p>Reproduce with same user/browser/environment</p>
    <p>Check Console &amp; Network in DevTools</p>
    <p>Check user-specific data/roles/permissions</p>
    <p>Trace API using Correlation ID</p>
    <p>Check centralized logs &amp; Application Insights</p>
    <p>Compare with a working user&#x27;s request/data</p>
    `
  },
  "In angular application, suppose you are calling an API1 and you need to pass some details in...": {
    "answer": `
    <p>In Angular, I would use HttpHeaders because headers are immutable. For API1, I create a request with the required header. For API2, I create a new request without that header. If the header is being added globally through an HTTP Interceptor, I can add a condition so that it is added only for API1.</p>
    <table class='table table-bordered'><tr><th>// API1 - header required</th></tr><tr><td>const headers = new HttpHeaders({</td></tr><tr><td>&#x27;X-Custom-Header&#x27;: &#x27;value&#x27;</td></tr><tr><td>});</td></tr><tr><td>this.http.get(&#x27;/api1&#x27;, { headers });</td></tr><tr><td></td></tr><tr><td>// API2 - header not required</td></tr><tr><td>this.http.get(&#x27;/api2&#x27;);</td></tr></table>
    `
  },
  "How to manage state in Angular?": {
    "answer": `
    <ul>
        <li>State means the data or information that an Angular application needs to maintain and share between components.</li>
        <li>In Angular, state can be managed at different levels depending on the size and complexity of the application.</li>
        <li>For simple state, I can use component properties and @Input() / @Output().</li>
        <li>For shared state, I can use a service with RxJS BehaviorSubject or Signals.</li>
        <li>For large and complex applications, I can use centralized state management such as NgRx.</li>
    </ul>
    `
  },
  "What is SignalR in Angular?": {
    "answer": `
    <p>SignalR is a real-time communication library from Microsoft. In an Angular application, it allows the server to push data to the client immediately without the client continuously polling the API.</p>
    <ul>
        <li>Angular connects to a SignalR Hub.</li>
        <li>Server can push messages/data to Angular instantly.</li>
        <li>Angular receives the message and updates the UI.</li>
        <li>It is useful when data changes frequently.</li>
    </ul>
    `
  },
  "Angular application life cycle?": {
    "answer": `
    <ul>
        <li>At application start up, Angular bootstraps the root component and builds the component tree.</li>
        <li>For each component, Angular runs lifecycle hooks at specific stages component life cycles such as creation, initialization, change detection, rendering, and destruction.</li>
    </ul>
    <pre><code>Constructor</code></pre>
    <pre><code>│</code></pre>
    <pre><code>▼</code></pre>
    <pre><code>ngOnChanges</code></pre>
    <pre><code>│</code></pre>
    <pre><code>▼</code></pre>
    <pre><code>ngOnInit</code></pre>
    <pre><code>│</code></pre>
    <pre><code>▼</code></pre>
    <pre><code>ngDoCheck</code></pre>
    <pre><code>│</code></pre>
    <pre><code>▼</code></pre>
    <pre><code>ngAfterContentInit</code></pre>
    <pre><code>│</code></pre>
    <pre><code>▼</code></pre>
    <pre><code>ngAfterContentChecked</code></pre>
    <pre><code>│</code></pre>
    <pre><code>▼</code></pre>
    <pre><code>ngAfterViewInit</code></pre>
    <pre><code>│</code></pre>
    <pre><code>▼</code></pre>
    <pre><code>ngAfterViewChecked</code></pre>
    <pre><code>│</code></pre>
    <pre><code>▼</code></pre>
    <pre><code>ngOnDestroy</code></pre>
    `
  },
  "How to component communicate in angular?": {
    "answer": `
    <ul>
        <li>Angular provides different ways for components to share data and communicate.</li>
        <li>The approach depends on the relationship between the components.</li>
        <li>The most common approaches are:</li>
    </ul>
    <p>Parent → Child → @Input()</p>
    <p>Child → Parent → @Output() + EventEmitter</p>
    <p>Sibling / unrelated components → Shared Service + Subject/BehaviorSubject</p>
    <p>Route-based communication → Route parameters / Query parameters</p>
    <p>Application-wide state → State management such as NgRx when the application is large.</p>
    `
  },
  "Pipe & Custom Pipe": {
    "answer": `
    <p>In Angular, a Pipe is used to transform data in the template before displaying it to the user. Angular provides built-in pipes like date, uppercase, lowercase, currency, and async.</p>
    <p>A custom pipe is a pipe that we create ourselves when the required transformation is not available through Angular&#x27;s built-in pipes. We create it using the @Pipe decorator and implement the PipeTransform interface with the transform() method.&quot;</p>
    <p>import { Pipe, PipeTransform } from &#x27;@angular/core&#x27;;</p>
    <p>@Pipe({</p>
    <p>name: &#x27;capitalize&#x27;</p>
    <p>})</p>
    <p>export class CapitalizePipe implements PipeTransform {</p>
    <p>transform(value: string): string {</p>
    <pre><code>return value ? value.charAt(0).toUpperCase() + value.slice(1) : &#x27;&#x27;;</code></pre>
    <p>}</p>
    <p>}</p>
    `
  },
  "What is a Directive in Angular?": {
    "answer": `
    <p>A directive in Angular is a class that allows us to change the behavior or appearance of an HTML element. Directives are mainly used to manipulate the DOM or control how elements behave.</p>
    <p>Types of Directives</p>
    <p>There are 3 types:</p>
    <p>Component Directive</p>
    <p>A component is technically a directive with a template.</p>
    <p>Example: @Component</p>
    <p>Structural Directive</p>
    <p>Changes the DOM structure by adding or removing elements.</p>
    <p>Examples: *ngIf, *ngFor</p>
    <p>Modern Angular also provides the @if and @for control-flow syntax.</p>
    <p>Attribute Directive</p>
    <p>Changes the appearance or behavior of an existing element.</p>
    <p>Examples: ngClass, ngStyle</p>
    <p>We can also create our own custom attribute directive.</p>
    <p>Custom Directive</p>
    <p>@Directive({</p>
    <p>selector: &#x27;[appHighlight]&#x27;</p>
    <p>})</p>
    <p>export class HighlightDirective {</p>
    <p>constructor(private el: ElementRef) {</p>
    <p>this.el.nativeElement.style.backgroundColor = &#x27;yellow&#x27;;</p>
    <p>}</p>
    <p>}</p>
    <p>&lt;p appHighlight&gt;Hello Angular&lt;/p&gt;</p>
    `
  },
  "Route Guards in Angular": {
    "answer": `
    <p>Route Guards in Angular are used to control access to routes. They decide whether a user is allowed to navigate to a particular route or not. For example, we can prevent an unauthenticated user from accessing the Dashboard or Admin page.</p>
    <p>Common Route Guards</p>
    <p>CanActivate → Controls whether a user can enter a route.</p>
    <p>CanDeactivate → Controls whether a user can leave a route, for example when there are unsaved changes.</p>
    <p>CanActivateChild → Controls access to child routes.</p>
    <p>CanMatch → Controls whether a route should match/load, commonly useful with lazy-loaded routes.</p>
    <p>Resolve → Loads required data before the route is activated. (Technically a resolver, not an authorization guard.)</p>
    <pre><code>export const authGuard: CanActivateFn = () =&gt; {</code></pre>
    <pre><code>return isUserLoggedIn();</code></pre>
    <pre><code>};</code></pre>
    <pre><code>//Route Config</code></pre>
    <pre><code>{</code></pre>
    <pre><code>path: &#x27;dashboard&#x27;,component: DashboardComponent,canActivate: [authGuard]</code></pre>
    <pre><code>}</code></pre>
    `
  },
  "Reactive Forms": {
    "answer": `
    <p>Reactive Forms in Angular are a model-driven approach to building forms. The form structure, controls, validations, and values are defined in the Typescript class rather than directly in the HTML. They are useful for complex forms and provide better control over validation and dynamic form behaviour.</p>
    <p>Key points</p>
    <p>Form is created in TypeScript.</p>
    <p>Uses FormControl, FormGroup, and FormArray.</p>
    <p>Supports synchronous and asynchronous validation.</p>
    <p>Easy to create dynamic and complex forms.</p>
    <p>Form state can be observed using valueChanges and statusChanges.</p>
    <pre><code>loginForm = new FormGroup({</code></pre>
    <pre><code>email: new FormControl(&#x27;&#x27;, [Validators.required, Validators.email]),</code></pre>
    <pre><code>password: new FormControl(&#x27;&#x27;, Validators.required)</code></pre>
    <pre><code>});</code></pre>
    <pre><code>&lt;form[formGroup]=&quot;loginForm&quot; &gt;</code></pre>
    <pre><code>&lt;input formControlName=&quot;email&quot; &gt;</code></pre>
    <pre><code>&lt;input formControlName=&quot;password&quot; &gt;</code></pre>
    <pre><code>&lt;button type=&quot;submit&quot; &gt; Login &lt;/button&gt;</code></pre>
    <pre><code>&lt;/form&gt;</code></pre>
    <p>Template vs Reactive Form differences</p>
    <table class='table table-bordered'><tr><th>FeatureTemplate-drivenReactiveForm definitionHTMLTypeScriptApproachTemplate-basedModel-basedMain directives/classesngModel, ngFormFormControl, FormGroup, FormArrayValidationMostly in HTMLTypeScriptComplex formsLess suitableBetter suitedDynamic controlsDifficultEasyUnit testingComparatively harderEasierBest forSimple formsComplex forms</th><th>Feature</th><th>Template-driven</th><th>Reactive</th><th>Form definition</th><th>HTML</th><th>TypeScript</th><th>Approach</th><th>Template-based</th><th>Model-based</th><th>Main directives/classes</th><th>ngModel, ngForm</th><th>FormControl, FormGroup, FormArray</th><th>Validation</th><th>Mostly in HTML</th><th>TypeScript</th><th>Complex forms</th><th>Less suitable</th><th>Better suited</th><th>Dynamic controls</th><th>Difficult</th><th>Easy</th><th>Unit testing</th><th>Comparatively harder</th><th>Easier</th><th>Best for</th><th>Simple forms</th><th>Complex forms</th></tr><tr><td>Feature</td><td>Template-driven</td><td>Reactive</td></tr><tr><td>Form definition</td><td>HTML</td><td>TypeScript</td></tr><tr><td>Approach</td><td>Template-based</td><td>Model-based</td></tr><tr><td>Main directives/classes</td><td>ngModel, ngForm</td><td>FormControl, FormGroup, FormArray</td></tr><tr><td>Validation</td><td>Mostly in HTML</td><td>TypeScript</td></tr><tr><td>Complex forms</td><td>Less suitable</td><td>Better suited</td></tr><tr><td>Dynamic controls</td><td>Difficult</td><td>Easy</td></tr><tr><td>Unit testing</td><td>Comparatively harder</td><td>Easier</td></tr><tr><td>Best for</td><td>Simple forms</td><td>Complex forms</td></tr></table>
    `
  },
  "Select an element from html DOM.": {
    "answer": `
    <p>const div = document.querySelectorAll(&quot;div&quot;)[29];</p>
    <p>const div = document.getElementsByTagName(&quot;div&quot;)[29];</p>
    `
  },
  "Document.ready and window.onload.": {
    "answer": `
    <p>$(document).ready() is a jQuery event that executes as soon as the HTML DOM is ready, without waiting for images or other resources. It is mainly used to manipulate page elements quickly.</p>
    <p>window.onload is a JavaScript event that executes only after the entire page, including images, CSS, and other resources, has finished loading. Therefore, document.ready runs earlier than window.onload.</p>
    `
  },
  "Output of this:": {
    "answer": `
    <p>let arr = [12, 23, 41, 0, 2]; arr.sort(); console.log(arr); Output: [0, 12, 2, 23, 41]arr.sort((a, b) =&gt; a - b);[0, 2, 12, 23, 41]</p>
    `
  },
  "Ajax Call to Web API in JQuery": {
    "answer": `
    <pre><code>var customer = {</code></pre>
    <p>name: &quot;Suneel Gupta&quot;,</p>
    <p>age: 35</p>
    <p>};</p>
    <p>$.ajax({</p>
    <p>url: &quot;https://api.example.com/api/customer&quot;,</p>
    <p>type: &quot;POST&quot;,</p>
    <p>contentType: &quot;application/json&quot;,</p>
    <p>data: JSON.stringify(customer),</p>
    <p>success: function (response) {</p>
    <p>console.log(&quot;Customer created:&quot;, response);</p>
    <p>},</p>
    <p>error: function (xhr, status, error) {</p>
    <p>console.error(&quot;API Error:&quot;, error);</p>
    <p>}</p>
    <p>});</p>
    `
  },
  "Change div background color on button click.": {
    "answer": `
    <pre><code>$(&quot;#btnClick&quot;).click(function () {</code></pre>
    <p>//if change all div color</p>
    <p>$(&quot;div&quot;).css(&quot;background-color&quot;, &quot;red&quot;);</p>
    <p>// change by Id</p>
    <p>$(&quot;#divId&quot;).css(&quot;background-color&quot;, &quot;red&quot;);</p>
    <p>//change only first div</p>
    <p>$(&quot;div&quot;).first().css(&quot;background-color&quot;, &quot;red&quot;);</p>
    <p>// find div by class</p>
    <p>$(&quot;.myDiv&quot;).css(&quot;background-color&quot;, &quot;red&quot;);</p>
    <p>});</p>
    `
  },
  "What is the difference between var, let, and const?": {
    "answer": `
    <table class='table table-bordered'><tr><th>var</th><th>let</th><th>const</th></tr><tr><td>Function scoped</td><td>Block scoped</td><td>Block scoped</td></tr><tr><td>Can be redeclared</td><td>Cannot be redeclared</td><td>Cannot be redeclared</td></tr><tr><td>Can be reassigned</td><td>Can be reassigned</td><td>Cannot be reassigned</td></tr><tr><td>Hoisted and initialized as undefined</td><td>Hoisted but in TDZ</td><td>Hoisted but in TDZ</td></tr></table>
    <p>A closure is a function that remembers and can access variables from its outer function even after the outer function has finished executing.</p>
    <pre><code>function outer() {</code></pre>
    <pre><code>let count = 0;</code></pre>
    <pre><code>return function inner() {</code></pre>
    <pre><code>count++;</code></pre>
    <pre><code>return count;</code></pre>
    <pre><code>};</code></pre>
    <pre><code>}</code></pre>
    <pre><code>const counter = outer();</code></pre>
    <pre><code>console.log(counter()); // 1</code></pre>
    <pre><code>console.log(counter()); // 2</code></pre>
    <p>Hoisting is JavaScript&#x27;s behavior where declarations are processed before the code is executed. However, var, let, const, and functions behave differently during hoisting.</p>
    `
  },
  "What is Angular?": {
    "answer": `
    <p>
        <strong>Angular</strong> is an open-source, TypeScript-based front-end
        framework developed and maintained by <strong>Google</strong> for building
        dynamic, scalable, and high-performance Single Page Applications (SPAs).
    </p>

    <p>
        It follows a <strong>component-based architecture</strong>, where the UI is
        divided into reusable components. Angular also provides built-in features
        like routing, dependency injection, forms, HTTP client, and state management,
        making it suitable for enterprise-level applications.
    </p>

    <p><strong>Angular Architecture</strong></p>

    <pre><code class="language-text">
Application
      │
      ▼
Modules
      │
      ▼
Components
      │
      ▼
Templates + Styles
      │
      ▼
Services
      │
      ▼
Backend APIs
    </code></pre>

    <p><strong>Key Features</strong></p>

    <ul>
        <li>Component-based architecture.</li>
        <li>Two-way and one-way data binding.</li>
        <li>Dependency Injection (DI).</li>
        <li>Powerful Routing with Lazy Loading.</li>
        <li>RxJS and Observables for asynchronous programming.</li>
        <li>Reactive and Template-driven Forms.</li>
        <li>Built-in HTTP Client.</li>
        <li>Directives and Pipes.</li>
        <li>Angular CLI for development, build, and deployment.</li>
        <li>Supports Server-Side Rendering (SSR) and Progressive Web Apps (PWA).</li>
    </ul>

    <p><strong>Advantages</strong></p>

    <ul>
        <li>Suitable for large-scale enterprise applications.</li>
        <li>Strong TypeScript support.</li>
        <li>High code reusability.</li>
        <li>Built-in security features.</li>
        <li>Excellent tooling with Angular CLI.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Angular is a TypeScript-based front-end framework developed by Google
        for building scalable, component-based Single Page Applications with
        built-in features like routing, dependency injection, forms, and HTTP services.
    </div>
    `
  },
  "What is an Angular Component?": {
    "answer": `
    <p>
        An <strong>Angular Component</strong> is the fundamental building block
        of an Angular application. A component controls a portion of the user
        interface (UI) by combining HTML, CSS, and TypeScript into a reusable
        unit.
    </p>

    <p><strong>Component Structure:</strong></p>

    <ul>
        <li><strong>HTML</strong> - Defines the UI.</li>
        <li><strong>CSS/SCSS</strong> - Defines the styling.</li>
        <li><strong>TypeScript</strong> - Contains the business logic.</li>
        <li><strong>@Component</strong> - Decorator that provides metadata.</li>
    </ul>

    <p><strong>Example Component</strong></p>

    <pre><code class="language-typescript">
import { Component } from '@angular/core';

@Component({
    selector: 'app-employee',
    templateUrl: './employee.component.html',
    styleUrls: ['./employee.component.css']
})
export class EmployeeComponent {

    title = "Employee Management";

    showMessage()
    {
        alert("Welcome");
    }
}
    </code></pre>

    <p><strong>HTML Template</strong></p>

    <pre><code class="language-html">
<h2>{{title}}</h2>

<button (click)="showMessage()">
    Click Me
</button>
    </code></pre>

    <p><strong>Component Lifecycle</strong></p>

    <pre><code class="language-text">
Application Starts
        │
        ▼
Component Created
        │
        ▼
ngOnInit()
        │
        ▼
User Interaction
        │
        ▼
ngOnDestroy()
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an Employee Management System, separate components can be created
        for Employee List, Employee Details, Add Employee, Login, and Dashboard.
        Each component is responsible for its own UI and business logic,
        making the application modular and reusable.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        An Angular Component is a reusable UI building block that combines
        HTML, CSS, and TypeScript to display data, handle user interactions,
        and implement business logic.
    </div>
    `
  },
  "What are Components and Directives in Angular?": {
    "answer": `
    <p>
        <strong>Components</strong> and <strong>Directives</strong> are the
        fundamental building blocks of Angular applications.
        A <strong>Component</strong> controls a part of the user interface,
        whereas a <strong>Directive</strong> changes the appearance or behavior
        of existing DOM elements without creating its own view.
    </p>

    <p><strong>Relationship</strong></p>

    <pre><code class="language-text">
Angular Application
        │
        ▼
    Components
        │
        ▼
    HTML Template
        │
        ▼
    Directives
        │
        ▼
Modify DOM Behavior
    </code></pre>

    <p><strong>Component Example</strong></p>

    <pre><code class="language-typescript">
@Component({
  selector: 'app-user',
  template: '<h2>{{name}}</h2>'
})
export class UserComponent {
  name = 'John';
}
    </code></pre>

    <p><strong>Directive Example</strong></p>

    <pre><code class="language-html">
<div *ngIf="isLoggedIn">
  Welcome User
</div>

<li *ngFor="let user of users">
  {{user.name}}
</li>

<div [ngClass]="{'active': isActive}">
  Profile
</div>
    </code></pre>

    <p><strong>Types of Directives</strong></p>

    <ul>
        <li><strong>Component Directive</strong> – A directive with its own template.</li>
        <li><strong>Structural Directive</strong> – Adds or removes elements from the DOM (e.g., *ngIf, *ngFor, *ngSwitch).</li>
        <li><strong>Attribute Directive</strong> – Changes the appearance or behavior of an existing element (e.g., ngClass, ngStyle).</li>
    </ul>

    <p><strong>Component vs Directive</strong></p>

    <ul>
        <li>Component has its own HTML template; Directive does not.</li>
        <li>Component controls a portion of the UI; Directive modifies existing elements.</li>
        <li>Every Component is a Directive, but not every Directive is a Component.</li>
        <li>A Component uses the <strong>@Component</strong> decorator, while a Directive uses the <strong>@Directive</strong> decorator.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        A Component is a special type of Directive with its own template used to
        build the UI, whereas a Directive modifies the behavior or appearance of
        existing DOM elements without having its own view.
    </div>
    `
  },
  "What is Routing in Angular?": {
    "answer": `
    <p>
        <strong>Routing</strong> in Angular is a mechanism that enables navigation
        between different components or views without reloading the entire page.
        It allows Angular applications to behave as
        <strong>Single Page Applications (SPAs)</strong>, where only the required
        component is loaded while the browser URL changes.
    </p>

    <p><strong>Routing Flow</strong></p>

    <pre><code class="language-text">
User Clicks Link
      │
      ▼
Angular Router
      │
      ▼
Matches Route
      │
      ▼
Loads Component
      │
      ▼
Updates Browser URL
      │
      ▼
View Rendered
    </code></pre>

    <p><strong>Route Configuration</strong></p>

    <pre><code class="language-typescript">
const routes: Routes = [

  {
    path: '',
    component: HomeComponent
  },

  {
    path: 'products',
    component: ProductsComponent
  },

  {
    path: 'orders',
    component: OrdersComponent
  },

  {
    path: '**',
    component: PageNotFoundComponent
  }

];
    </code></pre>

    <p><strong>Router Outlet</strong></p>
<pre><code class="language-html">
&lt;router-outlet&gt;&lt;/router-outlet&gt;
</code></pre>


    <p><strong>Navigation</strong></p>

    <pre><code class="language-html">
&lt;a routerLink="/products"&gt;
    Products
</a>
    </code></pre>

    <pre><code class="language-typescript">
this.router.navigate(['/products']);
    </code></pre>

    <p><strong>Features of Angular Routing</strong></p>

    <ul>
        <li>Navigation without page refresh.</li>
        <li>Supports Lazy Loading for feature modules.</li>
        <li>Supports Route Guards for authentication and authorization.</li>
        <li>Supports Route Parameters for dynamic URLs.</li>
        <li>Supports Child (Nested) Routes.</li>
        <li>Supports Query Parameters and URL Fragments.</li>
        <li>Supports Redirects and Wildcard Routes.</li>
    </ul>

    <p><strong>Common Route Types</strong></p>

    <ul>
        <li><strong>Static Route</strong> - /home</li>
        <li><strong>Parameterized Route</strong> - /product/:id</li>
        <li><strong>Child Route</strong> - /admin/users</li>
        <li><strong>Lazy Loaded Route</strong> - Loads module only when required.</li>
        <li><strong>Wildcard Route</strong> - ** (Page Not Found)</li>
    </ul>

    <p><strong>Best Practices</strong></p>

    <ul>
        <li>Use lazy loading for feature modules.</li>
        <li>Protect routes using Route Guards.</li>
        <li>Keep routing configuration modular.</li>
        <li>Use route parameters instead of hardcoded values.</li>
        <li>Handle invalid URLs using wildcard routes.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Angular Routing enables navigation between components without reloading
        the page. It manages URL changes, loads the appropriate components,
        and supports features like lazy loading, route guards, child routes,
        and parameterized routing.
    </div>
    `
  },
  "How do Components communicate in Angular?": {
    "answer": `
    <p>
        <strong>Component Communication</strong> is the process of sharing data
        between Angular components. The communication method depends on the
        relationship between the components, such as Parent-Child, Child-Parent,
        Sibling, or Unrelated Components.
    </p>

    <p><strong>Component Communication Flow</strong></p>

    <pre><code class="language-text">
                    Parent Component
                    /             \\
                   /               \\
            @Input()           @Output()
                 ↓                  ↑
          Child Component  ─────────┘

Sibling Component A
        │
        ▼
Shared Service (RxJS Subject/BehaviorSubject)
        ▲
        │
Sibling Component B
    </code></pre>

    <p><strong>1. Parent to Child - @Input()</strong></p>

    <pre><code class="language-typescript">
// Parent Component
message = 'Hello Angular';
    </code></pre>

    <pre><code class="language-html">
&lt;app-child [message]="message"&gt;&lt;/app-child&gt;
    </code></pre>

    <pre><code class="language-typescript">
// Child Component
@Input() message!: string;
    </code></pre>

    <p><strong>2. Child to Parent - @Output()</strong></p>
<p>
In Angular, child-to-parent communication is achieved using the @Output() decorator along
 with EventEmitter. The child component raises an event by calling emit(), and the parent 
 component listens to that event using event binding. This approach keeps the child component 
 reusable because it doesn't directly depend on the parent; it only notifies that something 
 has happened, and the parent decides how to handle it.
</p>
    <pre><code class="language-typescript">
// Child Component
@Output() save = new EventEmitter&lt;string&gt;();

saveData() {
   this.save.emit('Data Saved');
}
    </code></pre>

    <pre><code class="language-html">
&lt;app-child (save)="onSave($event)"&gt;&lt;/app-child&gt;
    </code></pre>

    <p><strong>3. Sibling Components</strong></p>

    <p>
        Sibling components communicate using a shared service with
        <strong>Subject</strong> or <strong>BehaviorSubject</strong>.
    </p>

    <pre><code class="language-typescript">
@Injectable({ providedIn: 'root' })

export class MessageService {

  private message =
      new BehaviorSubject&lt;string&gt;('');

  message$ = this.message.asObservable();

  send(message: string) {
      this.message.next(message);
  }

}
    </code></pre>

    <p><strong>4. Unrelated Components</strong></p>

    <ul>
        <li>Shared Service with RxJS Subject/BehaviorSubject</li>
        <li>NgRx Store (Large Applications)</li>
        <li>Signals (Angular 16+)</li>
    </ul>

    <p><strong>When to Use</strong></p>

    <ul>
        <li><strong>@Input()</strong> - Parent to Child</li>
        <li><strong>@Output()</strong> - Child to Parent</li>
        <li><strong>Shared Service</strong> - Sibling Components</li>
        <li><strong>NgRx / Signals</strong> - Application-wide State</li>
    </ul>

    <p><strong>Best Practices</strong></p>

    <ul>
        <li>Use @Input() and @Output() for direct parent-child communication.</li>
        <li>Use a shared service for sibling components.</li>
        <li>Use NgRx or Signals for complex application state.</li>
        <li>Avoid excessive nested component communication.</li>
        <li>Keep components loosely coupled.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Angular components communicate using
        <strong>@Input()</strong> for Parent-to-Child,
        <strong>@Output()</strong> for Child-to-Parent,
        a <strong>Shared Service</strong> with RxJS for Sibling Components,
        and <strong>NgRx or Signals</strong> for application-wide state management.
    </div>
    `
  },
  "Explain Angular MVVM Architecture": {
    "answer": `
    <p>
        Angular follows the <strong>MVVM (Model-View-ViewModel)</strong>
        architectural pattern. In this pattern, the Component acts as the
        <strong>ViewModel</strong>, connecting the View (HTML) with the Model
        (application data).
    </p>

    <p><strong>MVVM Architecture</strong></p>

    <pre><code class="language-text">
          Model
      (Business Data)
            ▲
            │
            │
      ViewModel
 (Angular Component)
            │
            ▼
          View
      (HTML Template)
    </code></pre>

    <p><strong>Responsibilities</strong></p>

    <ul>
        <li><strong>Model</strong> - Business data, API models, interfaces and services.</li>
        <li><strong>View</strong> - HTML template displayed to the user.</li>
        <li><strong>ViewModel</strong> - Angular Component that handles presentation logic and data binding.</li>
    </ul>

    <p><strong>Example</strong></p>

    <pre><code class="language-typescript">
export class EmployeeComponent
{
    employee =
    {
        id:1,
        name:'John',
        salary:50000
    };

    increaseSalary()
    {
        this.employee.salary += 5000;
    }
}
    </code></pre>

    <pre><code class="language-html">
<h2>{{employee.name}}</h2>

<p>Salary : {{employee.salary}}</p>

<button (click)="increaseSalary()">
Increase Salary
</button>
    </code></pre>

    <p><strong>Data Flow</strong></p>

    <pre><code class="language-text">
API
 │
 ▼
Model
 │
 ▼
Component (ViewModel)
 │
 ▼
HTML View
 │
 ▼
User Click
 │
 ▼
Component Updates Model
 │
 ▼
Angular Updates UI Automatically
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an Employee Management application, the Employee Service retrieves
        employee data from a Web API. The Employee Component receives the data,
        exposes it to the HTML template, and handles user actions such as
        updating employee information. The HTML template displays the data
        using Angular data binding.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Angular follows the MVVM pattern where the Component acts as the
        ViewModel, connecting the View (HTML) with the Model and handling
        presentation logic through Angular's data binding.
    </div>
    `
  },
  "Diff b/w NgModule and Standalone Components?": {
    "answer": `
    <p>
        Before Angular 14, every component had to be declared inside an
        <strong>NgModule</strong>. Starting with Angular 14, Angular introduced
        <strong>Standalone Components</strong>, allowing components, directives,
        and pipes to work independently without being declared in an NgModule.
    </p>

    <p><strong>NgModule Example</strong></p>

    <pre><code class="language-typescript">
@NgModule({
  declarations: [EmployeeComponent],
  imports: [BrowserModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
    </code></pre>

    <p><strong>Standalone Component Example</strong></p>

    <pre><code class="language-typescript">
@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee.component.html'
})
export class EmployeeComponent {}
    </code></pre>

    <p><strong>Key Differences:</strong></p>

    <table border="1" cellpadding="5">
      <tr>
        <th>NgModule</th>
        <th>Standalone Component</th>
      </tr>
      <tr>
        <td>Requires AppModule or Feature Module.</td>
        <td>No module required.</td>
      </tr>
      <tr>
        <td>Components are declared in declarations array.</td>
        <td>Component is self-contained.</td>
      </tr>
      <tr>
        <td>Imports are managed by the module.</td>
        <td>Each component imports its own dependencies.</td>
      </tr>
      <tr>
        <td>More boilerplate code.</td>
        <td>Less boilerplate and simpler structure.</td>
      </tr>
      <tr>
        <td>Suitable for legacy Angular applications.</td>
        <td>Recommended for new Angular applications.</td>
      </tr>
    </table>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Standalone Components remove the dependency on NgModules by allowing
        components to manage their own imports, making Angular applications
        simpler, more modular, and easier to maintain.
    </div>
    `
  },
  "How does Angular Bootstrapping Process Work Internally?": {
    "answer": `
    <p>
        <strong>Bootstrapping</strong> is the process of starting an Angular
        application. During bootstrapping, Angular initializes the application,
        creates the root injector, loads the root component, renders the UI,
        and starts change detection.
    </p>

    <p><strong>Bootstrapping Flow</strong></p>

    <pre><code class="language-text">
Browser
    │
    ▼
main.ts
    │
    ▼
bootstrapApplication()
or bootstrapModule()
    │
    ▼
Create Root Injector
    │
    ▼
Initialize Services
    │
    ▼
Create Root Component
    │
    ▼
Render HTML
    │
    ▼
Start Change Detection
    </code></pre>

    <p><strong>Angular 16+ (Standalone)</strong></p>

    <pre><code class="language-typescript">
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent);
    </code></pre>

    <p><strong>Angular (NgModule)</strong></p>

    <pre><code class="language-typescript">
platformBrowserDynamic()
    .bootstrapModule(AppModule);
    </code></pre>

    <p><strong>Internal Steps:</strong></p>

    <ul>
        <li>Load main.ts.</li>
        <li>Create Angular platform.</li>
        <li>Create Dependency Injection container.</li>
        <li>Initialize providers and services.</li>
        <li>Create the root component.</li>
        <li>Insert the component into index.html.</li>
        <li>Start Angular Change Detection.</li>
    </ul>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        When a user opens an Employee Management application, the browser
        loads main.ts, Angular bootstraps the application, creates the
        AppComponent, injects required services, renders the UI, and starts
        listening for user interactions such as button clicks and API responses.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Bootstrapping is the process by which Angular starts the application,
        creates the dependency injection container, initializes the root
        component, renders the UI, and begins change detection.
    </div>
    `
  },
  "What is Data Binding in Angular?": {
    "answer": `
    <p>
        <strong>Data Binding</strong> is the mechanism that synchronizes data
        between the <strong>Component (TypeScript)</strong> and the
        <strong>View (HTML)</strong>. It allows data to flow from the component
        to the view, from the view to the component, or in both directions.
    </p>

    <p><strong>Types of Data Binding:</strong></p>

    <ul>
        <li><strong>Interpolation</strong> - Display data in the view using {{ }}.</li>
        <li><strong>Property Binding</strong> - Bind component values to HTML element properties.</li>
        <li><strong>Event Binding</strong> - Capture user actions such as clicks and key presses.</li>
        <li><strong>Two-Way Binding</strong> - Synchronize data between the component and the view using ngModel.</li>
    </ul>

    <p><strong>1. Interpolation</strong></p>

    <pre><code class="language-html">
<h2>{{employeeName}}</h2>
    </code></pre>

    <p><strong>2. Property Binding</strong></p>

    <pre><code class="language-html">
<img [src]="imageUrl">
    </code></pre>

    <p><strong>3. Event Binding</strong></p>

    <pre><code class="language-html">
<button (click)="saveEmployee()">
Save
</button>
    </code></pre>

    <p><strong>4. Two-Way Binding</strong></p>

    <pre><code class="language-html">
<input [(ngModel)]="employeeName">
    </code></pre>

    <p><strong>Data Flow</strong></p>

    <pre><code class="language-text">
Component (TypeScript)
        │
        ▼
     HTML View
        ▲
        │
User Interaction
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an Employee Management System, employee data retrieved from an API
        is displayed using interpolation. Property binding is used to bind image
        URLs and attributes, event binding handles button clicks such as Save or
        Delete, and two-way binding updates form fields while the user types.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        Data Binding is the process of synchronizing data between the Angular
        Component and the HTML View. Angular supports Interpolation, Property
        Binding, Event Binding, and Two-Way Binding.
    </div>
    `
  },
  "What is the Diff b/w ngIf and ngFor?": {
    "answer": `
    <h3>Answer</h3>
<p>
ngIf conditionally renders content, while ngFor repeats content for each item in a collection.
</p>
    `
  },
  "RxJS Operators in Angular": {
    "answer": `
    <p>
        RxJS operators are functions used with the
        <strong>pipe()</strong> method to transform, filter,
        combine, and manage asynchronous data streams.
    </p>

    <table border="1" cellpadding="5">
        <tr>
            <th>Operator</th>
            <th>Purpose</th>
            <th>Real-Time Example</th>
        </tr>

        <tr>
            <td>map()</td>
            <td>Transform data</td>
            <td>Format API response</td>
        </tr>

        <tr>
            <td>filter()</td>
            <td>Filter data</td>
            <td>Active employees only</td>
        </tr>

        <tr>
            <td>tap()</td>
            <td>Logging / Debugging</td>
            <td>Log API response</td>
        </tr>

        <tr>
            <td>switchMap()</td>
            <td>Cancel previous request</td>
            <td>Search AutoComplete</td>
        </tr>

        <tr>
            <td>mergeMap()</td>
            <td>Run requests in parallel</td>
            <td>Load multiple employee details</td>
        </tr>

        <tr>
            <td>concatMap()</td>
            <td>Run requests sequentially</td>
            <td>Upload multiple files</td>
        </tr>

        <tr>
            <td>catchError()</td>
            <td>Handle errors</td>
            <td>API failure</td>
        </tr>

        <tr>
            <td>retry()</td>
            <td>Retry failed requests</td>
            <td>Network timeout</td>
        </tr>

        <tr>
            <td>debounceTime()</td>
            <td>Delay rapid events</td>
            <td>Search box</td>
        </tr>

        <tr>
            <td>distinctUntilChanged()</td>
            <td>Ignore duplicate values</td>
            <td>Avoid duplicate API calls</td>
        </tr>

        <tr>
            <td>forkJoin()</td>
            <td>Wait for multiple APIs</td>
            <td>Dashboard loading</td>
        </tr>

        <tr>
            <td>combineLatest()</td>
            <td>Combine latest values</td>
            <td>Filters + Search</td>
        </tr>
    </table>

    <div class="interview-answer">
        <strong>Interview Tip:</strong>
        The most frequently asked operators are map(),
        switchMap(), mergeMap(), concatMap(), catchError(),
        retry(), debounceTime(), distinctUntilChanged(),
        and forkJoin().
    </div>
    `
  },
  "What is Pipe in Angular?": {
    "answer": `
    <p>
        An <strong>Angular Pipe</strong> is a feature used to transform or
        format data before displaying it in the HTML template. Pipes improve
        readability by keeping formatting logic out of the component.
    </p>

    <p><strong>Syntax</strong></p>

    <pre><code class="language-html">
{{ value | pipeName }}
    </code></pre>

    <p><strong>Built-in Pipes</strong></p>

    <table border="1" cellpadding="5">
        <tr>
            <th>Pipe</th>
            <th>Purpose</th>
        </tr>
        <tr>
            <td>uppercase</td>
            <td>Convert text to uppercase</td>
        </tr>
        <tr>
            <td>lowercase</td>
            <td>Convert text to lowercase</td>
        </tr>
        <tr>
            <td>titlecase</td>
            <td>Capitalize each word</td>
        </tr>
        <tr>
            <td>date</td>
            <td>Format dates</td>
        </tr>
        <tr>
            <td>currency</td>
            <td>Format currency values</td>
        </tr>
        <tr>
            <td>percent</td>
            <td>Display percentages</td>
        </tr>
        <tr>
            <td>json</td>
            <td>Display objects as JSON</td>
        </tr>
        <tr>
            <td>slice</td>
            <td>Extract a portion of a string or array</td>
        </tr>
        <tr>
            <td>async</td>
            <td>Automatically subscribes to Observables or Promises</td>
        </tr>
    </table>

    <p><strong>Examples</strong></p>

    <pre><code class="language-html">
{{ employeeName | uppercase }}

{{ salary | currency:'INR' }}

{{ joiningDate | date:'dd/MM/yyyy' }}

{{ employee | json }}
    </code></pre>

    <p><strong>Custom Pipe</strong></p>

    <pre><code class="language-typescript">
@Pipe({
    name: 'welcome'
})
export class WelcomePipe implements PipeTransform {

    transform(value: string): string {
        return 'Welcome ' + value;
    }
}
    </code></pre>

    <pre><code class="language-html">
{{ 'John' | welcome }}
    </code></pre>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an Employee Management application, pipes are used to display
        employee names in uppercase, format salaries as currency, show dates
        in a readable format, and automatically bind API data using the
        async pipe.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        A Pipe is used to transform or format data in Angular templates
        without changing the original data.
    </div>
    `
  },
  "What is Observable in Angular?": {
    "answer": `
    <p>
        An <strong>Observable</strong> is one of the core concepts of
        <strong>RxJS</strong>. It represents a stream of asynchronous data
        that emits values over time. Angular uses Observables extensively for
        handling HTTP requests, user events, routing, form value changes,
        and WebSocket communication.
    </p>

    <p><strong>Observable Flow</strong></p>

    <pre><code class="language-text">
Observable
      │
      ▼
pipe()
      │
      ▼
subscribe()
      │
      ▼
Component/UI
    </code></pre>

    <p><strong>Example - HTTP Request</strong></p>

    <pre><code class="language-typescript">
this.http.get<Employee[]>('/api/employees')
    .subscribe({
        next: employees => console.log(employees),
        error: err => console.log(err),
        complete: () => console.log('Completed')
    });
    </code></pre>

    <p><strong>Observable with Operators</strong></p>

    <pre><code class="language-typescript">
this.http.get<Employee[]>('/api/employees')
.pipe(
    map(data => data.filter(emp => emp.salary > 50000)),
    catchError(err => throwError(() => err))
)
.subscribe(result => console.log(result));
    </code></pre>

    <p><strong>Observable Lifecycle</strong></p>

    <ul>
        <li>Created.</li>
        <li>Subscribed.</li>
        <li>Emits one or more values.</li>
        <li>Completes or throws an error.</li>
    </ul>

    <p><strong>Real-Time Example:</strong></p>

    <p>
        In an Employee Management application, HttpClient returns an
        Observable. The component subscribes to it, receives employee data,
        and updates the UI. Observables are also used for search boxes,
        routing events, and real-time notifications.
    </p>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        An Observable is an RxJS object that represents a stream of
        asynchronous data. It emits values over time and allows Angular
        applications to react to asynchronous events efficiently.
    </div>
    `
  },
  "Explain pipe() and subscribe() in Observables": {
    "answer": `
    <p>
        In RxJS, <strong>pipe()</strong> is used to transform, filter, or modify
        data emitted by an Observable using operators. The
        <strong>subscribe()</strong> method starts the Observable execution and
        receives the emitted values.
    </p>

    <p><strong>Observable Flow</strong></p>

    <pre><code class="language-text">
Observable
     │
     ▼
pipe()
     │
     ▼
Operators
(map, filter, switchMap...)
     │
     ▼
subscribe()
     │
     ▼
Component/UI
    </code></pre>

    <p><strong>Example</strong></p>

    <pre><code class="language-typescript">
this.http.get<Employee[]>('/api/employees')
.pipe(
    map(data => data.filter(emp => emp.salary > 50000))
)
.subscribe({
    next: result => console.log(result),
    error: err => console.log(err),
    complete: () => console.log('Completed')
});
    </code></pre>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        pipe() transforms the data stream, while subscribe() starts the
        Observable and receives the emitted values.
    </div>
    `
  },
  "What is subscribe() in RxJS?": {
    "answer": `
    <p>
        <strong>subscribe()</strong> is a method used to receive data from an
        Observable. It starts the Observable execution and allows you to handle
        emitted values, errors, and completion events.
    </p>

    <p><strong>Syntax</strong></p>

    <pre><code class="language-typescript">
this.http.get<Employee[]>('/api/employees')
.subscribe({
    next: data => console.log(data),
    error: err => console.log(err),
    complete: () => console.log('Completed')
});
    </code></pre>

    <p><strong>Responsibilities of subscribe()</strong></p>

    <ul>
        <li>Starts the Observable.</li>
        <li>Receives emitted data.</li>
        <li>Handles errors.</li>
        <li>Detects completion.</li>
    </ul>

    <div class="interview-answer">
        <strong>Interview One-Liner:</strong>
        subscribe() starts an Observable and receives the emitted values,
        errors, and completion notification.
    </div>
    `
  },
  "What is a Route Guard in Angular?": {
    "answer": `
    <p>
        A <strong>Route Guard</strong> is an Angular service that controls
        navigation between routes. It determines whether a user is allowed to
        access, leave, or load a route based on specific conditions such as
        authentication, authorization, or unsaved changes.
    </p>

    <p>
        Route Guards improve application security by preventing unauthorized
        users from accessing protected pages.
    </p>

    <p><strong>Route Guard Flow</strong></p>

    <pre><code class="language-text">
User Requests Route
        │
        ▼
Angular Router
        │
        ▼
Route Guard
        │
   ┌────┴────┐
   │         │
Allowed   Not Allowed
   │         │
   ▼         ▼
Component  Redirect
            (Login / Access Denied)
    </code></pre>

    <p><strong>Types of Route Guards</strong></p>

    <ul>
        <li><strong>CanActivate</strong> - Controls whether a route can be activated.</li>
        <li><strong>CanActivateChild</strong> - Protects child routes.</li>
        <li><strong>CanDeactivate</strong> - Prevents leaving a page (for example, unsaved changes).</li>
        <li><strong>CanLoad</strong> - Prevents loading a lazy-loaded module.</li>
        <li><strong>CanMatch</strong> - Determines whether a route matches and should be activated (recommended in newer Angular versions).</li>
    </ul>

    <p><strong>Example - CanActivate Guard</strong></p>

    <pre><code class="language-typescript">
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): boolean {

    if (this.authService.isLoggedIn()) {
      return true;
    }

    this.router.navigate(['/login']);
    return false;
  }
}
    </code></pre>

    <p><strong>Registering the Guard</strong></p>

    <pre><code class="language-typescript">
const routes: Routes = [
{
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
}
];
    </code></pre>

    <p><strong>Common Use Cases</strong></p>

    <ul>
        <li>Restrict access to authenticated users.</li>
        <li>Role-based authorization (Admin/User).</li>
        <li>Prevent users from leaving forms with unsaved changes.</li>
        <li>Protect lazy-loaded modules.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        A Route Guard is an Angular service that controls navigation between
        routes. It allows or blocks access to routes based on conditions such as
        authentication, authorization, or application state.
    </div>
    `
  },
  "How would you implement state management using NgRx?": {
    "answer": `
    <p>
        <strong>NgRx</strong> is a state management library for Angular based on
        the Redux pattern. It provides a centralized Store to manage application
        state in a predictable and immutable way.
    </p>

    <p><strong>NgRx Flow</strong></p>

    <pre><code class="language-text">
Component
    │
Dispatch Action
    │
    ▼
Action
    │
    ▼
Effect (Optional API Call)
    │
    ▼
Service
    │
    ▼
Web API
    │
    ▼
Reducer
    │
    ▼
Store
    │
    ▼
Selector
    │
    ▼
Component
    </code></pre>

    <p><strong>Main Building Blocks</strong></p>

    <ul>
        <li>Store</li>
        <li>Actions</li>
        <li>Reducers</li>
        <li>Effects</li>
        <li>Selectors</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        NgRx provides centralized state management using the Redux pattern,
        making state predictable, immutable, and easier to manage in
        large Angular applications.
    </div>
    `
  },
  "Explain lazy loading vs preloading strategies in Angular routing.": {
    "answer": `
    <p>
        <strong>Lazy Loading</strong> and <strong>Preloading</strong> are Angular
        routing techniques used to improve application performance by controlling
        when feature modules are loaded.
    </p>

    <p><strong>Lazy Loading</strong></p>

    <p>
        Lazy loading means a feature module is loaded <strong>only when the user
        navigates to its route</strong>. This reduces the initial bundle size and
        makes the application load faster.
    </p>

    <pre><code class="language-typescript">
// app-routing.module.ts

const routes: Routes = [
{
    path: 'products',
    loadChildren: () =>
        import('./products/products.module')
        .then(m => m.ProductsModule)
}
];
    </code></pre>

    <p><strong>Lazy Loading Flow</strong></p>

    <pre><code class="language-text">
Application Starts
        │
        ▼
Only App Module Loads
        │
        ▼
User Navigates to /products
        │
        ▼
Products Module Downloads
        │
        ▼
Component Loads
    </code></pre>

    <p><strong>Preloading Strategy</strong></p>

    <p>
        Preloading loads lazy-loaded modules <strong>after the application has
        finished loading</strong>. It improves navigation speed because modules
        are downloaded in the background before the user visits them.
    </p>

    <pre><code class="language-typescript">
@NgModule({
imports: [
    RouterModule.forRoot(routes, {
        preloadingStrategy: PreloadAllModules
    })
]
})
export class AppRoutingModule {}
    </code></pre>

    <p><strong>Preloading Flow</strong></p>

    <pre><code class="language-text">
Application Starts
        │
        ▼
App Module Loads
        │
        ▼
Application Becomes Interactive
        │
        ▼
Background Downloads Lazy Modules
        │
        ▼
User Navigates
        │
        ▼
Module Already Available
    </code></pre>

    <p><strong>Lazy Loading vs Preloading</strong></p>

    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>Lazy Loading</th>
                <th>Preloading</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>When module loads</td>
                <td>On first navigation</td>
                <td>After app loads (background)</td>
            </tr>
            <tr>
                <td>Initial load time</td>
                <td>Fastest</td>
                <td>Slightly higher network usage</td>
            </tr>
            <tr>
                <td>Navigation speed</td>
                <td>First visit may be slower</td>
                <td>Almost instant</td>
            </tr>
            <tr>
                <td>Network usage</td>
                <td>Only when needed</td>
                <td>Downloads modules proactively</td>
            </tr>
            <tr>
                <td>Best for</td>
                <td>Large applications</td>
                <td>Frequently visited modules</td>
            </tr>
        </tbody>
    </table>

    <p><strong>Common Preloading Strategies</strong></p>

    <ul>
        <li>NoPreloading (default)</li>
        <li>PreloadAllModules</li>
        <li>Custom Preloading Strategy (load selected modules)</li>
    </ul>

    <p><strong>When to Use</strong></p>

    <ul>
        <li>Use Lazy Loading to reduce the initial bundle size.</li>
        <li>Use PreloadAllModules when users are likely to visit most pages.</li>
        <li>Use a Custom Preloading Strategy to preload only important feature modules.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Lazy loading loads a feature module only when it is first requested,
        while preloading downloads lazy-loaded modules in the background after
        the application starts, providing faster subsequent navigation.
    </div>
    `
  },
  "What is @Injectable in Angular?": {
    "answer": `
    <p>
        <strong>@Injectable</strong> is an Angular decorator that marks a class
        as a <strong>service</strong> that can participate in Angular's
        <strong>Dependency Injection (DI)</strong> system.
    </p>

    <p>
        It tells Angular that the class may have dependencies that need to be
        injected and allows Angular to create and manage the service instance.
    </p>

    <p><strong>Dependency Injection Flow</strong></p>

    <pre><code class="language-text">
Component
     │
Requests Service
     │
     ▼
Angular Injector
     │
Creates (if needed)
     │
     ▼
@Injectable Service
     │
     ▼
Returned to Component
    </code></pre>

    <p><strong>Example</strong></p>

    <pre><code class="language-typescript">
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }

  getProducts() {
    return [];
  }
}
    </code></pre>

    <p><strong>Using the Service</strong></p>

    <pre><code class="language-typescript">
@Component({
  selector: 'app-product-list'
})
export class ProductListComponent {

  constructor(
    private productService: ProductService
  ) { }

}
    </code></pre>

    <p><strong>What does providedIn: 'root' mean?</strong></p>

    <ul>
        <li>Registers the service in the application's root injector.</li>
        <li>Creates a single shared instance (Singleton).</li>
        <li>Service is available throughout the application.</li>
        <li>Supports tree shaking by removing unused services from the bundle.</li>
    </ul>

    <p><strong>Other Provider Scopes</strong></p>

    <ul>
        <li><strong>providedIn: 'root'</strong> - One instance for the entire application.</li>
        <li><strong>providedIn: 'platform'</strong> - Shared across Angular applications on the same page.</li>
        <li><strong>providers</strong> in a component - New instance per component.</li>
        <li><strong>providers</strong> in a module - Shared within that module.</li>
    </ul>

    <p><strong>Advantages</strong></p>

    <ul>
        <li>Supports Dependency Injection.</li>
        <li>Promotes loose coupling.</li>
        <li>Improves code reusability.</li>
        <li>Simplifies testing using mock services.</li>
        <li>Provides singleton services when required.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        @Injectable is an Angular decorator that marks a class as a service
        participating in Dependency Injection. It allows Angular to create,
        manage, and inject service instances wherever they are needed.
    </div>
    `
  },
  "Secure Angular app against XSS and CSRF attacks?": {
    "answer": `
    <p>
        <strong>Angular</strong> provides built-in security features to protect
        applications against common web vulnerabilities such as
        <strong>Cross-Site Scripting (XSS)</strong> and
        <strong>Cross-Site Request Forgery (CSRF)</strong>.
        However, developers should also follow security best practices.
    </p>

    <p><strong>XSS (Cross-Site Scripting)</strong></p>

    <p>
        XSS occurs when an attacker injects malicious JavaScript into a web page.
        Angular automatically sanitizes untrusted values before rendering them
        in the DOM, reducing the risk of XSS attacks.
    </p>

    <pre><code class="language-text">
User Input
      │
      ▼
Angular Sanitization
      │
      ▼
Safe HTML Rendered
      │
      ▼
Malicious Script Blocked
    </code></pre>

    <p><strong>Best Practices to Prevent XSS</strong></p>

    <ul>
        <li>Use Angular's template binding instead of manipulating the DOM directly.</li>
        <li>Avoid using <strong>innerHTML</strong> unless absolutely necessary.</li>
        <li>Never use <strong>bypassSecurityTrustHtml()</strong> with untrusted data.</li>
        <li>Validate and sanitize user input on both client and server.</li>
        <li>Implement a strong Content Security Policy (CSP).</li>
        <li>Avoid using <strong>eval()</strong> or executing dynamic JavaScript.</li>
    </ul>

    <p><strong>CSRF (Cross-Site Request Forgery)</strong></p>

    <p>
        CSRF tricks a user's browser into sending unauthorized requests to a
        trusted application. The most common protection is using
        <strong>CSRF (Anti-Forgery) Tokens</strong>.
    </p>

    <pre><code class="language-text">
User Logs In
      │
      ▼
Server Generates CSRF Token
      │
      ▼
Token Stored (Cookie)
      │
      ▼
Angular Sends Token in Header
      │
      ▼
Server Validates Token
      │
      ▼
Request Accepted
    </code></pre>

    <p><strong>Best Practices to Prevent CSRF</strong></p>

    <ul>
        <li>Use CSRF/Anti-Forgery tokens for state-changing requests.</li>
        <li>Use SameSite cookies (Lax or Strict).</li>
        <li>Always use HTTPS.</li>
        <li>Validate Origin and Referer headers on the server.</li>
        <li>Require authentication and authorization for protected APIs.</li>
        <li>Avoid storing sensitive tokens in localStorage when possible.</li>
    </ul>

    <p><strong>Additional Angular Security Best Practices</strong></p>

    <ul>
        <li>Use Angular HttpInterceptor to attach authentication tokens.</li>
        <li>Store JWT securely (prefer HttpOnly cookies if supported).</li>
        <li>Enable CORS only for trusted domains.</li>
        <li>Keep Angular and third-party libraries updated.</li>
        <li>Perform server-side validation for all requests.</li>
    </ul>

    <p><strong>XSS vs CSRF</strong></p>

    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>XSS</th>
                <th>CSRF</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Attack Type</td>
                <td>Injects malicious JavaScript</td>
                <td>Forces unauthorized requests</td>
            </tr>
            <tr>
                <td>Target</td>
                <td>User's browser</td>
                <td>Authenticated user session</td>
            </tr>
            <tr>
                <td>Primary Protection</td>
                <td>Sanitization & CSP</td>
                <td>CSRF Tokens & SameSite Cookies</td>
            </tr>
            <tr>
                <td>Angular Support</td>
                <td>Built-in sanitization</td>
                <td>Works with CSRF token mechanism</td>
            </tr>
        </tbody>
    </table>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Angular protects against XSS through automatic DOM sanitization, while
        CSRF protection is typically implemented using anti-forgery tokens,
        SameSite cookies, HTTPS, and server-side validation.
    </div>
    `
  },
  "Optimize Angular app performance?": {
    "answer": `
    <p>
        Optimizing an <strong>Angular application</strong> involves reducing the
        application bundle size, minimizing unnecessary change detection cycles,
        and efficiently caching data to improve load time and runtime performance.
    </p>

    <p><strong>Performance Optimization Areas</strong></p>

    <pre><code class="language-text">
Angular Performance
        │
        ├── Bundle Size Optimization
        ├── Change Detection Optimization
        ├── API & Browser Caching
        ├── Lazy Loading
        ├── Rendering Optimization
        └── Build Optimization
    </code></pre>

    <p><strong>1. Bundle Size Optimization</strong></p>

    <ul>
        <li>Use Lazy Loading for feature modules.</li>
        <li>Enable production build using <strong>ng build --configuration production</strong>.</li>
        <li>Use tree shaking to remove unused code.</li>
        <li>Import only required Angular Material modules.</li>
        <li>Replace large libraries with lightweight alternatives whenever possible.</li>
        <li>Compress JavaScript, CSS, and images using build optimization.</li>
        <li>Use standalone components where appropriate to reduce module overhead.</li>
    </ul>

    <p><strong>2. Change Detection Optimization</strong></p>

    <ul>
        <li>Use <strong>ChangeDetectionStrategy.OnPush</strong>.</li>
        <li>Use the <strong>async</strong> pipe instead of manual subscriptions.</li>
        <li>Implement <strong>trackBy</strong> in *ngFor.</li>
        <li>Avoid calling methods directly from templates.</li>
        <li>Detach change detection for heavy components when appropriate.</li>
        <li>Use Angular Signals where applicable (Angular 16+).</li>
    </ul>

    <pre><code class="language-typescript">
@Component({
  selector: 'app-users',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersComponent {}
    </code></pre>

    <p><strong>3. Caching Optimization</strong></p>

    <ul>
        <li>Cache frequently used API responses.</li>
        <li>Use RxJS shareReplay() to avoid duplicate HTTP requests.</li>
        <li>Use browser caching with proper Cache-Control headers.</li>
        <li>Use Service Workers (PWA) for offline caching.</li>
        <li>Store small static data locally when appropriate.</li>
    </ul>

    <pre><code class="language-typescript">
this.users$ = this.http.get('/api/users')
.pipe(
    shareReplay(1)
);
    </code></pre>

    <p><strong>4. Rendering Optimization</strong></p>

    <ul>
        <li>Implement virtual scrolling for large lists.</li>
        <li>Use pagination instead of rendering thousands of records.</li>
        <li>Load images lazily.</li>
        <li>Use skeleton loaders during API calls.</li>
    </ul>

    <p><strong>5. Build Optimization</strong></p>

    <ul>
        <li>Enable AOT (Ahead-of-Time) compilation.</li>
        <li>Enable optimization and minification in production builds.</li>
        <li>Remove unused dependencies.</li>
        <li>Analyze bundle size using source-map-explorer or Angular DevTools.</li>
    </ul>

    <p><strong>Summary Table</strong></p>

    <table>
        <thead>
            <tr>
                <th>Area</th>
                <th>Optimization</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Bundle Size</td>
                <td>Lazy loading, tree shaking, production build</td>
            </tr>
            <tr>
                <td>Change Detection</td>
                <td>OnPush, async pipe, trackBy, Signals</td>
            </tr>
            <tr>
                <td>Caching</td>
                <td>shareReplay(), browser cache, service workers</td>
            </tr>
            <tr>
                <td>Rendering</td>
                <td>Virtual scrolling, pagination, lazy images</td>
            </tr>
            <tr>
                <td>Build</td>
                <td>AOT, optimization, bundle analysis</td>
            </tr>
        </tbody>
    </table>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        I optimize Angular applications by reducing bundle size through lazy loading
        and tree shaking, minimizing change detection with OnPush, async pipe,
        and trackBy, and improving response time using API caching,
        shareReplay(), browser caching, and service workers.
    </div>
    `
  },
  "What are Lifecycle Hooks in Angular?": {
    "answer": `
    <p>
        <strong>Lifecycle Hooks</strong> are special methods provided by Angular
        that allow developers to execute code at different stages of a component's
        lifecycle, such as creation, initialization, change detection, rendering,
        and destruction.
    </p>

    <p>
        They are commonly used to initialize data, respond to input changes,
        perform custom change detection, access child components, and clean up
        resources before a component is destroyed.
    </p>

    <p><strong>Angular Component Lifecycle</strong></p>

    <pre><code class="language-text">
Constructor
      │
      ▼
ngOnChanges
      │
      ▼
ngOnInit
      │
      ▼
ngDoCheck
      │
      ▼
ngAfterContentInit
      │
      ▼
ngAfterContentChecked
      │
      ▼
ngAfterViewInit
      │
      ▼
ngAfterViewChecked
      │
      ▼
ngOnDestroy
    </code></pre>

    <p><strong>Common Lifecycle Hooks</strong></p>

    <ul>
        <li><strong>constructor</strong> - Initializes the class and injects dependencies.</li>
        <li><strong>ngOnChanges</strong> - Called when an @Input property changes.</li>
        <li><strong>ngOnInit</strong> - Called once after component initialization.</li>
        <li><strong>ngDoCheck</strong> - Invoked during every change detection cycle.</li>
        <li><strong>ngAfterContentInit</strong> - Called after projected content is initialized.</li>
        <li><strong>ngAfterContentChecked</strong> - Called after projected content is checked.</li>
        <li><strong>ngAfterViewInit</strong> - Called after the component view and child views are initialized.</li>
        <li><strong>ngAfterViewChecked</strong> - Called after the component view is checked.</li>
        <li><strong>ngOnDestroy</strong> - Called before the component is destroyed.</li>
    </ul>

    <p><strong>Example</strong></p>

    <pre><code class="language-typescript">
export class ProductComponent
implements OnInit, OnDestroy {

  ngOnInit(): void {
    console.log('Component Initialized');
  }

  ngOnDestroy(): void {
    console.log('Component Destroyed');
  }

}
    </code></pre>

    <p><strong>Common Uses</strong></p>

    <ul>
        <li>Load data from APIs in ngOnInit().</li>
        <li>Detect input changes using ngOnChanges().</li>
        <li>Access ViewChild elements in ngAfterViewInit().</li>
        <li>Unsubscribe from Observables in ngOnDestroy().</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Lifecycle Hooks are Angular methods that allow developers to execute
        code at different stages of a component's lifecycle, from creation and
        initialization to change detection and destruction.
    </div>
    `
  },
  "How do you handle error propagation and retry strategies with RxJS?": {
    "answer": `
    <p>
        <strong>RxJS</strong> provides powerful operators for handling errors and
        implementing retry mechanisms in asynchronous operations such as HTTP requests.
        Instead of handling errors in every component, it's recommended to centralize
        error handling using an <strong>HTTP Interceptor</strong> and use retry
        operators only for transient failures.
    </p>

    <p><strong>Error Handling Flow</strong></p>

    <pre><code class="language-text">
Component
      │
      ▼
Service
      │
      ▼
HTTP Request
      │
      ▼
Success ─────────────► Response
      │
      ▼
Error
      │
      ▼
catchError()
      │
      ▼
Log / Transform Error
      │
      ▼
Component or Global Error Handler
    </code></pre>

    <p><strong>Common RxJS Operators</strong></p>

    <ul>
        <li><strong>catchError()</strong> – Catches and handles errors.</li>
        <li><strong>throwError()</strong> – Re-throws an error after processing.</li>
        <li><strong>retry()</strong> – Retries a failed operation a fixed number of times.</li>
        <li><strong>retryWhen()</strong> – Retries based on custom logic such as delay or status code.</li>
        <li><strong>finalize()</strong> – Executes cleanup logic regardless of success or failure.</li>
        <li><strong>tap()</strong> – Performs logging or side effects without modifying the stream.</li>
    </ul>

    <p><strong>Error Handling Example</strong></p>

    <pre><code class="language-typescript">
getUsers() {
  return this.http.get('/api/users').pipe(
    catchError(error => {
      console.error(error);
      return throwError(() => error);
    })
  );
}
    </code></pre>

    <p><strong>Retry Example</strong></p>

    <pre><code class="language-typescript">
getUsers() {
  return this.http.get('/api/users').pipe(
    retry(3),
    catchError(error => {
      return throwError(() => error);
    })
  );
}
    </code></pre>

    <p><strong>Retry with Delay Example</strong></p>

    <pre><code class="language-typescript">
getUsers() {
  return this.http.get('/api/users').pipe(
    retryWhen(errors =>
      errors.pipe(delay(2000))
    )
  );
}
    </code></pre>

    <p><strong>Best Practices</strong></p>

    <ul>
        <li>Handle HTTP errors centrally using an HTTP Interceptor.</li>
        <li>Retry only transient failures such as network issues or HTTP 5xx errors.</li>
        <li>Do not retry client-side errors like 400 or 404.</li>
        <li>Show user-friendly error messages instead of raw server errors.</li>
        <li>Log errors for monitoring and troubleshooting.</li>
        <li>Use <strong>finalize()</strong> to stop loaders or perform cleanup.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        RxJS handles errors using <strong>catchError()</strong> and supports retry
        mechanisms with <strong>retry()</strong> and <strong>retryWhen()</strong>.
        In production applications, error handling is typically centralized using
        an HTTP Interceptor, while retries are applied only for temporary failures.
    </div>
    `
  },
  "How do you handle HTTP errors centrally using an HTTP Interceptor?": {
    "answer": `
    <p>
        An <strong>HTTP Interceptor</strong> allows us to intercept every HTTP
        request and response before they reach the component or service.
        Instead of writing <strong>catchError()</strong> in every service,
        we can handle errors in one central place, making the application
        cleaner, reusable, and easier to maintain.
    </p>

    <p><strong>Error Handling Flow</strong></p>

    <pre><code class="language-text">
Component
      │
      ▼
Service
      │
      ▼
HTTP Interceptor
      │
      ▼
Backend API
      │
      ▼
Response / Error
      │
      ▼
Interceptor Handles Error
      │
      ▼
Log Error / Show Notification
      │
      ▼
Return Error to Component
    </code></pre>

    <p><strong>HTTP Interceptor Example</strong></p>

    <pre><code class="language-typescript">
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler) {

    return next.handle(req).pipe(

      catchError((error: HttpErrorResponse) => {

        if (error.status === 401) {
          console.log('Unauthorized');
        }
        else if (error.status === 404) {
          console.log('Resource not found');
        }
        else if (error.status >= 500) {
          console.log('Server Error');
        }

        return throwError(() => error);
      })

    );
  }
}
    </code></pre>

    <p><strong>Register the Interceptor</strong></p>

    <pre><code class="language-typescript">
providers: [
{
    provide: HTTP_INTERCEPTORS,
    useClass: ErrorInterceptor,
    multi: true
}
]
    </code></pre>

    <p><strong>Benefits</strong></p>

    <ul>
        <li>Centralized error handling.</li>
        <li>Eliminates duplicate catchError() logic.</li>
        <li>Provides consistent error messages across the application.</li>
        <li>Supports logging and monitoring.</li>
        <li>Can redirect users on authentication failures.</li>
        <li>Easy to maintain and extend.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        I use an HTTP Interceptor to centrally handle all HTTP errors.
        It intercepts every request and response, processes errors based on
        their status codes, logs them, shows user-friendly messages,
        and returns the error to the caller when required.
    </div>
    `
  },
  "Explain the role of Angular CLI in build optimization and deployment.": {
    "answer": `
    <p>
        <strong>Angular CLI</strong> is the official command-line tool for Angular.
        It automates development, build, testing, and deployment tasks while providing
        several built-in optimizations for production applications.
    </p>

    <p><strong>Angular CLI Build & Deployment Flow</strong></p>

    <pre><code class="language-text">
Source Code
      │
      ▼
Angular CLI
      │
      ├── AOT Compilation
      ├── Tree Shaking
      ├── Minification
      ├── Bundling
      ├── Dead Code Elimination
      ├── Asset Optimization
      └── Output Generation
      │
      ▼
Optimized Production Build
      │
      ▼
Deploy to Web Server / Cloud
    </code></pre>

    <p><strong>Build Optimizations</strong></p>

    <ul>
        <li>Performs <strong>Ahead-of-Time (AOT)</strong> compilation to compile templates during build time.</li>
        <li>Uses <strong>Tree Shaking</strong> to remove unused code.</li>
        <li>Minifies JavaScript, CSS, and HTML.</li>
        <li>Bundles application files for efficient loading.</li>
        <li>Optimizes images, fonts, and static assets.</li>
        <li>Generates hashed filenames for effective browser caching.</li>
        <li>Supports differential loading for compatible browsers (where applicable).</li>
    </ul>

    <p><strong>Common CLI Commands</strong></p>

    <pre><code class="language-bash">
# Development
ng serve

# Production Build
ng build --configuration production

# Run Unit Tests
ng test

# Run End-to-End Tests
ng e2e

# Analyze Build
ng build --stats-json
    </code></pre>

    <p><strong>Deployment Process</strong></p>

    <ul>
        <li>Create a production build using <strong>ng build --configuration production</strong>.</li>
        <li>Generate optimized files inside the <strong>dist</strong> folder.</li>
        <li>Deploy the generated files to IIS, Nginx, Apache, Azure App Service, AWS S3, or other hosting platforms.</li>
        <li>Configure the web server to redirect all routes to <strong>index.html</strong> for Angular routing.</li>
    </ul>

    <p><strong>Best Practices</strong></p>

    <ul>
        <li>Always use production builds for deployment.</li>
        <li>Enable AOT and optimization.</li>
        <li>Use lazy loading to reduce the initial bundle size.</li>
        <li>Enable output hashing for browser caching.</li>
        <li>Integrate Angular CLI build commands into CI/CD pipelines.</li>
        <li>Analyze bundle size regularly to identify optimization opportunities.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Angular CLI automates the build and deployment process by performing
        AOT compilation, tree shaking, minification, bundling, and asset optimization,
        producing an optimized production-ready application that can be deployed
        to any web server or cloud platform.
    </div>
    `
  },
  "How do you call multiple APIs simultaneously in an Angular service?": {
    "answer": `
    <p>
        When multiple independent APIs need to be called simultaneously,
        Angular uses <strong>RxJS combination operators</strong>. The most
        commonly used operator for HTTP requests is
        <strong>forkJoin()</strong>.
    </p>

    <p>
        <strong>forkJoin()</strong> executes all HTTP requests in parallel
        and waits until all of them complete. Once every request succeeds,
        it returns a single combined response.
    </p>

    <p><strong>Execution Flow</strong></p>

    <pre><code class="language-text">
Component
      │
      ▼
Service
      │
      ▼
forkJoin()
      │
      ├── API 1
      ├── API 2
      ├── API 3
      └── API 4
      │
      ▼
Wait for All Responses
      │
      ▼
Combined Result
      │
      ▼
Component
    </code></pre>

    <p><strong>Example</strong></p>

    <pre><code class="language-typescript">
getDashboardData() {

  return forkJoin({

    users: this.http.get('/api/users'),

    orders: this.http.get('/api/orders'),

    products: this.http.get('/api/products')

  });

}
    </code></pre>

    <p><strong>Component</strong></p>

    <pre><code class="language-typescript">
this.dashboardService.getDashboardData()
.subscribe(result => {

   console.log(result.users);

   console.log(result.orders);

   console.log(result.products);

});
    </code></pre>

    <p><strong>Other RxJS Operators</strong></p>

    <ul>
        <li><strong>forkJoin()</strong> - Waits for all APIs to complete. Best for HTTP requests.</li>
        <li><strong>combineLatest()</strong> - Emits whenever any observable emits after all have emitted once.</li>
        <li><strong>zip()</strong> - Combines values one by one in sequence.</li>
        <li><strong>merge()</strong> - Processes responses as soon as they arrive.</li>
        <li><strong>concat()</strong> - Executes requests one after another.</li>
    </ul>

    <p><strong>Best Practices</strong></p>

    <ul>
        <li>Use <strong>forkJoin()</strong> for independent HTTP API calls.</li>
        <li>Handle errors for individual APIs if partial success is acceptable.</li>
        <li>Use an HTTP Interceptor for centralized error handling.</li>
        <li>Avoid nested subscriptions.</li>
        <li>Use strongly typed models for API responses.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        I use <strong>forkJoin()</strong> to execute multiple independent HTTP
        requests in parallel. It waits until all APIs complete and then returns
        a single combined response, reducing the overall response time compared
        to sequential API calls.
    </div>
    `
  },
  "How do you handle dependent API calls in Angular using RxJS?": {
    "answer": `
    <p>
        When one API depends on the response of another API,
        the requests should be executed sequentially instead of
        in parallel. In RxJS, this is commonly achieved using
        <strong>switchMap()</strong>.
    </p>

    <p><strong>Execution Flow</strong></p>

    <pre><code class="language-text">
Component
      │
      ▼
API 1
      │
      ▼
switchMap()
      │
      ▼
API 2 (uses API 1 response)
      │
      ▼
switchMap()
      │
      ▼
API 3 (uses API 2 response)
      │
      ▼
Combined Result
      │
      ▼
Component
    </code></pre>

    <p><strong>Example</strong></p>

    <pre><code class="language-typescript">
this.http.get<User>('/api/user').pipe(

  switchMap(user =>

    this.http.get<Order[]>(
      '/api/orders/' + user.id
    )

  ),

  switchMap(orders =>

    this.http.get<Payment[]>(
      '/api/payments/' + orders[0].id
    )

  )

).subscribe(result => {

    console.log(result);

});
    </code></pre>

    <p><strong>Why switchMap?</strong></p>

    <ul>
        <li>Cancels the previous request if a new value is emitted.</li>
        <li>Avoids nested subscriptions.</li>
        <li>Keeps the code clean and readable.</li>
        <li>Ideal for dependent HTTP requests.</li>
    </ul>

    <p><strong>When to use other mapping operators?</strong></p>

    <ul>
        <li><strong>switchMap()</strong> - Latest request only (most common for HTTP).</li>
        <li><strong>concatMap()</strong> - Execute requests sequentially without cancellation.</li>
        <li><strong>mergeMap()</strong> - Execute multiple requests in parallel.</li>
        <li><strong>exhaustMap()</strong> - Ignore new requests while one is already running.</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        For dependent API calls, I use <strong>switchMap()</strong> to chain
        requests without nested subscriptions. If every request must complete
        in order without cancellation, I use <strong>concatMap()</strong>.
    </div>
    `
  },
  "If an Angular application takes a long time to load, how would you improve its performance?": {
    "answer": `
    <p>
        If an Angular application is slow to load, I first identify whether the
        issue is related to the <strong>initial bundle size</strong>,
        <strong>API calls</strong>, <strong>change detection</strong>,
        <strong>rendering</strong>, or <strong>network latency</strong>.
        Then I apply appropriate optimization techniques.
    </p>

    <p><strong>Performance Optimization Process</strong></p>

    <pre><code class="language-text">
Slow Angular Application
          │
          ▼
Analyze Performance
          │
          ├── Large Bundle
          ├── Slow APIs
          ├── Too Many Components
          ├── Large Images
          ├── Unnecessary Change Detection
          └── Multiple HTTP Calls
          │
          ▼
Apply Optimizations
          │
          ▼
Faster Application
    </code></pre>

    <p><strong>Common Optimization Techniques</strong></p>

    <ul>
        <li>Implement Lazy Loading for feature modules.</li>
        <li>Enable production build using <strong>ng build --configuration production</strong>.</li>
        <li>Use OnPush Change Detection where applicable.</li>
        <li>Use trackBy with *ngFor to minimize DOM updates.</li>
        <li>Load independent APIs in parallel using <strong>forkJoin()</strong>.</li>
        <li>Implement caching for frequently used data.</li>
        <li>Compress and optimize images.</li>
        <li>Remove unused libraries and code.</li>
        <li>Enable Gzip/Brotli compression on the server.</li>
        <li>Minimize bundle size using tree shaking and code splitting.</li>
    </ul>

    <p><strong>Example - Lazy Loading</strong></p>

    <pre><code class="language-typescript">
{
  path: 'admin',
  loadChildren: () =>
    import('./admin/admin.module')
      .then(m => m.AdminModule)
}
    </code></pre>

    <p><strong>Example - OnPush Change Detection</strong></p>

    <pre><code class="language-typescript">
@Component({
  selector: 'app-product',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductComponent { }
    </code></pre>

    <p><strong>Example - trackBy</strong></p>

    <pre><code class="language-html">
&lt;li *ngFor="let emp of employees; trackBy: trackById"&gt;
  {{ emp.name }}
&lt;/li&gt;
    </code></pre>

    <pre><code class="language-typescript">
trackById(index: number, item: any) {
  return item.id;
}
    </code></pre>

    <p><strong>Tools Used for Analysis</strong></p>

    <ul>
        <li>Chrome DevTools (Network & Performance tabs).</li>
        <li>Angular DevTools.</li>
        <li>Lighthouse.</li>
        <li>Source Map Explorer (Bundle Analysis).</li>
    </ul>

    <p><strong>Real-Time Example</strong></p>

    <p>
        In one project, the dashboard loaded slowly because several feature
        modules were loaded during application startup and multiple APIs were
        called sequentially. We implemented lazy loading, loaded independent APIs
        in parallel using <strong>forkJoin()</strong>, enabled production build,
        and optimized images, which significantly reduced the page load time.
    </p>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        To improve Angular application performance, I first identify the
        bottleneck using Chrome DevTools and Angular DevTools. Then I optimize
        bundle size with lazy loading and production builds, improve rendering
        using OnPush and trackBy, parallelize API calls where possible, cache
        frequently used data, and optimize static assets such as images.
    </div>
    `
  },
  "What are Reactive Forms in Angular?": {
    "answer": `
    <p>
        <strong>Reactive Forms</strong> are a model-driven approach for creating
        and managing forms in Angular. The form structure, validation, and data
        are defined and controlled in the <strong>TypeScript component</strong>
        rather than in the HTML template.
    </p>

    <p>
        Reactive Forms provide better scalability, testability, and maintainability,
        making them the preferred choice for complex forms in enterprise
        applications.
    </p>

    <p><strong>Reactive Form Flow</strong></p>

    <pre><code class="language-text">
Component (.ts)
      │
Create FormGroup
      │
      ▼
FormControl
      │
      ▼
Validation
      │
      ▼
HTML Template
      │
      ▼
User Input
      │
      ▼
Form Model Updated
    </code></pre>

    <p><strong>Example</strong></p>

    <pre><code class="language-typescript">
import { FormBuilder, Validators } from '@angular/forms';

export class LoginComponent {

  constructor(private fb: FormBuilder) {}

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  onSubmit() {
    console.log(this.loginForm.value);
  }
}
    </code></pre>

    <p><strong>HTML</strong></p>

    <pre><code class="language-html">
&lt;form [formGroup]="loginForm"
      (ngSubmit)="onSubmit()"&gt;

  &lt;input
      formControlName="email"&gt;

  &lt;input
      type="password"
      formControlName="password"&gt;

  &lt;button type="submit"&gt;
      Login
  &lt;/button&gt;

&lt;/form&gt;
    </code></pre>

    <p><strong>Main Building Blocks</strong></p>

    <ul>
        <li><strong>FormControl</strong> - Represents a single form field.</li>
        <li><strong>FormGroup</strong> - Groups multiple FormControls.</li>
        <li><strong>FormArray</strong> - Represents a dynamic list of controls.</li>
        <li><strong>Validators</strong> - Performs form validation.</li>
    </ul>

    <p><strong>Advantages</strong></p>

    <ul>
        <li>Model-driven approach.</li>
        <li>Easy to implement complex validations.</li>
        <li>Better unit testing.</li>
        <li>Supports dynamic forms using FormArray.</li>
        <li>Provides synchronous access to form data.</li>
    </ul>

    <p><strong>When to Use</strong></p>

    <ul>
        <li>Large or complex forms.</li>
        <li>Dynamic forms.</li>
        <li>Custom validation.</li>
        <li>Enterprise applications.</li>
    </ul>

    <p><strong>Real-Time Example</strong></p>

    <p>
        A customer registration form with multiple sections, dynamic address
        fields, and complex validations is best implemented using Reactive Forms
        because all form logic is managed in the component, making it easier to
        maintain and test.
    </p>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Reactive Forms are Angular's model-driven forms where the form model,
        validation, and business logic are managed in the TypeScript component.
        They are ideal for complex, dynamic, and enterprise-level applications.
    </div>
    `
  },
  "Angular Global Error Handler": {
    "answer": `
    <p>
        Angular provides a global error handling mechanism through the
        <strong>ErrorHandler</strong> class. By default, Angular logs errors
        to the console, but we can create a custom error handler to log errors
        to an external service, show user-friendly messages, or perform other
        actions when an error occurs.
    </p>

    <p><strong>Global Error Handling Flow</strong></p>

    <pre><code class="language-text">
Component / Service
      │
      ▼
Error Occurs
      │
      ▼
Custom ErrorHandler
      │
      ├── Log Error to Console
      ├── Send Error to External Service
      ├── Show User-Friendly Message
      └── Perform Cleanup Actions
    </code></pre>

    <p><strong>Custom Error Handler Example</strong></p>

    <pre><code class="language-typescript">
import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {

  handleError(error: any): void {
    // Log error to console
    console.error('An error occurred:', error);

    // Send error to external logging service
    // this.loggingService.logError(error);

    // Show user-friendly message
    alert('An unexpected error occurred. Please try again later.');
  }
}
    </code></pre>

    <p><strong>Register the Custom Error Handler</strong></p>

    <pre><code class="language-typescript">
providers: [
{
    provide: ErrorHandler,
    useClass: GlobalErrorHandler
}
]
    </code></pre>

    <p><strong>Best Practices</strong></p>

    <ul>
        <li>Log errors to an external monitoring service.</li>
        <li>Show user-friendly messages instead of raw errors.</li>
        <li> Avoid exposing sensitive information in error messages.</li>
        <li>Use try-catch blocks for synchronous code where appropriate.</li>
        <li>Handle errors in Observables using catchError() and throwError().</li>
        <li>Perform cleanup actions if necessary (e.g., unsubscribe from Observables).</li>
    </ul>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Angular's global error handling is implemented using a custom ErrorHandler
        class, which allows centralized logging, user-friendly messaging, and
        integration with external monitoring services.
    </div>
    `
  },
  "What is the Angular Component Lifecycle?": {
    "answer": `
    <p>
        The <strong>Angular Component Lifecycle</strong> is a sequence of
        lifecycle hooks that Angular calls from the moment a component is
        created until it is destroyed. These hooks allow developers to execute
        code at different stages of a component's life.
    </p>

    <p><strong>Angular Lifecycle Flow</strong></p>

    <pre><code class="language-text">
Component Created
        │
        ▼
constructor()
        │
        ▼
ngOnChanges()
        │
        ▼
ngOnInit()
        │
        ▼
ngDoCheck()
        │
        ▼
ngAfterContentInit()
        │
        ▼
ngAfterContentChecked()
        │
        ▼
ngAfterViewInit()
        │
        ▼
ngAfterViewChecked()
        │
        ▼
ngOnDestroy()
    </code></pre>

    <p><strong>Lifecycle Hooks</strong></p>

    <p><strong>1. constructor()</strong></p>

    <ul>
        <li>Called when the component is created.</li>
        <li>Used for Dependency Injection.</li>
        <li>Avoid writing business logic or API calls here.</li>
    </ul>

    <p><strong>2. ngOnChanges()</strong></p>

    <ul>
        <li>Called whenever an <strong>@Input()</strong> property changes.</li>
        <li>Receives the previous and current values.</li>
    </ul>

    <p><strong>3. ngOnInit()</strong></p>

    <ul>
        <li>Called once after the component is initialized.</li>
        <li>Ideal place for API calls and initialization logic.</li>
    </ul>

    <p><strong>4. ngDoCheck()</strong></p>

    <ul>
        <li>Called during every change detection cycle.</li>
        <li>Used for custom change detection.</li>
    </ul>

    <p><strong>5. ngAfterContentInit()</strong></p>

    <ul>
        <li>Called once after projected content using <strong>&lt;ng-content&gt;</strong> is initialized.</li>
    </ul>

    <p><strong>6. ngAfterContentChecked()</strong></p>

    <ul>
        <li>Called after every check of projected content.</li>
    </ul>

    <p><strong>7. ngAfterViewInit()</strong></p>

    <ul>
        <li>Called once after the component's view and child views are initialized.</li>
        <li>Used with <strong>@ViewChild</strong>.</li>
    </ul>

    <p><strong>8. ngAfterViewChecked()</strong></p>

    <ul>
        <li>Called after every change detection of the component's view.</li>
    </ul>

    <p><strong>9. ngOnDestroy()</strong></p>

    <ul>
        <li>Called just before the component is destroyed.</li>
        <li>Used to unsubscribe Observables, clear timers, and release resources.</li>
    </ul>

    <p><strong>Best Practices</strong></p>

    <ul>
        <li>Use constructor() only for Dependency Injection.</li>
        <li>Use ngOnInit() for API calls and initialization.</li>
        <li>Avoid heavy processing inside ngDoCheck().</li>
        <li>Always clean up subscriptions in ngOnDestroy().</li>
    </ul>

    <p><strong>Real-Time Example</strong></p>

    <p>
        In an Employee Management application, the component injects services in
        the constructor, loads employee data in ngOnInit(), updates the UI when
        @Input values change in ngOnChanges(), accesses child components in
        ngAfterViewInit(), and unsubscribes from Observables in ngOnDestroy() to
        prevent memory leaks.
    </p>

    <p><strong>Interview One-Liner:</strong></p>

    <div class="interview-answer">
        Angular lifecycle hooks allow developers to execute code at different
        stages of a component's lifecycle, from creation to destruction. The
        most commonly used hooks are constructor(), ngOnInit(),
        ngOnChanges(), and ngOnDestroy().
    </div>
    `
  },
  "Provider in Angular?": {
    "answer": `
    <p>A provider is an object that tells Angular's Dependency Injection (DI) system how 
    to create and supply an instance of a service or other dependency whenever it is requested.</p>
    `
  }
};
