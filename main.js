const dayReports = {
  1: `Day 1: Today marked the beginning of the advanced MERN stack training program, building upon the fundamental concepts of HTML, CSS, JavaScript, React, Node.js, Express.js, and MongoDB covered during basic training. The session focused on understanding the architecture of modern full-stack web applications and exploring how different technologies work together to develop scalable, maintainable, and interactive applications.

The session began with a detailed discussion of the MERN stack architecture, including the presentation layer, application layer, server-side processing, and database layer. Students revised the client-server architecture and explored how HTTP requests and responses facilitate communication between frontend and backend systems. The concepts of RESTful architecture, stateless communication, JSON data exchange, and asynchronous request handling were discussed in detail.

Next, attention was given to advanced JavaScript concepts that are essential for professional full-stack development. Topics included closures, lexical scope, higher-order functions, promises, async/await, destructuring, modules, and error propagation. Students explored how asynchronous programming helps applications perform database operations and external API requests without blocking execution.

The session also introduced the importance of clean architecture, separation of concerns, reusable components, and modular programming. Students discussed how large applications should be divided into independent frontend components, backend controllers, routes, middleware, and database models.

Practical exercises involved analyzing an existing MERN application structure, understanding the complete request-response lifecycle, and identifying opportunities for improving code organization. By the end of the day, students developed a deeper understanding of advanced web application architecture and prepared themselves for implementing complex full-stack functionalities in the upcoming sessions.`,

  2: `Day 2: Today's session focused on advanced JavaScript programming concepts and asynchronous execution, which play an important role in developing efficient and scalable MERN stack applications. The session began with a detailed explanation of the JavaScript execution model, including the call stack, memory allocation, execution contexts, and event loop.

Students explored the differences between synchronous and asynchronous execution and learned how JavaScript handles multiple operations efficiently through callbacks, promises, and async/await. The concepts of microtask and macrotask queues were discussed with practical examples to understand the execution order of asynchronous operations.

The session further covered advanced array and object manipulation techniques using map(), filter(), reduce(), find(), some(), every(), Object.keys(), Object.values(), and Object.entries(). These methods were demonstrated through practical examples involving user records, messages, and application data. Students also explored optional chaining, nullish coalescing, spread operators, rest parameters, and destructuring to write concise and maintainable code.

Another important topic was error handling in asynchronous applications. Students learned how to use try-catch-finally blocks, promise rejection handling, and custom error objects to manage unexpected situations effectively. The importance of avoiding unhandled promise rejections and maintaining predictable application behavior was highlighted.

Practical exercises included processing collections of user information, filtering records based on conditions, transforming API responses, and implementing asynchronous functions. Students also learned how these concepts are applied in Express controllers, database operations, and React API integration.

By the end of the session, students gained confidence in advanced JavaScript programming and understood how asynchronous execution, functional programming, and proper error handling contribute to reliable full-stack application development.`,

  3: `Day 3: Today's session focused on advanced React.js concepts and component architecture for developing scalable and maintainable frontend applications. The session began with a revision of functional components, JSX, props, state, and component composition. Students explored how complex user interfaces can be divided into smaller reusable components to improve maintainability and reduce code duplication.

The primary focus was on React Hooks, particularly useState, useEffect, useRef, useMemo, and useCallback. Students learned how these hooks manage component state, perform side effects, maintain references, and optimize unnecessary calculations and function recreations. Practical examples demonstrated how useEffect can be used for API requests, event listeners, and component lifecycle-related operations.

The session also covered controlled and uncontrolled components, form handling, conditional rendering, and dynamic list rendering. Students learned the importance of assigning unique keys to list elements and managing state updates without directly modifying existing state objects.

Another important concept discussed was component re-rendering and React's rendering behavior. Students explored how unnecessary re-renders can affect application performance and how memoization techniques such as React.memo, useMemo, and useCallback can improve efficiency when applied appropriately.

Hands-on exercises involved developing reusable navigation bars, profile components, user cards, message containers, and interactive forms. Students also practiced organizing components into logical folders and separating reusable utility functions from presentation components.

By the end of the day, students developed a strong understanding of advanced React development practices and learned how to design modular, reusable, and performance-conscious user interfaces for large-scale applications.`,

  4: `Day 4: Today's session focused on advanced state management and frontend application architecture using React Context API and custom hooks. Students learned how complex applications manage shared information across multiple components without repeatedly passing data through props.

The session began with an in-depth explanation of prop drilling and the problems associated with passing data through multiple component levels. The Context API was introduced as a solution for sharing application-wide information such as authenticated user details, theme preferences, notification counts, and application settings.

Students practiced creating context providers, defining global state, consuming context through useContext, and updating shared values from different components. Special attention was given to organizing context providers and avoiding unnecessary updates that could trigger excessive component re-rendering.

The session further covered custom React hooks, which allow developers to extract reusable stateful logic from components. Practical examples included creating hooks for managing authentication state, handling API requests, managing form inputs, and tracking application loading states.

Another major topic was React Router and advanced navigation. Students explored nested routes, dynamic route parameters, navigation using useNavigate, location handling, and protected routes. They learned how authenticated users can be redirected to appropriate pages while unauthorized users are restricted from accessing private sections.

Practical implementation involved creating a multi-page application structure containing login, signup, dashboard, profile, and settings pages. Students also implemented conditional navigation based on authentication status and user information.

By the end of the session, students understood how global state management, custom hooks, and protected routing contribute to building organized and scalable React applications. These concepts provided the foundation for developing ChatID's authentication system and application-wide user state management.`,

  5: `Day 5: Today's session focused on advanced React frontend development, API integration, and efficient communication between the client and server. The session began with an overview of REST APIs and how frontend applications interact with backend services using HTTP methods such as GET, POST, PUT, PATCH, and DELETE.

Students explored Axios for making HTTP requests and learned how to organize API communication through reusable service files. The importance of separating API logic from UI components was discussed to improve code readability, maintainability, and debugging.

The session covered Axios instances, base URLs, request configuration, response handling, and interceptors. Students learned how request interceptors can automatically attach authentication tokens to outgoing requests, while response interceptors can help handle common errors and authentication failures consistently.

Another important topic was asynchronous data management in React. Students implemented loading indicators, error messages, conditional rendering, and empty-state handling while fetching information from backend APIs. The importance of preventing duplicate requests and handling component cleanup was also discussed.

Practical exercises involved building dynamic user listing pages, profile information sections, search interfaces, and dashboard components connected to backend APIs. Students practiced retrieving server-side data, updating application state, and displaying responses without refreshing the browser.

The session also introduced pagination, search queries, filtering, and sorting from the frontend perspective. These techniques were demonstrated using sample datasets to understand how large collections of records can be presented efficiently.

By the end of the day, students gained practical experience in connecting React applications with backend APIs and learned how structured API services, interceptors, and asynchronous state handling improve frontend application architecture.`,

  6: `Day 6: Today's session concentrated on advanced Node.js and Express.js backend architecture. The session began with a detailed discussion of the Node.js runtime, event-driven programming, non-blocking input/output operations, and the event loop. Students explored how Node.js handles concurrent requests efficiently through its asynchronous execution model.

The class then focused on designing a scalable Express.js backend using modular architecture. Students learned the importance of separating routes, controllers, models, middleware, configuration files, and utility functions. This approach helps developers maintain large applications without placing all application logic inside a single server file.

Advanced routing concepts were discussed, including route parameters, query parameters, request body processing, and centralized error handling. Students learned how controllers receive requests, validate information, execute business logic, and return appropriate HTTP responses.

The session also covered custom middleware development. Students explored middleware for request logging, authentication verification, input validation, error handling, and handling cross-origin requests using CORS configuration.

Another important area was environment configuration using dotenv. Students learned how to maintain separate configuration values for development and production environments and why sensitive information such as database credentials, authentication secrets, and API keys should never be hardcoded into application files.

Practical exercises involved creating a modular Express application with separate authentication, user, and resource routes. Students implemented controller functions, reusable middleware, and centralized error responses.

By the end of the session, students understood how to structure a professional backend application and implement scalable request handling using Node.js and Express.js. These concepts were directly applicable to the development of the ChatID backend.`,

  7: `Day 7: Today's session focused on advanced MongoDB database management and Mongoose integration. The session began with a revision of NoSQL database concepts, collections, documents, and basic CRUD operations. Students then explored how database design affects the performance, scalability, and reliability of full-stack applications.

The class covered advanced MongoDB schema design, including embedded documents, referenced documents, one-to-one relationships, one-to-many relationships, and data normalization considerations. Students learned when to embed information within a document and when to maintain references between different collections.

The session further introduced Mongoose schemas, models, validation rules, default values, timestamps, and custom schema methods. Students explored how Mongoose provides a structured way to interact with MongoDB while maintaining consistency in application data.

Advanced querying techniques were discussed, including find(), findOne(), findById(), select(), sort(), limit(), skip(), and populate(). Students learned how populate() helps retrieve related documents and how projections can reduce unnecessary data transfer.

Another important topic was indexing. The session explained how indexes improve query performance and why frequently searched fields should be considered during database design. Students also explored unique indexes and compound indexes through practical examples.

Practical exercises included designing user, conversation, and message collections for a communication application. Students analyzed relationships between users and conversations and learned how message records can reference their respective conversations.

By the end of the day, students developed a deeper understanding of MongoDB data modeling, Mongoose validation, relationship management, and query optimization. This knowledge prepared them for implementing the database architecture of ChatID.`,

  8: `Day 8: Today's session focused on advanced backend authentication, authorization, and application security. The session began with an explanation of authentication and authorization and the differences between identifying a user and determining what resources that user is permitted to access.

Students explored password security and learned why passwords should never be stored in plain text. The bcrypt library was discussed in detail, including password hashing, salt generation, and password comparison during login operations.

The session further covered JSON Web Tokens (JWT), including token generation, token verification, payload structure, expiration, and secure token handling. Students learned how authentication middleware verifies incoming tokens and identifies the authenticated user before allowing access to protected backend routes.

Another important topic was access control and ownership validation. Students explored how applications should ensure that users can only access or modify resources they are authorized to use. Examples included protecting user profiles, private conversations, and message-related operations.

The class also discussed common web application security concerns, including cross-site scripting, injection attacks, brute-force login attempts, insecure secret management, and unauthorized API access. Security practices such as input validation, request sanitization, rate limiting, and secure environment configuration were introduced.

Practical exercises involved implementing signup and login APIs, hashing passwords with bcrypt, generating JWT tokens, and creating authentication middleware. Students tested protected routes using Postman and verified the behavior of valid, expired, and invalid authentication tokens.

By the end of the session, students understood the importance of secure authentication and authorization mechanisms and gained practical experience in implementing secure user access for production-oriented MERN applications.`,

  9: `Day 9: Today's session introduced real-time communication technologies using Socket.IO and their applications in modern web development. The session focused on understanding the difference between traditional HTTP request-response communication and persistent bidirectional communication between clients and servers.

Students learned how WebSocket-based communication enables a server and connected clients to exchange information in real time without repeatedly initiating separate HTTP requests. The role of Socket.IO in simplifying real-time event-based communication was discussed in detail.

The session covered Socket.IO server initialization, client connection management, event emission, event listeners, and disconnection handling. Students explored important methods such as emit(), on(), join(), leave(), and broadcast operations.

The concepts of rooms and namespaces were introduced to understand how communication can be organized between different groups of connected users. Practical examples demonstrated how a server can send messages to a particular room instead of broadcasting information to every connected client.

Another important topic was integrating Socket.IO with an Express application. Students learned how to initialize the HTTP server, attach the Socket.IO instance, and organize socket event handlers separately from the main server configuration.

Hands-on exercises involved creating a basic real-time messaging environment in which multiple browser clients could connect to a server and exchange messages instantly. Students also explored connection status indicators and handling unexpected disconnections.

By the end of the day, students gained practical knowledge of real-time communication and understood how Socket.IO can be used to implement instant messaging, online presence, notifications, and other interactive features in ChatID.`,

  10: `Day 10: Today's session focused on advanced real-time messaging architecture and the practical implementation of private communication features. Building upon the Socket.IO concepts introduced in the previous session, students explored how a real-time messaging system manages multiple users, conversations, and message delivery.

The session began with designing a conversation-based messaging architecture. Students learned how messages should be associated with individual conversations and how conversation records can maintain references to their participating users. The importance of maintaining consistent database relationships was discussed.

The class then covered private messaging using Socket.IO rooms. Students explored how authenticated users can join relevant conversation rooms and how messages can be emitted only to the intended participants. The session emphasized validating conversation membership on the server before allowing users to join rooms or send messages.

Another important concept was message persistence. Students learned why messages must be stored in MongoDB instead of relying exclusively on socket events. Practical examples demonstrated how a message can be saved to the database and then delivered to connected users through Socket.IO.

The session also discussed message ordering, timestamps, duplicate event handling, and delivery reliability. Students explored how frontend components can update message lists dynamically when new messages arrive without refreshing the page.

Hands-on exercises included creating private messaging APIs, implementing socket-based message events, storing messages in MongoDB, and retrieving previous conversation messages. Testing was performed using multiple browser sessions to simulate communication between different users.

By the end of the session, students understood the architecture of a real-time messaging application and gained practical knowledge of combining MongoDB, Express.js, Node.js, and Socket.IO to support private communication.`,

  11: `Day 11: Today's session focused on advanced messaging features and improving the overall functionality of real-time communication applications. The session began with understanding the different states of a message and how a modern messaging platform provides meaningful feedback to users during conversations.

Students explored message delivery and read-receipt concepts. The importance of distinguishing between sent, delivered, and read states was discussed. Practical examples demonstrated how message status information can be maintained in MongoDB and updated through backend APIs and real-time socket events.

The session also covered typing indicators. Students learned how a client can emit typing and stop-typing events and how the server can forward these events to other participants in the same conversation. The importance of managing event frequency and avoiding unnecessary network traffic was highlighted.

Another major topic was online presence and last-seen functionality. Students explored how socket connection and disconnection events can help maintain a user's online status. They also discussed why online status should be managed carefully when a user has multiple active browser sessions or devices.

The class further covered unread message counts, latest-message previews, and conversation-list updates. Students learned how these features improve usability by helping users identify recent activity and unread conversations.

Practical implementation involved creating typing indicators, online/offline status updates, read-receipt events, and dynamic conversation previews. Students also explored updating the frontend immediately when socket events were received.

By the end of the session, students understood how advanced messaging features work together to create a smooth communication experience. These concepts formed an important part of the ChatID project, making it more interactive and closer to a practical real-world messaging platform.`,

  12: `Day 12: Today's session focused on advanced message management, media uploads, and cloud-based file storage in MERN applications. The session began with discussing the importance of allowing users to manage their previously sent messages and exchange different types of media through a communication platform.

Students explored message editing and deletion functionality. They learned how to design backend APIs that allow authenticated users to modify or delete only their own messages. Ownership verification, database updates, and appropriate HTTP status responses were discussed in detail.

The session also covered message replies and reactions. Students explored how a message can reference another message to maintain reply context and how reactions can be represented using structured data. The importance of validating user permissions before modifying message-related information was highlighted.

Another major topic was file and image uploading using Multer and Cloudinary. Students learned how multipart/form-data requests work and how uploaded files can be processed by backend middleware before being transferred to cloud storage.

The class discussed secure media handling, supported file formats, file-size restrictions, upload errors, and cloud storage configuration. Students also explored how Cloudinary generates accessible media URLs that can be stored in MongoDB and retrieved by the frontend.

Practical exercises involved implementing profile image uploads, message attachment handling, image previews, message editing, deletion, replies, and reaction functionality. Students tested these operations using Postman and React components.

By the end of the day, students gained practical knowledge of advanced message management and cloud-based media integration. These features helped expand the functionality of ChatID beyond basic text communication.`,

  13: `Day 13: Today's session focused on frontend optimization, advanced user experience design, and responsive application development using React.js. The session began with discussing the importance of designing interfaces that remain efficient, accessible, and consistent across different devices and screen sizes.

Students explored advanced component composition techniques and reusable UI patterns. The session covered conditional rendering, dynamic component updates, reusable modals, dropdown menus, notification interfaces, and responsive navigation structures.

A major focus was on optimizing React application performance. Students explored React.memo, useMemo, and useCallback and discussed when memoization is useful. The importance of avoiding unnecessary state updates and keeping component responsibilities well defined was emphasized.

The session further introduced efficient list rendering techniques and pagination. Students learned how large message collections can affect browser performance and explored methods such as loading messages in smaller batches and maintaining efficient component rendering.

Another important topic was frontend error handling and user feedback. Students implemented loading skeletons, error notifications, empty states, confirmation dialogs, and success messages. The importance of providing immediate and understandable feedback during user interactions was discussed.

Practical exercises involved developing responsive chat layouts, conversation sidebars, message bubbles, user profile sections, settings interfaces, and reusable modal components. Students also worked on improving the appearance of different message states and adapting the interface for smaller screens.

By the end of the session, students understood how frontend performance optimization, reusable UI components, and responsive design contribute to a professional application. These practices were applied to improve the overall user experience and interface consistency of ChatID.`,

  14: `Day 14: Today's session focused on advanced application security, backend optimization, testing, and debugging techniques. The session began with a discussion on common security vulnerabilities that may occur in full-stack applications and the importance of protecting both user information and application resources.

Students explored security middleware and packages such as Helmet and express-rate-limit. The importance of configuring appropriate CORS policies, validating incoming requests, protecting sensitive endpoints, and managing environment variables was discussed.

The class also covered API optimization and database performance. Students learned how unnecessary database queries can affect server response time and explored the use of indexes, projections, pagination, and efficient query conditions to improve application performance.

Another major topic was centralized error handling. Students learned how to create reusable error-handling middleware and maintain consistent error responses across different backend routes. The importance of separating operational errors from unexpected programming errors was also introduced.

The session further covered debugging techniques using browser developer tools, Node.js debugging capabilities, console logging, and Postman. Students practiced identifying issues related to API requests, database connections, authentication, and frontend-backend communication.

Practical exercises involved testing authentication routes, verifying message ownership restrictions, checking invalid input handling, and identifying issues in real-time socket communication. Students also explored edge cases such as expired tokens, missing fields, unavailable database connections, and unexpected client disconnections.

By the end of the day, students developed a better understanding of application security, performance optimization, and systematic debugging. They learned how these practices improve the reliability and maintainability of professional MERN stack applications.`,

  15: `Day 15: Today's session was dedicated to the development, integration, and refinement of the final advanced MERN stack project, ChatID. The project was designed as a real-time private messaging application that enables users to communicate securely through individual accounts and unique ChatID-based identification.

The session began with reviewing the overall project architecture and identifying the responsibilities of the frontend, backend, database, and real-time communication layers. Students examined how React communicates with Express APIs, how MongoDB stores user and message information, and how Socket.IO supports instant communication between connected users.

The implementation focused on integrating authentication, user management, and private conversations. The application included user registration and login, password hashing using bcrypt, JWT-based authentication, and protected API routes. A unique ChatID generation mechanism was also implemented to provide each registered user with an identifiable account ID.

The session further concentrated on integrating messaging functionality, including sending and receiving messages, retrieving previous conversations, displaying latest-message previews, and updating conversation lists dynamically.

Advanced features such as online and last-seen status, typing indicators, message read receipts, unread message counts, message editing, deletion, replies, and reactions were also reviewed and integrated into the application.

The class additionally focused on profile management and media handling using Cloudinary. Students worked on image uploads, profile updates, frontend validation, and maintaining consistency between the database and user interface.

Git and GitHub were used to maintain project source code and track development changes. Students reviewed folder structures, reusable components, backend controllers, socket handlers, and database models to ensure that the application remained organized.

By the end of the day, the major functionalities of ChatID had been integrated into a complete MERN stack application. The session demonstrated how individual advanced concepts learned throughout the training could be combined to develop a practical real-time communication platform.`,

  16: `Day 16: Today's session marked the completion of the advanced MERN stack training program with the testing, optimization, documentation, and final review of the ChatID project. The session focused on evaluating the complete application and ensuring that its frontend, backend, database, and real-time communication features worked together correctly.

The day began with comprehensive application testing. Students verified registration and login functionality, unique ChatID generation, password hashing, JWT authentication, and protected routes. Different test cases were performed to ensure that invalid credentials, incomplete inputs, and unauthorized requests were handled appropriately.

Next, the messaging functionality was tested using multiple user accounts and browser sessions. Students verified private message delivery, message persistence, conversation retrieval, typing indicators, online status, last-seen information, read receipts, and unread message counts. Additional testing was performed for editing and deleting messages, replying to messages, and adding reactions.

The session also involved testing media upload functionality through Cloudinary. Students checked profile image updates, attachment handling, file restrictions, and the display of uploaded media within the application. Database records were inspected to verify that user information, conversation references, and message data were stored correctly.

Another important activity was identifying and resolving integration issues. Students examined frontend API requests, backend responses, socket event handling, and database queries. Improvements were made to error handling, validation, component organization, and application responsiveness.

The deployment process was also discussed, including frontend hosting, backend deployment, production environment variables, database configuration, CORS settings, and the importance of using secure credentials. GitHub was used to maintain the project repository and organize the final source code.

Finally, the completed ChatID application was reviewed and demonstrated. Its major features, technical architecture, database structure, authentication mechanism, and real-time communication workflow were explained. The session concluded with a discussion of future improvements, including message search, group conversations, notifications, and further scalability enhancements.

By the end of Day 16, students had successfully consolidated their knowledge of advanced MERN stack development through the practical implementation of ChatID. The training provided valuable experience in application architecture, backend development, database management, authentication, real-time communication, frontend optimization, debugging, and deployment. This practical experience strengthened their understanding of full-stack development and prepared them to work on more complex software engineering projects in professional environments.`
};

const DAY_COUNT = 16;
const daysContainer = document.getElementById('daysContainer');
const dayTitle = document.getElementById('dayTitle');
const dayReport = document.getElementById('dayReport');
const dayProgress = document.getElementById('dayProgress');
const dayProgressFill = document.getElementById('dayProgressFill');
const dayProgressLabel = document.getElementById('dayProgressLabel');
const themeToggle = document.getElementById('themeToggle');
const certificateDialog = document.getElementById('certificateDialog');
const certificateImage = document.getElementById('certificateImage');
const zoomLevelLabel = document.getElementById('zoomLevel');
const dayButtons = [];

const savedTheme = localStorage.getItem('daily-diary-theme');
if (savedTheme === 'dark') {
  document.body.dataset.theme = 'dark';
}
updateThemeToggle();

themeToggle.addEventListener('click', () => {
  const isDark = document.body.dataset.theme !== 'dark';
  document.body.dataset.theme = isDark ? 'dark' : 'light';
  localStorage.setItem('daily-diary-theme', isDark ? 'dark' : 'light');
  updateThemeToggle();
});

function updateThemeToggle() {
  const isDark = document.body.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  themeToggle.querySelector('.theme-toggle-label').textContent = isDark ? 'Light mode' : 'Dark mode';
}

document.getElementById('certificateTrigger').addEventListener('click', () => {
  certificateDialog.showModal();
  setCertificateZoom(1);
});

document.getElementById('certificateClose').addEventListener('click', () => {
  certificateDialog.close();
});

certificateDialog.addEventListener('click', (event) => {
  if (event.target === certificateDialog) {
    certificateDialog.close();
  }
});

let certificateZoom = 1;
function setCertificateZoom(zoom) {
  certificateZoom = Math.min(2.5, Math.max(1, zoom));
  certificateImage.style.width = `${certificateZoom * 100}%`;
  zoomLevelLabel.textContent = `${Math.round(certificateZoom * 100)}%`;
}

document.getElementById('zoomOut').addEventListener('click', () => {
  setCertificateZoom(certificateZoom - 0.25);
});

document.getElementById('zoomIn').addEventListener('click', () => {
  setCertificateZoom(certificateZoom + 0.25);
});

document.getElementById('zoomReset').addEventListener('click', () => {
  setCertificateZoom(1);
});

const savedDay = Number.parseInt(localStorage.getItem('daily-diary-selected-day') || '', 10);
let selectedDay = Number.isInteger(savedDay) && dayReports[savedDay] ? savedDay : 1;

function selectDay(day) {
  selectedDay = day;
  dayButtons.forEach((button, index) => {
    const isSelected = index + 1 === day;
    button.classList.toggle('active', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;
  });

  dayTitle.textContent = `Day ${day} Report:`;
  dayReport.textContent = dayReports[day] || 'No report available.';
  dayProgress.setAttribute('aria-valuenow', String(day));
  dayProgressFill.style.width = `${(day / DAY_COUNT) * 100}%`;
  dayProgressLabel.textContent = `Viewing day ${day} of ${DAY_COUNT}`;
  localStorage.setItem('daily-diary-selected-day', String(day));
}

for (let day = 1; day <= DAY_COUNT; day++) {
  const button = document.createElement('button');
  const number = document.createElement('span');
  const label = document.createElement('small');

  number.textContent = String(day).padStart(2, '0');
  label.textContent = 'Day';
  button.append(number, label);
  button.classList.add('day-btn');
  button.type = 'button';
  button.setAttribute('aria-label', `View Day ${day} report`);
  button.setAttribute('aria-pressed', 'false');
  button.tabIndex = -1;
  button.addEventListener('click', () => selectDay(day));
  button.addEventListener('keydown', (event) => {
    const currentIndex = day - 1;
    let targetIndex;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      targetIndex = Math.min(DAY_COUNT - 1, currentIndex + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      targetIndex = Math.max(0, currentIndex - 1);
    } else if (event.key === 'Home') {
      targetIndex = 0;
    } else if (event.key === 'End') {
      targetIndex = DAY_COUNT - 1;
    } else {
      return;
    }

    event.preventDefault();
    dayButtons[targetIndex].focus();
    dayButtons[targetIndex].click();
  });

  dayButtons.push(button);
  daysContainer.appendChild(button);
}

selectDay(selectedDay);

async function downloadPDF() {
  const element = document.getElementById('reportCard');
  const now = new Date();
  const date = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
  ].join('-');
  const daySuffix = selectedDay ? `_Day-${String(selectedDay).padStart(2, '0')}` : '';
  const options = {
    margin: [10, 10, 10, 10],
    filename: `Hartej_Singh_Daily_Report${daySuffix}_${date}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, scrollY: 0, backgroundColor: '#ffffff' },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['css', 'legacy'], avoid: ['.report-toolbar', '.info'] }
  };

  try {
    if (typeof html2pdf !== 'function') {
      throw new Error('The PDF export library did not load.');
    }

    element.classList.add('pdf-export');
    await html2pdf().set(options).from(element).save();
  } catch (error) {
    console.error('Unable to generate the training report PDF.', error);
    window.alert('Could not generate the PDF. Please try again.');
  } finally {
    element.classList.remove('pdf-export');
  }
}

document.getElementById('downloadBtn').addEventListener('click', downloadPDF);
