// Expanded Database of 50 Quiz Questions across 5 distinct categories.
// Declared globally for compatibility and simplicity.

const QUIZ_QUESTIONS = [
  // ==========================================
  // CATEGORY 1: Web Development
  // ==========================================
  {
    id: 1,
    category: "Web Development",
    difficulty: "easy",
    question: "Which HTML5 element is used to display self-contained content, like illustrations, diagrams, or code listings?",
    options: [
      "<aside>",
      "<section>",
      "<figure>",
      "<details>"
    ],
    answer: 2,
    explanation: "The <figure> element represents self-contained content, optionally with a caption (<figcaption>), and is typically referenced as a single unit from the main flow of the document."
  },
  {
    id: 2,
    category: "Web Development",
    difficulty: "medium",
    question: "What is the primary difference between 'setAttribute()' and direct property assignment (e.g., element.id = 'new') in JavaScript?",
    options: [
      "setAttribute() only works for custom data attributes.",
      "setAttribute() modifies the HTML attribute in the DOM, whereas property assignment modifies the live DOM object property.",
      "Property assignment is deprecated in HTML5.",
      "setAttribute() triggers a full page reflow, while property assignment does not."
    ],
    answer: 1,
    explanation: "Attributes are defined in the HTML source code, while properties are elements of the DOM tree. setAttribute() updates the written HTML representation, while direct property assignment changes the memory representation of that DOM node directly."
  },
  {
    id: 3,
    category: "Web Development",
    difficulty: "hard",
    question: "In CSS, what is the exact effect of the 'contain: paint;' property directive?",
    options: [
      "It restricts the color palette of the element to its parent's color theme.",
      "It prevents the element's children from being painted outside the borders of the element, behaving like overflow: hidden but optimized at the GPU level.",
      "It tells the browser that children of the element will not be drawn outside its bounds, allowing the browser to skip painting it if it is offscreen.",
      "It forces the browser to render the element using a canvas context instead of standard layout blocks."
    ],
    answer: 2,
    explanation: "The 'contain: paint' CSS property value ensures that descendants of the element don't display outside its bounds. If an element is offscreen, the browser can completely skip painting its descendants, greatly improving rendering performance."
  },
  {
    id: 4,
    category: "Web Development",
    difficulty: "easy",
    question: "Which CSS layout mode is specifically designed for one-dimensional layouts, aligning items in either a row or column?",
    options: [
      "CSS Grid Layout",
      "CSS Table Layout",
      "CSS Flexbox Layout",
      "CSS Float Layout"
    ],
    answer: 2,
    explanation: "CSS Flexbox Layout is a one-dimensional layout model designed to distribute space along a single axis (either horizontal row or vertical column) and handle sizing of items dynamically."
  },
  {
    id: 5,
    category: "Web Development",
    difficulty: "medium",
    question: "What is the main purpose of the 'requestAnimationFrame' API in JavaScript?",
    options: [
      "To run a high-priority background worker process.",
      "To execute animation callbacks just before the next browser repaint, syncing with the screen's refresh rate.",
      "To preload external image files asynchronously.",
      "To delay code execution for a specific duration of milliseconds."
    ],
    answer: 1,
    explanation: "requestAnimationFrame tells the browser that you wish to perform an animation and requests that the browser call a specified function to update an animation before the next repaint. This makes animations smoother and saves CPU/battery compared to setTimeout."
  },
  {
    id: 6,
    category: "Web Development",
    difficulty: "medium",
    question: "What is the behavior of a JavaScript Promise.all() call if one of the input promises rejects?",
    options: [
      "It waits for all other promises to resolve and ignores the rejected one.",
      "It returns a list of results, with the rejected promise represented as undefined.",
      "It immediately rejects with the error of the first promise that rejected, ignoring any other pending promises.",
      "It retries the rejected promise up to three times before throwing an error."
    ],
    answer: 2,
    explanation: "Promise.all() is fail-fast: if any of the passed-in promises rejects, the Promise.all() promise immediately rejects with that rejection reason, regardless of whether other promises have resolved or are still pending."
  },
  {
    id: 7,
    category: "Web Development",
    difficulty: "easy",
    question: "In CSS Grid, what does the 'fr' unit represent?",
    options: [
      "A fixed reference unit matching the viewport height.",
      "A fraction of the free space available in the grid container.",
      "The width of a single character 'f' in the default font size.",
      "A frame-rate relative layout multiplier."
    ],
    answer: 1,
    explanation: "The 'fr' unit represents a fraction of the remaining free space in the grid container. If columns are set to '1fr 2fr', the second column will receive twice as much of the leftover space as the first."
  },
  {
    id: 8,
    category: "Web Development",
    difficulty: "medium",
    question: "What is the purpose of the 'defer' attribute in an HTML <script> tag?",
    options: [
      "It downloads the script in parallel and executes it after the HTML document is fully parsed.",
      "It delays downloading the script until the user triggers an scroll event.",
      "It executes the script synchronously, blocking HTML parsing until it is fully loaded.",
      "It forces the script to run in a separate sandboxed iframe."
    ],
    answer: 0,
    explanation: "The 'defer' attribute indicates to the browser that the script is to be executed after the document has been parsed, but before firing DOMContentLoaded. The script download happens in parallel without blocking parsing."
  },
  {
    id: 9,
    category: "Web Development",
    difficulty: "hard",
    question: "Which HTTP header is used to prevent Clickjacking attacks by indicating whether a browser should allow a page to render inside an iframe?",
    options: [
      "Access-Control-Allow-Origin",
      "X-Frame-Options",
      "Content-Security-Policy-Report-Only",
      "X-XSS-Protection"
    ],
    answer: 1,
    explanation: "X-Frame-Options can be set to DENY or SAMEORIGIN to prevent the page from being rendered inside an iframe on other sites, protecting the application against clickjacking attacks."
  },
  {
    id: 10,
    category: "Web Development",
    difficulty: "hard",
    question: "In JavaScript, what is the primary benefit of using a 'WeakMap' over a standard 'Map'?",
    options: [
      "WeakMap keys are ordered chronologically and can be accessed faster.",
      "WeakMap keys (which must be objects) do not prevent garbage collection if there are no other references to them.",
      "WeakMap supports primitive keys like strings and symbols, whereas standard Map does not.",
      "WeakMap automatically serializes its data to localStorage."
    ],
    answer: 1,
    explanation: "In a WeakMap, the keys must be objects, and they are held weakly. If there are no other references to the key object, it can be garbage collected, preventing memory leaks."
  },

  // ==========================================
  // CATEGORY 2: Java
  // ==========================================
  {
    id: 11,
    category: "Java",
    difficulty: "easy",
    question: "Which keyword in Java is used to inherit a class?",
    options: [
      "implements",
      "extends",
      "inherits",
      "imports"
    ],
    answer: 1,
    explanation: "In Java, the 'extends' keyword is used to establish inheritance between classes, allowing a subclass to inherit fields and methods from a superclass."
  },
  {
    id: 12,
    category: "Java",
    difficulty: "medium",
    question: "What is the primary function of the 'volatile' keyword when applied to a variable in Java?",
    options: [
      "It prevents the variable from being modified after initialization.",
      "It guarantees that reads and writes to the variable are directly synchronized with main memory, ensuring visibility across threads.",
      "It forces the variable to be garbage collected immediately after use.",
      "It allows the variable to be accessed only inside the package."
    ],
    answer: 1,
    explanation: "The 'volatile' keyword guarantees thread-safety for reads and writes of a variable by ensuring that all threads see the most up-to-date value. It prevents the JVM from caching the variable in local thread CPU caches."
  },
  {
    id: 13,
    category: "Java",
    difficulty: "medium",
    question: "How does the StringPool in Java optimize memory usage?",
    options: [
      "It automatically compresses string characters using gzip compression.",
      "It allocates strings inside stack memory instead of heap memory.",
      "It stores only one copy of each unique string literal, sharing references to optimize heap usage.",
      "It limits string sizes to 256 characters maximum."
    ],
    answer: 2,
    explanation: "The StringPool is a special storage area in the Java Heap. When a string literal is created, the JVM checks the pool first. If the string already exists, it returns a reference to the existing string, preventing duplicate allocations."
  },
  {
    id: 14,
    category: "Java",
    difficulty: "hard",
    question: "What does the JVM do during the 'Mark and Sweep' garbage collection phase?",
    options: [
      "It marks the boundaries of arrays and sweeps them to ensure index boundaries.",
      "It identifies all reachable objects starting from root references (marking) and reclaims memory occupied by unreachable ones (sweeping).",
      "It marks corrupted class files and sweeps them from the classpath.",
      "It copies all stack values into static fields to prevent memory fragmentation."
    ],
    answer: 1,
    explanation: "Mark and Sweep is a fundamental garbage collection algorithm. The garbage collector traverses the object graph starting from GC Roots, 'marks' all referenced objects as alive, and then 'sweeps' the heap to free memory occupied by unmarked objects."
  },
  {
    id: 15,
    category: "Java",
    difficulty: "easy",
    question: "Which class should you use in Java to perform high-precision decimal calculations without rounding errors?",
    options: [
      "Double",
      "Float",
      "BigDecimal",
      "LongDecimal"
    ],
    answer: 2,
    explanation: "Double and Float use binary floating-point representation (IEEE 754), which causes precision errors for fractional decimals. BigDecimal provides arbitrary-precision signed decimals, perfect for financial calculations."
  },
  {
    id: 16,
    category: "Java",
    difficulty: "medium",
    question: "What is the difference between a Checked Exception and an Unchecked Exception in Java?",
    options: [
      "Checked exceptions are handled automatically by the JVM; unchecked exceptions must be caught manually.",
      "Checked exceptions are verified at compile-time and must be caught or declared; unchecked exceptions inherit from RuntimeException and occur at runtime.",
      "Unchecked exceptions are verified at compile-time; checked exceptions are checked at runtime.",
      "Checked exceptions can only be thrown by static methods."
    ],
    answer: 1,
    explanation: "Checked Exceptions (subclasses of Exception but not RuntimeException) must be handled using try-catch blocks or declared in the method's 'throws' clause, enforced by the compiler. Unchecked Exceptions (subclasses of RuntimeException) do not require explicit compiler handling."
  },
  {
    id: 17,
    category: "Java",
    difficulty: "easy",
    question: "What is the defining characteristic of a 'Functional Interface' in Java?",
    options: [
      "It contains only static and default methods.",
      "It must be annotated with @Functional.",
      "It has exactly one abstract method, making it eligible for lambda expressions.",
      "It does not allow any parameters in its methods."
    ],
    answer: 2,
    explanation: "A functional interface in Java is an interface that contains exactly one abstract method. It can have any number of default or static methods. It provides target types for lambda expressions and method references."
  },
  {
    id: 18,
    category: "Java",
    difficulty: "medium",
    question: "In Java's concurrency framework, what is the purpose of a 'CountDownLatch'?",
    options: [
      "To count the number of objects currently residing in stack memory.",
      "To allow one or more threads to block/wait until a set of operations being executed in other threads completes.",
      "To automatically release lock resources when a deadlock is detected.",
      "To synchronize access to a volatile double variable."
    ],
    answer: 1,
    explanation: "CountDownLatch is initialized with a count. The await() methods block until the current count reaches zero due to calls to countDown(), allowing threads to wait for other asynchronous tasks to complete."
  },
  {
    id: 19,
    category: "Java",
    difficulty: "hard",
    question: "Which classloader in Java is responsible for loading core Java runtime classes (like java.lang.String) from the bootstrap path?",
    options: [
      "Application ClassLoader",
      "Extension ClassLoader",
      "Bootstrap ClassLoader",
      "System ClassLoader"
    ],
    answer: 2,
    explanation: "The Bootstrap ClassLoader is the parent of all classloaders. It is written in native code and loads core Java APIs from rt.jar and other runtime classes, bypasses the standard delegation hierarchy."
  },
  {
    id: 20,
    category: "Java",
    difficulty: "hard",
    question: "What problem does the 'Optional' class in Java 8 attempt to solve at a design level?",
    options: [
      "To allow methods to return multiple values.",
      "To provide a type-level representation of a value that may or may not be present, reducing the risk of NullPointerExceptions.",
      "To speed up database connections through query caching.",
      "To automatically execute code asynchronously inside the ForkJoinPool."
    ],
    answer: 1,
    explanation: "Optional is a container object which may or may not contain a non-null value. It encourages developers to explicitly check for presence and handles default values gracefully, avoiding defensive null checks and NullPointerExceptions."
  },

  // ==========================================
  // CATEGORY 3: DBMS
  // ==========================================
  {
    id: 21,
    category: "DBMS",
    difficulty: "easy",
    question: "What is the primary purpose of database normalization?",
    options: [
      "To compress data tables so they occupy less disk space.",
      "To minimize data redundancy and prevent data anomalies during insertion, update, and deletion.",
      "To speed up SELECT queries by joining all possible tables in advance.",
      "To encrypt table columns for security."
    ],
    answer: 1,
    explanation: "Normalization is the process of organizing data in a database to avoid redundancy (duplication) and ensure dependency logic, which protects the database from update, insertion, and deletion anomalies."
  },
  {
    id: 22,
    category: "DBMS",
    difficulty: "medium",
    question: "In a database transaction, what does the 'Durability' property of ACID guarantees?",
    options: [
      "The transaction will either succeed completely or roll back entirely.",
      "Concurrent transactions will not interfere with each other's execution.",
      "Once a transaction is committed, its changes are permanently recorded in the database and will survive system failures.",
      "The database always transitions from one valid state to another."
    ],
    answer: 2,
    explanation: "Durability guarantees that once a transaction has been committed, it will remain committed even in the event of a crash or power loss, usually accomplished by writing transaction logs to non-volatile storage (disk)."
  },
  {
    id: 23,
    category: "DBMS",
    difficulty: "medium",
    question: "What is the primary difference between a clustered index and a non-clustered index?",
    options: [
      "A clustered index is stored in memory, while a non-clustered index is stored on disk.",
      "A clustered index determines the physical order of data rows in the table; a non-clustered index is stored separately and contains references.",
      "Clustered indexes can only be applied to string columns.",
      "Non-clustered indexes do not support search operations."
    ],
    answer: 1,
    explanation: "A table can only have one clustered index because the data rows themselves can only be sorted in one order. Non-clustered indexes have a structure separate from data rows, holding pointers back to the original rows."
  },
  {
    id: 24,
    category: "DBMS",
    difficulty: "hard",
    question: "Which database transaction isolation level prevents dirty reads and non-repeatable reads, but still allows phantom reads?",
    options: [
      "Read Uncommitted",
      "Read Committed",
      "Repeatable Read",
      "Serializable"
    ],
    answer: 2,
    explanation: "Repeatable Read locks rows that are read, preventing dirty reads (reading uncommitted data) and non-repeatable reads (values changing during a transaction). However, it does not lock the table against insertions, allowing new matching rows ('phantoms') to appear."
  },
  {
    id: 25,
    category: "DBMS",
    difficulty: "hard",
    question: "In relational database design, what does Third Normal Form (3NF) specifically require?",
    options: [
      "The table must not contain any composite primary keys.",
      "All columns must contain atomic values and be free of repeating groups.",
      "The table must be in 2NF, and all non-key columns must depend solely on the primary key, removing transitive dependencies.",
      "The database must contain fewer than 100 tables total."
    ],
    answer: 2,
    explanation: "For a table to be in 3NF, it must first be in 2NF (no partial key dependencies). Additionally, it must have no transitive dependencies, meaning every non-prime attribute must depend only on the primary key, not on another non-prime attribute."
  },
  {
    id: 26,
    category: "DBMS",
    difficulty: "easy",
    question: "What is a 'foreign key' constraint in a database table?",
    options: [
      "A key that allows connection to foreign databases over a network.",
      "A constraint that establishes a relationship between a column in one table and the primary key of another table, ensuring referential integrity.",
      "An index that automatically translates text characters into ASCII bytes.",
      "A column used to hold external web URLs."
    ],
    answer: 1,
    explanation: "A foreign key is a column or group of columns in a relational database table that provides a link between data in two tables. It ensures referential integrity by validating that the value in the child table exists in the parent table."
  },
  {
    id: 27,
    category: "DBMS",
    difficulty: "easy",
    question: "In SQL, what is the key difference between the WHERE clause and the HAVING clause?",
    options: [
      "WHERE can only be used with SELECT queries, while HAVING is used with UPDATE.",
      "WHERE filters individual rows before any grouping is performed; HAVING filters aggregated groups created by a GROUP BY clause.",
      "HAVING can only contain string searches, while WHERE contains numeric comparisons.",
      "There is no difference; they are aliases of each other."
    ],
    answer: 1,
    explanation: "The WHERE clause is applied to filter rows before aggregation. The HAVING clause is applied to filter grouped rows after the GROUP BY clause and aggregate functions (like SUM, COUNT, AVG) have been evaluated."
  },
  {
    id: 28,
    category: "DBMS",
    difficulty: "medium",
    question: "What does a database 'Write-Ahead Log' (WAL) ensure?",
    options: [
      "It speeds up queries by storing historical SELECT results in cache memory.",
      "It ensures transaction durability and atomicity by recording changes in a log file on disk before they are applied to actual database pages.",
      "It validates that foreign key references are not broken in code.",
      "It prevents users from deleting tables without administrator permissions."
    ],
    answer: 1,
    explanation: "The write-ahead logging (WAL) protocol dictates that no data changes can be written to database pages on disk until the transaction log describing the change has been written and flushed to disk, ensuring recovery in case of system failures."
  },
  {
    id: 29,
    category: "DBMS",
    difficulty: "medium",
    question: "In a database management system, what is a 'deadlock'?",
    options: [
      "A state where the server runs out of disk storage space during a transaction.",
      "A situation where two or more transactions are permanently blocked because each holds a lock that the other transaction needs to proceed.",
      "A hardware failure where the hard drive disk stops spinning.",
      "A security breach where database files are encrypted by ransomware."
    ],
    answer: 1,
    explanation: "A deadlock occurs when Transaction A holds a lock on Row 1 and wants to lock Row 2, while Transaction B holds a lock on Row 2 and wants to lock Row 1. Neither can progress, and the DBMS must intervene (usually by aborting one transaction)."
  },
  {
    id: 30,
    category: "DBMS",
    difficulty: "hard",
    question: "What is the primary advantage of a B-Tree index structure over a standard binary search tree index in databases?",
    options: [
      "B-Trees require no storage overhead.",
      "B-Trees are self-balancing and have a very high branching factor, which keeps depth low and minimizes disk I/O operations.",
      "B-Trees do not support duplicates, ensuring columns are always unique.",
      "B-Trees execute operations in O(1) time complexity."
    ],
    answer: 1,
    explanation: "B-Trees are optimized for systems that read and write large blocks of data. Since database pages reside on disk, minimizing disk reads is critical. B-Trees have a high branching factor (a node can have hundreds of children), leading to shallow trees and fewer disk seeks."
  },

  // ==========================================
  // CATEGORY 4: Data Science
  // ==========================================
  {
    id: 31,
    category: "Data Science",
    difficulty: "easy",
    question: "What is the primary objective of Supervised Learning in machine learning?",
    options: [
      "To group unlabeled data points into similar clusters.",
      "To train a model on labeled input-output pairs to learn a mapping function and predict outputs for unseen data.",
      "To let an agent learn optimal actions through trial-and-error rewards.",
      "To clean missing values from a tabular dataset automatically."
    ],
    answer: 1,
    explanation: "Supervised Learning involves training a model on a labeled dataset (which includes both input features and the correct output labels) so it can generalize and make predictions on new, unlabeled data."
  },
  {
    id: 32,
    category: "Data Science",
    difficulty: "easy",
    question: "What does 'Overfitting' mean in the context of machine learning model training?",
    options: [
      "The model performs poorly on both training data and testing data.",
      "The model runs too slowly because the dataset has too many rows.",
      "The model memorizes the training data, performing exceptionally well on it but failing to generalize to new, unseen testing data.",
      "The model's weights have exploded to infinity."
    ],
    answer: 2,
    explanation: "Overfitting occurs when a model learns the detail and noise in the training data to the extent that it negatively impacts the performance of the model on new data. It has high variance and low bias."
  },
  {
    id: 33,
    category: "Data Science",
    difficulty: "medium",
    question: "Which technique is used to reduce the dimensionality of large datasets while preserving as much variance as possible?",
    options: [
      "Linear Regression",
      "K-Means Clustering",
      "Principal Component Analysis (PCA)",
      "Standard Scaling"
    ],
    answer: 2,
    explanation: "Principal Component Analysis (PCA) is an unsupervised dimensionality reduction method that projects high-dimensional data onto a lower-dimensional subspace of orthogonal components, maximizing variance along the new axes."
  },
  {
    id: 34,
    category: "Data Science",
    difficulty: "medium",
    question: "In evaluating classification models, what does the metric 'Precision' measure?",
    options: [
      "The proportion of actual positive observations that were correctly identified.",
      "The proportion of correct predictions among all predictions made.",
      "The proportion of true positive predictions among all positive predictions made by the model.",
      "The speed at which the model makes predictions in milliseconds."
    ],
    answer: 2,
    explanation: "Precision is calculated as True Positives divided by (True Positives + False Positives). It answers: 'Out of all items the model flagged as positive, how many were actually positive?'"
  },
  {
    id: 35,
    category: "Data Science",
    difficulty: "easy",
    question: "What is the purpose of 'Cross-Validation' in machine learning?",
    options: [
      "To compare predictions across different programming languages.",
      "To evaluate model generalization performance by partitioning the dataset into multiple training and testing folds.",
      "To automatically fix corrupted data entries.",
      "To increase the speed of model training by running it on multiple GPUs."
    ],
    answer: 1,
    explanation: "Cross-validation (like K-Fold) partitions data into subsets, training on some and testing on others recursively. This provides a more robust estimate of model generalization performance on unseen data and helps detect overfitting."
  },
  {
    id: 36,
    category: "Data Science",
    difficulty: "medium",
    question: "What is the key difference between L1 (Lasso) and L2 (Ridge) regularization?",
    options: [
      "L1 increases training speed, while L2 increases prediction accuracy.",
      "L1 can shrink feature coefficients to exactly zero, performing feature selection; L2 shrinks coefficients close to zero but not exactly zero.",
      "L2 regularization can only be used on classification models.",
      "L1 regularization requires deep neural networks."
    ],
    answer: 1,
    explanation: "L1 regularization adds the absolute values of coefficients to the loss function (L1 norm), which can drive coefficients to exactly zero, eliminating features. L2 regularization adds the squared values of coefficients (L2 norm), which shrinks weights but keeps them non-zero."
  },
  {
    id: 37,
    category: "Data Science",
    difficulty: "hard",
    question: "In statistics, what does the 'p-value' indicate in hypothesis testing?",
    options: [
      "The exact probability that the alternative hypothesis is true.",
      "The probability of obtaining test results at least as extreme as the observed results, assuming the null hypothesis is true.",
      "The percentage of data points that are outliers.",
      "The statistical power of the test sample size."
    ],
    answer: 1,
    explanation: "A p-value measures the strength of evidence against the null hypothesis. A small p-value (typically <= 0.05) indicates that the observed data is highly unlikely under the null hypothesis, leading to its rejection."
  },
  {
    id: 38,
    category: "Data Science",
    difficulty: "medium",
    question: "Which machine learning algorithm is an unsupervised method used to partition a dataset into K distinct clusters?",
    options: [
      "K-Nearest Neighbors (KNN)",
      "Logistic Regression",
      "K-Means Clustering",
      "Support Vector Machine (SVM)"
    ],
    answer: 2,
    explanation: "K-Means is an unsupervised clustering algorithm that groups unlabeled data into K clusters. It iteratively assigns data points to the nearest cluster centroid and updates the centroids to minimize variance within clusters."
  },
  {
    id: 39,
    category: "Data Science",
    difficulty: "medium",
    question: "Why is 'Feature Scaling' (such as standardization) important before training distance-based algorithms like KNN or SVM?",
    options: [
      "It converts categorical text columns into numeric matrices.",
      "It ensures that features with larger numeric scales do not dominate the distance calculations and skew the model's weights.",
      "It reduces the physical file size of the dataset.",
      "It removes duplicate rows from the dataset."
    ],
    answer: 1,
    explanation: "Distance-based algorithms calculate Euclidean or Manhattan distances between points. If one feature ranges from 0 to 1,000,000 and another ranges from 0 to 1, the larger scale feature will dominate the distance calculations unless scaled."
  },
  {
    id: 40,
    category: "Data Science",
    difficulty: "hard",
    question: "What is the primary purpose of an 'Activation Function' (e.g. ReLU, Sigmoid) in a deep neural network?",
    options: [
      "To normalize input values at the input layer.",
      "To introduce non-linearity, allowing the network to learn complex, non-linear patterns in the data.",
      "To calculate the final loss error of the network.",
      "To speed up weight updates during backpropagation."
    ],
    answer: 1,
    explanation: "Without activation functions, a neural network is just a stack of linear transformations, which simplifies to a single linear model. Non-linear activation functions allow neural networks to act as universal function approximators and learn complex decision boundaries."
  },

  // ==========================================
  // CATEGORY 5: DSA
  // ==========================================
  {
    id: 41,
    category: "DSA",
    difficulty: "easy",
    question: "What is the worst-case time complexity of searching for an element in a balanced Binary Search Tree (BST)?",
    options: [
      "O(1)",
      "O(n)",
      "O(log n)",
      "O(n log n)"
    ],
    answer: 2,
    explanation: "In a balanced BST (like an AVL or Red-Black Tree), search operations discard half the remaining tree at each step. This leads to a guaranteed worst-case search time complexity of O(log n), where n is the number of nodes."
  },
  {
    id: 42,
    category: "DSA",
    difficulty: "easy",
    question: "Which data structure operates on a First-In, First-Out (FIFO) basis?",
    options: [
      "Stack",
      "Queue",
      "Binary Tree",
      "Min-Heap"
    ],
    answer: 1,
    explanation: "A Queue operates on FIFO: the first element inserted is the first element to be removed (enqueue at rear, dequeue from front), analogous to a line of people waiting."
  },
  {
    id: 43,
    category: "DSA",
    difficulty: "medium",
    question: "What is the auxiliary space complexity of an in-place QuickSort algorithm in the best case?",
    options: [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    answer: 1,
    explanation: "While QuickSort sorts 'in-place' (without creating duplicate lists), the best-case auxiliary space complexity is O(log n) to store the activation frames of recursive calls on the execution stack."
  },
  {
    id: 44,
    category: "DSA",
    difficulty: "medium",
    question: "Which graph traversal algorithm uses a Queue data structure to explore adjacent vertices level-by-level?",
    options: [
      "Depth-First Search (DFS)",
      "Kruskal's Algorithm",
      "Dijkstra's Algorithm",
      "Breadth-First Search (BFS)"
    ],
    answer: 3,
    explanation: "Breadth-First Search (BFS) starts at a root node and explores all neighboring nodes at the current depth before moving to nodes at the next depth level, using a Queue to track nodes to be visited."
  },
  {
    id: 45,
    category: "DSA",
    difficulty: "easy",
    question: "What occurs when two distinct keys generate the exact same index hash value in a hash table?",
    options: [
      "Hash overflow",
      "Collision",
      "Memory leak",
      "Index corruption"
    ],
    answer: 1,
    explanation: "A collision occurs when two different input keys produce the same hash index. Collisions are resolved using techniques like chaining (linked lists at that index) or open addressing (linear/quadratic probing)."
  },
  {
    id: 46,
    category: "DSA",
    difficulty: "easy",
    question: "What is the primary structural advantage of a doubly linked list over a singly linked list?",
    options: [
      "It requires half as much memory storage.",
      "It supports bidirectional traversal, allowing nodes to be traversed both forward and backward.",
      "It automatically sorts its nodes upon insertion.",
      "It executes searches in O(1) time complexity."
    ],
    answer: 1,
    explanation: "Each node in a doubly linked list has pointers to both the next node and the previous node, supporting bidirectional traversal and easier node deletion, though at the expense of extra memory pointer overhead."
  },
  {
    id: 47,
    category: "DSA",
    difficulty: "medium",
    question: "Which sorting algorithm guarantees a worst-case time complexity of O(n log n) and maintains the relative order of equal items (is stable)?",
    options: [
      "Quick Sort",
      "Heap Sort",
      "Merge Sort",
      "Selection Sort"
    ],
    answer: 2,
    explanation: "Merge Sort is a divide-and-conquer algorithm with a guaranteed O(n log n) time complexity. Because it does not swap equal elements out of order during merges, it is stable, unlike Quick Sort or Heap Sort."
  },
  {
    id: 48,
    category: "DSA",
    difficulty: "medium",
    question: "In data structures, what is the key characteristic of a 'Min-Heap'?",
    options: [
      "It is a sorted array containing only negative numbers.",
      "It is a complete binary tree where the value of each node is greater than or equal to the value of its parent, keeping the minimum value at the root.",
      "It is a binary search tree where left child nodes are always larger than right child nodes.",
      "It is a stack that automatically discards its largest entries."
    ],
    answer: 1,
    explanation: "A Min-Heap is a complete binary tree where the key at the root is the minimum among all keys in the heap. This property is recursively true for all subtrees, allowing the minimum element to be extracted in O(log n) time."
  },
  {
    id: 49,
    category: "DSA",
    difficulty: "medium",
    question: "What is the fundamental difference between a Tree and a Graph data structure?",
    options: [
      "Trees can only be stored in sequential memory array structures.",
      "A Tree is a connected, acyclic graph with no self-loops; a Graph can be cyclic, disconnected, and have arbitrary connections.",
      "Graphs only support integer values, whereas trees support any data types.",
      "Trees do not support searches, only traversals."
    ],
    answer: 1,
    explanation: "A tree is a specialized type of graph. A graph G = (V, E) is a tree if it is connected and has no cycles. In a tree with N nodes, there is exactly one path between any two nodes, and there are exactly N-1 edges."
  },
  {
    id: 50,
    category: "DSA",
    difficulty: "hard",
    question: "What is the primary advantage of Dynamic Programming (DP) over standard recursion for solving complex mathematical problems?",
    options: [
      "DP avoids recursive call overhead by executing code on a separate thread.",
      "DP avoids redundant recalculations of overlapping subproblems by storing intermediate results in a lookup table (memoization or tabulation).",
      "DP translates equations into assembly code directly.",
      "DP requires O(1) space complexity in all scenarios."
    ],
    answer: 1,
    explanation: "Dynamic programming optimizes recursive algorithms that contain overlapping subproblems. By storing calculated solutions (memoization in top-down, tabulation in bottom-up), DP reduces exponential O(2^n) time complexities to polynomial O(n) complexities."
  }
];
