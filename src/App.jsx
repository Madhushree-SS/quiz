import React, { useState, useEffect } from "react";
import "./App.css";

// Full question pool: 25 questions per category
const sampleQuestions = [
  // ---------------- DSA ----------------
  { question: "Time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"], answer: "O(log n)", category: "DSA", difficulty: "Easy" },
  { question: "Which data structure uses FIFO order?", options: ["Stack", "Queue", "Linked List", "Heap"], answer: "Queue", category: "DSA", difficulty: "Easy" },
  { question: "Which data structure is used in recursion?", options: ["Queue", "Stack", "Heap", "Graph"], answer: "Stack", category: "DSA", difficulty: "Easy" },
  { question: "Which sorting algorithm is stable?", options: ["QuickSort", "HeapSort", "MergeSort", "SelectionSort"], answer: "MergeSort", category: "DSA", difficulty: "Medium" },
  { question: "Worst-case time complexity of QuickSort?", options: ["O(n log n)", "O(n^2)", "O(n)", "O(log n)"], answer: "O(n^2)", category: "DSA", difficulty: "Medium" },
  { question: "Space complexity of merge sort?", options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], answer: "O(n)", category: "DSA", difficulty: "Medium" },
  { question: "Which traversal of a binary tree uses a queue?", options: ["Inorder", "Preorder", "Postorder", "Level Order"], answer: "Level Order", category: "DSA", difficulty: "Medium" },
  { question: "Which is not a linear data structure?", options: ["Array", "Stack", "Queue", "Tree"], answer: "Tree", category: "DSA", difficulty: "Easy" },
  { question: "What is the height of a balanced binary tree with 15 nodes?", options: ["3", "4", "5", "6"], answer: "4", category: "DSA", difficulty: "Medium" },
  { question: "Which operation is costly in linked list?", options: ["Insertion at head", "Insertion at tail", "Search", "Deletion at head"], answer: "Search", category: "DSA", difficulty: "Medium" },
  { question: "Queue implemented using stacks is?", options: ["FIFO", "LIFO", "Priority", "Circular"], answer: "FIFO", category: "DSA", difficulty: "Medium" },
  { question: "DFS uses which data structure?", options: ["Stack", "Queue", "Heap", "Graph"], answer: "Stack", category: "DSA", difficulty: "Medium" },
  { question: "Which algorithm is greedy?", options: ["Dijkstra", "MergeSort", "DFS", "Binary Search"], answer: "Dijkstra", category: "DSA", difficulty: "Medium" },
  { question: "Binary search can be applied on?", options: ["Sorted array", "Linked list", "Stack", "Queue"], answer: "Sorted array", category: "DSA", difficulty: "Easy" },
  { question: "Time complexity of accessing an array element?", options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"], answer: "O(1)", category: "DSA", difficulty: "Easy" },
  { question: "Which is a divide and conquer algorithm?", options: ["QuickSort", "InsertionSort", "Linear Search", "DFS"], answer: "QuickSort", category: "DSA", difficulty: "Medium" },
  { question: "Which of these is not a tree traversal?", options: ["Inorder", "Postorder", "Preorder", "Looporder"], answer: "Looporder", category: "DSA", difficulty: "Easy" },
  { question: "Max heap satisfies?", options: ["Parent >= Children", "Parent <= Children", "Parent = Children", "None"], answer: "Parent >= Children", category: "DSA", difficulty: "Medium" },
  { question: "Stack follows which principle?", options: ["FIFO", "LIFO", "Priority", "Random"], answer: "LIFO", category: "DSA", difficulty: "Easy" },
  { question: "Which data structure is used in BFS?", options: ["Queue", "Stack", "Heap", "Graph"], answer: "Queue", category: "DSA", difficulty: "Medium" },
  { question: "Best case complexity of bubble sort?", options: ["O(n)", "O(n^2)", "O(log n)", "O(1)"], answer: "O(n)", category: "DSA", difficulty: "Medium" },
  { question: "Which algorithm finds shortest path?", options: ["Dijkstra", "DFS", "BFS", "KMP"], answer: "Dijkstra", category: "DSA", difficulty: "Medium" },
  { question: "Which is not a searching algorithm?", options: ["DFS", "Binary Search", "Linear Search", "Jump Search"], answer: "DFS", category: "DSA", difficulty: "Easy" },
  { question: "Time complexity of inserting at head of linked list?", options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], answer: "O(1)", category: "DSA", difficulty: "Easy" },
  { question: "Circular queue solves?", options: ["Overflow", "Underflow", "Deadlock", "Memory wastage"], answer: "Memory wastage", category: "DSA", difficulty: "Medium" },

  // ---------------- DBMS ----------------
  { question: "Which of the following is a NoSQL database?", options: ["MySQL", "MongoDB", "Oracle", "PostgreSQL"], answer: "MongoDB", category: "DBMS", difficulty: "Easy" },
  { question: "What is the primary key in a table?", options: ["A column that uniquely identifies each row", "A foreign key", "A duplicate column", "A value in a column"], answer: "A column that uniquely identifies each row", category: "DBMS", difficulty: "Easy" },
  { question: "Which SQL command is used to remove a table?", options: ["DELETE", "DROP", "REMOVE", "TRUNCATE"], answer: "DROP", category: "DBMS", difficulty: "Medium" },
  { question: "Normalization helps to remove ...", options: ["Data redundancy", "Data integrity", "Data type errors", "Foreign keys"], answer: "Data redundancy", category: "DBMS", difficulty: "Medium" },
  { question: "Which of the following is a transaction property in DBMS?", options: ["ACID", "CRUD", "REST", "ORM"], answer: "ACID", category: "DBMS", difficulty: "Easy" },
  { question: "Which command adds a new record?", options: ["INSERT", "UPDATE", "DELETE", "SELECT"], answer: "INSERT", category: "DBMS", difficulty: "Easy" },
  { question: "Foreign key enforces?", options: ["Uniqueness", "Referential integrity", "Redundancy", "Null"], answer: "Referential integrity", category: "DBMS", difficulty: "Medium" },
  { question: "Which SQL command retrieves data?", options: ["SELECT", "INSERT", "UPDATE", "DELETE"], answer: "SELECT", category: "DBMS", difficulty: "Easy" },
  { question: "Which normal form removes transitive dependency?", options: ["1NF", "2NF", "3NF", "BCNF"], answer: "3NF", category: "DBMS", difficulty: "Medium" },
  { question: "Which is a DBMS type?", options: ["Hierarchical", "Network", "Relational", "All"], answer: "All", category: "DBMS", difficulty: "Easy" },
  { question: "What is denormalization?", options: ["Adding redundancy", "Removing redundancy", "Adding keys", "Removing keys"], answer: "Adding redundancy", category: "DBMS", difficulty: "Medium" },
  { question: "Which SQL clause filters rows?", options: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"], answer: "WHERE", category: "DBMS", difficulty: "Easy" },
  { question: "Which index type is unique?", options: ["Primary", "Secondary", "Clustered", "Non-Clustered"], answer: "Primary", category: "DBMS", difficulty: "Medium" },
  { question: "Which operation removes all rows?", options: ["DELETE", "TRUNCATE", "DROP", "REMOVE"], answer: "TRUNCATE", category: "DBMS", difficulty: "Medium" },
  { question: "ACID stands for?", options: ["Atomicity, Consistency, Isolation, Durability", "Add, Create, Insert, Delete", "All, Consistency, Integrity, Data", "Atomicity, Control, Isolation, Data"], answer: "Atomicity, Consistency, Isolation, Durability", category: "DBMS", difficulty: "Easy" },
  { question: "Which is used for backup?", options: ["Dump", "Restore", "Select", "Insert"], answer: "Dump", category: "DBMS", difficulty: "Medium" },
  { question: "JOIN combines?", options: ["Tables", "Columns", "Rows", "Indexes"], answer: "Tables", category: "DBMS", difficulty: "Easy" },
  { question: "Which SQL command modifies existing data?", options: ["UPDATE", "INSERT", "DELETE", "SELECT"], answer: "UPDATE", category: "DBMS", difficulty: "Easy" },
  { question: "Which SQL command removes duplicate rows?", options: ["DISTINCT", "UNIQUE", "PRIMARY", "FOREIGN"], answer: "DISTINCT", category: "DBMS", difficulty: "Medium" },
  { question: "Trigger is?", options: ["Procedure executed automatically", "Manual command", "Table", "Index"], answer: "Procedure executed automatically", category: "DBMS", difficulty: "Medium" },
  { question: "Which SQL clause groups rows?", options: ["GROUP BY", "WHERE", "HAVING", "ORDER BY"], answer: "GROUP BY", category: "DBMS", difficulty: "Medium" },
  { question: "What is a view?", options: ["Virtual table", "Physical table", "Column", "Row"], answer: "Virtual table", category: "DBMS", difficulty: "Easy" },
  { question: "What is a candidate key?", options: ["Potential primary key", "Foreign key", "Duplicate key", "Index"], answer: "Potential primary key", category: "DBMS", difficulty: "Easy" },

  // ---------------- Networking ----------------
  { question: "Which layer in OSI model handles routing?", options: ["Transport", "Network", "Session", "Data Link"], answer: "Network", category: "Networking", difficulty: "Medium" },
  { question: "What does HTTP stand for?", options: ["HyperText Transfer Protocol", "HighText Transfer Protocol", "HyperText Transmission Protocol", "HyperText Transport Protocol"], answer: "HyperText Transfer Protocol", category: "Networking", difficulty: "Easy" },
  { question: "Default port of HTTPS?", options: ["80", "443", "21", "22"], answer: "443", category: "Networking", difficulty: "Easy" },
  { question: "Which protocol is used to send emails?", options: ["FTP", "SMTP", "HTTP", "SNMP"], answer: "SMTP", category: "Networking", difficulty: "Medium" },
  { question: "IP stands for ...", options: ["Internet Protocol", "Internal Protocol", "Internet Process", "Interface Protocol"], answer: "Internet Protocol", category: "Networking", difficulty: "Easy" },
  { question: "TCP is ...", options: ["Connection-oriented", "Connectionless", "Protocol", "Network"], answer: "Connection-oriented", category: "Networking", difficulty: "Easy" },
  { question: "UDP is ...", options: ["Connection-oriented", "Connectionless", "Protocol", "Data Link"], answer: "Connectionless", category: "Networking", difficulty: "Easy" },
  { question: "Ping uses which protocol?", options: ["ICMP", "TCP", "UDP", "IP"], answer: "ICMP", category: "Networking", difficulty: "Easy" },
  { question: "DNS converts?", options: ["IP to domain", "Domain to IP", "Both", "None"], answer: "Both", category: "Networking", difficulty: "Medium" },
  { question: "Which protocol is secure version of HTTP?", options: ["HTTPS", "FTP", "SMTP", "SSH"], answer: "HTTPS", category: "Networking", difficulty: "Easy" },
  { question: "What is a subnet mask?", options: ["Divides network", "Combines network", "IP address", "Protocol"], answer: "Divides network", category: "Networking", difficulty: "Medium" },
  { question: "Which layer is responsible for physical transmission?", options: ["Physical", "Network", "Transport", "Session"], answer: "Physical", category: "Networking", difficulty: "Easy" },
  { question: "MAC address works at?", options: ["Data Link", "Network", "Transport", "Application"], answer: "Data Link", category: "Networking", difficulty: "Medium" },
  { question: "Which protocol resolves IP addresses?", options: ["ARP", "RARP", "DNS", "HTTP"], answer: "ARP", category: "Networking", difficulty: "Medium" },
  { question: "SMTP works at which layer?", options: ["Application", "Transport", "Network", "Data Link"], answer: "Application", category: "Networking", difficulty: "Easy" },
  { question: "Which device operates at layer 2?", options: ["Switch", "Router", "Hub", "Firewall"], answer: "Switch", category: "Networking", difficulty: "Easy" },
  { question: "Which device operates at layer 3?", options: ["Router", "Switch", "Hub", "Bridge"], answer: "Router", category: "Networking", difficulty: "Easy" },
  { question: "Which layer handles encryption?", options: ["Presentation", "Application", "Network", "Transport"], answer: "Presentation", category: "Networking", difficulty: "Medium" },
  { question: "Which layer establishes connection?", options: ["Transport", "Network", "Session", "Application"], answer: "Session", category: "Networking", difficulty: "Medium" },
  { question: "Which protocol is used for file transfer?", options: ["FTP", "HTTP", "SMTP", "DNS"], answer: "FTP", category: "Networking", difficulty: "Easy" },
  { question: "SSH stands for?", options: ["Secure Shell", "Simple Shell", "Secure Socket", "Simple Socket"], answer: "Secure Shell", category: "Networking", difficulty: "Easy" },
  { question: "Which protocol resolves domain names?", options: ["DNS", "ARP", "HTTP", "FTP"], answer: "DNS", category: "Networking", difficulty: "Easy" },
  { question: "Which layer handles error detection?", options: ["Data Link", "Network", "Transport", "Session"], answer: "Data Link", category: "Networking", difficulty: "Medium" },
  { question: "Which port is used by FTP?", options: ["21", "22", "80", "443"], answer: "21", category: "Networking", difficulty: "Easy" },

  // ---------------- Aptitude ----------------
  { question: "What is the value of 2^5?", options: ["16", "32", "64", "8"], answer: "32", category: "Aptitude", difficulty: "Easy" },
  { question: "If 5x + 3 = 18, what is x?", options: ["2", "3", "4", "5"], answer: "3", category: "Aptitude", difficulty: "Easy" },
  { question: "If a train travels 60 km in 1.5 hours, what is its speed?", options: ["40 km/h", "50 km/h", "60 km/h", "45 km/h"], answer: "40 km/h", category: "Aptitude", difficulty: "Medium" },
  { question: "Simplify: 5! (5 factorial)?", options: ["120", "60", "24", "100"], answer: "120", category: "Aptitude", difficulty: "Easy" },
  { question: "Solve: 12 ÷ 3 × 2 + 4 = ?", options: ["12", "10", "8", "6"], answer: "12", category: "Aptitude", difficulty: "Easy" },
  { question: "Find the next number: 2, 4, 8, 16, ?", options: ["18", "32", "24", "20"], answer: "32", category: "Aptitude", difficulty: "Easy" },
  { question: "If x + y = 10 and x = 6, find y.", options: ["2", "3", "4", "5"], answer: "4", category: "Aptitude", difficulty: "Easy" },
  { question: "Percentage of 50 out of 200?", options: ["20%", "25%", "30%", "50%"], answer: "25%", category: "Aptitude", difficulty: "Easy" },
  { question: "If a+b=15 and b=5, find a.", options: ["5", "10", "15", "20"], answer: "10", category: "Aptitude", difficulty: "Easy" },
  { question: "What is 15% of 200?", options: ["20", "25", "30", "35"], answer: "30", category: "Aptitude", difficulty: "Easy" },
  { question: "If a train travels 120 km in 2 hours, speed?", options: ["60 km/h", "50 km/h", "55 km/h", "65 km/h"], answer: "60 km/h", category: "Aptitude", difficulty: "Easy" },
  { question: "Simplify: 3^3 × 2^2", options: ["72", "36", "54", "48"], answer: "72", category: "Aptitude", difficulty: "Medium" },
  { question: "Solve: 7 + 3 × 2 =", options: ["13", "20", "10", "14"], answer: "13", category: "Aptitude", difficulty: "Easy" },
  { question: "If 10x = 50, x = ?", options: ["5", "10", "50", "15"], answer: "5", category: "Aptitude", difficulty: "Easy" },
  { question: "Average of 2,4,6,8,10?", options: ["6", "5", "4", "8"], answer: "6", category: "Aptitude", difficulty: "Easy" },
  { question: "If 3 pens cost $6, 1 pen costs?", options: ["$2", "$1", "$3", "$4"], answer: "$2", category: "Aptitude", difficulty: "Easy" },
  { question: "What is square root of 144?", options: ["12", "14", "10", "16"], answer: "12", category: "Aptitude", difficulty: "Easy" },
  { question: "Next in series: 1,1,2,3,5,?", options: ["8", "7", "6", "9"], answer: "8", category: "Aptitude", difficulty: "Medium" },
  { question: "Solve: 5x = 25, x = ?", options: ["5", "10", "15", "25"], answer: "5", category: "Aptitude", difficulty: "Easy" },
  { question: "If 8 + 2 × 5 = ?", options: ["30", "20", "18", "16"], answer: "18", category: "Aptitude", difficulty: "Easy" },
  { question: "Next number: 10, 20, 30, ?", options: ["40", "50", "60", "35"], answer: "40", category: "Aptitude", difficulty: "Easy" },
];
function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

function App() {
  const [quizSettings, setQuizSettings] = useState({
    category: "DSA",
    numQuestions: 5,
  });
  const [questions, setQuestions] = useState([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [message, setMessage] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    if (quizStarted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      nextQuestion();
    }
  }, [timeLeft, quizStarted]);

  const startQuiz = () => {
    let filtered = sampleQuestions.filter(
      (q) => quizSettings.category === "All" || q.category === quizSettings.category
    );
    filtered = shuffleArray(filtered).slice(0, quizSettings.numQuestions);
    setQuestions(filtered);
    setQuizStarted(true);
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption("");
    setTimeLeft(30);
    setMessage("");
    setShowFeedback(false);
  };

  const handleOption = (option) => {
    setSelectedOption(option);
    if (option === questions[currentIndex].answer) {
      setScore(score + 1);
      setMessage("Correct! Keep going 💪");
    } else {
      setMessage(`Wrong! Correct answer: ${questions[currentIndex].answer}`);
    }
    setTimeout(nextQuestion, 1000);
  };

  const nextQuestion = () => {
    setMessage("");
    setSelectedOption("");
    setTimeLeft(30);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setQuizStarted(false);
      setShowFeedback(true);
    }
  };

  const restartQuiz = () => {
    startQuiz();
  };

  const backToHome = () => {
    setQuizStarted(false);
    setQuestions([]);
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption("");
    setTimeLeft(30);
    setMessage("");
    setShowFeedback(false);
  };

  const progress = questions.length ? (currentIndex / questions.length) * 100 : 0;

  // Feedback message based on score
  const getFeedbackMessage = () => {
    const percent = (score / questions.length) * 100;
    if (percent === 100) return "Outstanding! 🌟 You aced it!";
    if (percent >= 80) return "Great Job! Keep it up 💪";
    if (percent >= 50) return "Good effort! You can do even better!";
    return "Don't worry! Try again and improve 😊";
  };

  return (
    <div className="app">
      {!quizStarted && !showFeedback ? (
        <div className="home">
          <h1>Lets Start The Quiz! </h1>
          <label>
            Category:
            <select
              value={quizSettings.category}
              onChange={(e) =>
                setQuizSettings({ ...quizSettings, category: e.target.value })
              }
            >
              <option>DSA</option>
              <option>DBMS</option>
              <option>Networking</option>
              <option>Aptitude</option>
              <option>All</option>
            </select>
          </label>
          <label>
            Number of Questions:
            <input
              type="number"
              min="1"
              max="25"
              value={quizSettings.numQuestions}
              onChange={(e) =>
                setQuizSettings({
                  ...quizSettings,
                  numQuestions: parseInt(e.target.value),
                })
              }
            />
          </label>
          <button onClick={startQuiz}>Start Quiz</button>
        </div>
      ) : quizStarted ? (
        <div className="quiz">
          <div className="progress-bar">
            <div className="progress" style={{ width: `${progress}%` }}></div>
          </div>
          <h2>{questions[currentIndex].question}</h2>
          <div className="options">
            {questions[currentIndex].options.map((opt, i) => (
              <button
                key={i}
                className={selectedOption === opt ? "selected" : ""}
                onClick={() => handleOption(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
          <div className="info">
            <p>Score: {score}</p>
            <p>Time Left: {timeLeft}s</p>
            <p className="message">{message}</p>
          </div>
        </div>
      ) : showFeedback ? (
        <div className="feedback">
          <h2>Quiz Completed!</h2>
          <p>Your Score: {score} / {questions.length}</p>
          <p className="feedback-message">{getFeedbackMessage()}</p>
          <div className="feedback-buttons">
            <button onClick={restartQuiz}>Restart Quiz</button>
            <button onClick={backToHome}>Home Page</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default App;
