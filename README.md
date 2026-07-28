# Travlr Full Stack Application

## Architecture

Throughout this project, I worked with multiple approaches to frontend development, including Express HTML, JavaScript, and an Angular single-page application (SPA). The Express HTML portion of the application relied on server-side rendering, where the server generated and delivered complete HTML pages to the user. JavaScript was used to add client-side functionality and improve user interaction. The Angular SPA provided a more advanced frontend experience by allowing the application to dynamically update content without requiring full page reloads. Angular components, routing, services, and data binding created a more responsive and organized user experience.

The Angular SPA architecture also separated the frontend responsibilities from the backend logic. Instead of the server handling all page rendering, the frontend could request and display data through API calls. This made the application more scalable and easier to maintain because the frontend and backend could be developed and updated independently.

The backend used MongoDB as the database because it is a NoSQL database that stores information as flexible documents. MongoDB works well with full stack applications because its document structure is similar to JSON objects commonly exchanged between the frontend and backend. This flexibility made it easier to store and retrieve travel data without requiring a rigid relational database structure. MongoDB also allows developers to easily modify and expand data models as application requirements change.

## Functionality

JSON (JavaScript Object Notation) is a lightweight format used for transferring and storing data, while JavaScript is a programming language used to create application logic and behavior. Although they have similar names and syntax, they serve different purposes. JSON does not contain functions or executable code; it only represents data. In this project, JSON connected the Angular frontend and Express backend by allowing the frontend to send requests and receive responses from API endpoints. For example, trip information retrieved from MongoDB was converted into JSON and sent through the API to be displayed in the Angular application.

During development, I refactored code to improve organization, efficiency, and maintainability. One example was creating reusable Angular components instead of repeating HTML and logic throughout the application. Components such as the navigation bar and trip cards allowed common interface elements to be reused across different pages. I also created services to handle API communication and authentication logic rather than placing that functionality directly inside individual components.

Reusable UI components provide several benefits, including reducing duplicate code, improving consistency across the application, and making future updates easier. If a component needs to be changed, the update can be made in one location instead of modifying multiple files. This approach follows software development best practices and makes applications easier to scale.

## Testing

Testing a full stack application requires verifying that communication between the frontend, backend, and database works correctly. API testing involves checking that endpoints respond properly to different types of requests. In this project, GET requests were tested to confirm that trip information could be retrieved from the database and displayed in the application. PUT requests were tested by editing existing trip information and confirming that changes were successfully saved back to MongoDB.

Adding security introduced additional testing requirements because certain API endpoints needed authentication. JSON Web Tokens (JWT) were implemented to verify that users had permission to access protected functionality. Testing tools such as Postman were used to send requests, test authentication, and verify that protected routes rejected unauthorized users. Browser developer tools and the Express server console were also useful for troubleshooting errors and confirming that frontend requests were successfully reaching the backend.

Understanding methods, endpoints, and security is important in full stack development because they control how different parts of an application communicate. HTTP methods such as GET, POST, and PUT define the type of action being requested, while endpoints provide specific locations for accessing application functionality. Security ensures that sensitive operations are protected and only available to authenticated users.

## Reflection

This course helped me progress toward my professional goals by giving me practical experience developing a complete full stack web application. Before this course, I had experience with frontend design and programming, but this project helped me understand how frontend interfaces connect with backend services, databases, and authentication systems.

Throughout the course, I developed skills in Angular, Express, MongoDB, REST APIs, JSON data communication, and secure user authentication. I also improved my ability to organize code using components, services, and reusable structures. Learning how to build both the customer-facing and administrative sides of an application gave me a better understanding of the complete development process.

These skills will help me become a stronger candidate in the web development field because I can now approach projects with a full stack perspective. I have gained experience not only designing user interfaces but also building the backend systems that support them. This course has helped me become more confident in creating functional, secure, and maintainable web applications.
