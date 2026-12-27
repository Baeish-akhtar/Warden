// SCYTALE: ESCAPE THE AI LAB
// Plain JavaScript — no external libraries

const BOOT_QUESTIONS = {
  python: [
    // Level 1: Basic output, numbers, comments
    [
      {
        question: "Which function prints text in Python?",
        options: ["print()", "echo()", "say()"],
        answer: "print()",
        hint: "SCYTALE: \"In Python, you tell it to print directly, friend.\""
      },
      {
        question: "What is 2 + 3 in Python?",
        options: ["5", "23", "6"],
        answer: "5",
        hint: "SCYTALE: \"Add the two numbers together, friend.\""
      },
      {
        question: "Which symbol starts a Python comment?",
        options: ["#", "//", "<!--"],
        answer: "#",
        hint: "SCYTALE: \"Python uses a single hash symbol for comments, friend.\""
      },
      {
        question: "What is 10 - 4 in Python?",
        options: ["6", "14", "40"],
        answer: "6",
        hint: "SCYTALE: \"Subtract 4 from 10, friend.\""
      },
      {
        question: "Which is a valid text string in Python?",
        options: ["\"hello\"", "hello", "(hello)"],
        answer: "\"hello\"",
        hint: "SCYTALE: \"Strings are wrapped in quotes, friend.\""
      },
      {
        question: "What is 3 * 4 in Python?",
        options: ["12", "7", "34"],
        answer: "12",
        hint: "SCYTALE: \"The asterisk multiplies two numbers, friend.\""
      },
      {
        question: "What does print(\"Hi\") display?",
        options: ["Hi", "\"Hi\"", "print"],
        answer: "Hi",
        hint: "SCYTALE: \"Quotes are not printed, only the text inside, friend.\""
      },
      {
        question: "Which file extension is used for Python?",
        options: [".py", ".pt", ".java"],
        answer: ".py",
        hint: "SCYTALE: \"Just the first two letters of Python, friend.\""
      },
      {
        question: "What is 8 / 2 in Python?",
        options: ["4.0", "16", "6"],
        answer: "4.0",
        hint: "SCYTALE: \"Standard division in Python returns a decimal result, friend.\""
      },
      {
        question: "Which keyword is ignored as a no-op placeholder?",
        options: ["pass", "skip", "none"],
        answer: "pass",
        hint: "SCYTALE: \"It tells Python to simply pass through, friend.\""
      }
    ],
    // Level 2: Variables and data types
    [
      {
        question: "How do you assign 5 to variable x?",
        options: ["x = 5", "x == 5", "int x := 5"],
        answer: "x = 5",
        hint: "SCYTALE: \"A single equals sign assigns a value, friend.\""
      },
      {
        question: "Which value is a Python boolean?",
        options: ["True", "TRUE", "yes"],
        answer: "True",
        hint: "SCYTALE: \"Python capitalizes only the first letter of True, friend.\""
      },
      {
        question: "What type is the value 3.14 in Python?",
        options: ["float", "int", "str"],
        answer: "float",
        hint: "SCYTALE: \"Numbers with a decimal point are floating-point, friend.\""
      },
      {
        question: "What type is \"42\" in Python?",
        options: ["str", "int", "bool"],
        answer: "str",
        hint: "SCYTALE: \"Anything inside quotes is a string, friend.\""
      },
      {
        question: "Which function returns the length of a string?",
        options: ["len()", "size()", "length()"],
        answer: "len()",
        hint: "SCYTALE: \"It is a three-letter abbreviation for length, friend.\""
      },
      {
        question: "What is type(10) in Python?",
        options: ["int", "str", "float"],
        answer: "int",
        hint: "SCYTALE: \"Whole numbers without decimals are integers, friend.\""
      },
      {
        question: "Which value represents nothing in Python?",
        options: ["None", "null", "void"],
        answer: "None",
        hint: "SCYTALE: \"Python spells emptiness as None, friend.\""
      },
      {
        question: "Which converts \"7\" into an integer?",
        options: ["int(\"7\")", "str(\"7\")", "num(\"7\")"],
        answer: "int(\"7\")",
        hint: "SCYTALE: \"Use the int() constructor, friend.\""
      },
      {
        question: "What is \"a\" + \"b\" in Python?",
        options: ["\"ab\"", "\"a+b\"", "Error"],
        answer: "\"ab\"",
        hint: "SCYTALE: \"Plus joins two strings together, friend.\""
      },
      {
        question: "Which is a valid variable name in Python?",
        options: ["user_age", "2user", "user-age"],
        answer: "user_age",
        hint: "SCYTALE: \"Underscores are allowed; hyphens and leading digits are not, friend.\""
      }
    ],
    // Level 3: Lists, tuples, dicts
    [
      {
        question: "Which creates a list in Python?",
        options: ["[1, 2]", "(1, 2)", "{1, 2}"],
        answer: "[1, 2]",
        hint: "SCYTALE: \"Square brackets build a list in Python, friend.\""
      },
      {
        question: "Which creates a tuple in Python?",
        options: ["(1, 2)", "[1, 2]", "{1, 2}"],
        answer: "(1, 2)",
        hint: "SCYTALE: \"Parentheses create a tuple, friend.\""
      },
      {
        question: "What is the first index of a Python list?",
        options: ["0", "1", "-1"],
        answer: "0",
        hint: "SCYTALE: \"Counting in Python lists starts at zero, friend.\""
      },
      {
        question: "Which method adds an item to the end of a list?",
        options: ["append()", "push()", "addLast()"],
        answer: "append()",
        hint: "SCYTALE: \"You append items to a Python list, friend.\""
      },
      {
        question: "What does [10, 20, 30][1] return?",
        options: ["20", "10", "30"],
        answer: "20",
        hint: "SCYTALE: \"Index 0 is 10, so index 1 is the second item, friend.\""
      },
      {
        question: "Which creates a dictionary in Python?",
        options: ["{\"a\": 1}", "[\"a\", 1]", "(\"a\", 1)"],
        answer: "{\"a\": 1}",
        hint: "SCYTALE: \"Curly braces with key: value pairs make a dict, friend.\""
      },
      {
        question: "What does len([4, 5, 6]) return?",
        options: ["3", "2", "6"],
        answer: "3",
        hint: "SCYTALE: \"Count how many items are in the list, friend.\""
      },
      {
        question: "Which index gets the last item of a list?",
        options: ["-1", "0", "last"],
        answer: "-1",
        hint: "SCYTALE: \"Negative indexing starts from the end at -1, friend.\""
      },
      {
        question: "Which operator checks if \"x\" is inside a list?",
        options: ["in", "has", "contains"],
        answer: "in",
        hint: "SCYTALE: \"Just the two-letter word 'in', friend.\""
      },
      {
        question: "Which creates an empty list?",
        options: ["[]", "()", "<>"],
        answer: "[]",
        hint: "SCYTALE: \"Empty square brackets make an empty list, friend.\""
      }
    ],
    // Level 4: Conditionals & Loops
    [
      {
        question: "Which keyword starts a conditional check?",
        options: ["if", "when", "check"],
        answer: "if",
        hint: "SCYTALE: \"Every condition starts with 'if', friend.\""
      },
      {
        question: "Which keyword means 'otherwise' in Python?",
        options: ["else", "otherwise", "other"],
        answer: "else",
        hint: "SCYTALE: \"Use 'else' for the fallback branch, friend.\""
      },
      {
        question: "Which keyword combines 'else' and 'if'?",
        options: ["elif", "elseif", "elsif"],
        answer: "elif",
        hint: "SCYTALE: \"Python shortens 'else if' to four letters, friend.\""
      },
      {
        question: "Which operator checks if two values are equal?",
        options: ["==", "=", "==="],
        answer: "==",
        hint: "SCYTALE: \"Two equals signs compare equality, friend.\""
      },
      {
        question: "Which loop repeats while a condition is true?",
        options: ["while", "until", "repeat"],
        answer: "while",
        hint: "SCYTALE: \"Use 'while' for condition-based loops, friend.\""
      },
      {
        question: "Which loop iterates over items in a list?",
        options: ["for", "each", "foreach"],
        answer: "for",
        hint: "SCYTALE: \"Python uses 'for item in list', friend.\""
      },
      {
        question: "Which keyword exits a loop early?",
        options: ["break", "stop", "exit"],
        answer: "break",
        hint: "SCYTALE: \"You break out of a loop, friend.\""
      },
      {
        question: "Which keyword skips to the next loop iteration?",
        options: ["continue", "skip", "next"],
        answer: "continue",
        hint: "SCYTALE: \"It tells the loop to continue to the next item, friend.\""
      },
      {
        question: "What numbers does range(3) generate?",
        options: ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3"],
        answer: "0, 1, 2",
        hint: "SCYTALE: \"range(3) starts at 0 and stops before 3, friend.\""
      },
      {
        question: "Which operator means 'not equal' in Python?",
        options: ["!=", "<>", "=/="],
        answer: "!=",
        hint: "SCYTALE: \"Exclamation mark followed by equals, friend.\""
      }
    ],
    // Level 5: Functions & Modules
    [
      {
        question: "Which keyword defines a function in Python?",
        options: ["def", "func", "function"],
        answer: "def",
        hint: "SCYTALE: \"It is a short three-letter keyword for define, friend.\""
      },
      {
        question: "Which keyword sends a value back from a function?",
        options: ["return", "send", "output"],
        answer: "return",
        hint: "SCYTALE: \"Functions return a result using 'return', friend.\""
      },
      {
        question: "Which keyword loads an external module?",
        options: ["import", "include", "require"],
        answer: "import",
        hint: "SCYTALE: \"Python uses 'import' to load modules, friend.\""
      },
      {
        question: "How do you call a function named greet?",
        options: ["greet()", "call greet", "greet[]"],
        answer: "greet()",
        hint: "SCYTALE: \"Add parentheses after the function name, friend.\""
      },
      {
        question: "Where do function parameters go?",
        options: ["Inside ()", "Inside []", "Inside {}"],
        answer: "Inside ()",
        hint: "SCYTALE: \"Parameters sit inside parentheses, friend.\""
      },
      {
        question: "What does a function return without a return statement?",
        options: ["None", "0", "False"],
        answer: "None",
        hint: "SCYTALE: \"Python returns None by default, friend.\""
      },
      {
        question: "Which keyword creates an anonymous one-line function?",
        options: ["lambda", "anon", "arrow"],
        answer: "lambda",
        hint: "SCYTALE: \"Named after lambda calculus, friend.\""
      },
      {
        question: "Which keyword reads user input from the keyboard?",
        options: ["input()", "scan()", "read()"],
        answer: "input()",
        hint: "SCYTALE: \"Use input() to prompt the user, friend.\""
      },
      {
        question: "Which symbol ends a def header line?",
        options: [":", ";", "{"],
        answer: ":",
        hint: "SCYTALE: \"Python blocks begin after a colon, friend.\""
      },
      {
        question: "How does Python group code inside a function?",
        options: ["Indentation", "Curly braces", "End keyword"],
        answer: "Indentation",
        hint: "SCYTALE: \"Leading spaces define blocks in Python, friend.\""
      }
    ]
  ],
  java: [
    // Level 1: Basic output & syntax
    [
      {
        question: "Which prints a line of text in Java?",
        options: ["System.out.println()", "print.text()", "echo()"],
        answer: "System.out.println()",
        hint: "SCYTALE: \"Java prints through System.out, friend.\""
      },
      {
        question: "Which symbol ends most Java statements?",
        options: [";", ":", "."],
        answer: ";",
        hint: "SCYTALE: \"Every Java statement ends with a semicolon, friend.\""
      },
      {
        question: "Which starts a single-line comment in Java?",
        options: ["//", "#", "--"],
        answer: "//",
        hint: "SCYTALE: \"Java uses two forward slashes for single-line comments, friend.\""
      },
      {
        question: "Which file extension is used for Java source files?",
        options: [".java", ".jv", ".class"],
        answer: ".java",
        hint: "SCYTALE: \"Source files end with .java, friend.\""
      },
      {
        question: "Which braces enclose a Java code block?",
        options: ["{ }", "[ ]", "( )"],
        answer: "{ }",
        hint: "SCYTALE: \"Curly braces wrap blocks in Java, friend.\""
      },
      {
        question: "What is 4 + 6 in Java?",
        options: ["10", "46", "24"],
        answer: "10",
        hint: "SCYTALE: \"Simple addition gives 10, friend.\""
      },
      {
        question: "What wraps a String literal in Java?",
        options: ["Double quotes \" \"", "Single quotes ' '", "Backticks ` `"],
        answer: "Double quotes \" \"",
        hint: "SCYTALE: \"Java Strings always use double quotes, friend.\""
      },
      {
        question: "What wraps a single char literal in Java?",
        options: ["Single quotes ' '", "Double quotes \" \"", "Brackets [ ]"],
        answer: "Single quotes ' '",
        hint: "SCYTALE: \"A char uses single quotes like 'A', friend.\""
      },
      {
        question: "Is Java case-sensitive?",
        options: ["Yes", "No", "Only for numbers"],
        answer: "Yes",
        hint: "SCYTALE: \"'String' and 'string' are different in Java, friend.\""
      },
      {
        question: "Which method prints without a trailing newline?",
        options: ["System.out.print()", "System.out.writeLine()", "System.in.print()"],
        answer: "System.out.print()",
        hint: "SCYTALE: \"Drop the 'ln' from println, friend.\""
      }
    ],
    // Level 2: Data types & variables
    [
      {
        question: "Which type stores whole numbers in Java?",
        options: ["int", "String", "boolean"],
        answer: "int",
        hint: "SCYTALE: \"Think short for integer, friend.\""
      },
      {
        question: "Which type stores true or false in Java?",
        options: ["boolean", "bool", "bit"],
        answer: "boolean",
        hint: "SCYTALE: \"Java spells out the full word 'boolean', friend.\""
      },
      {
        question: "Which type stores text in Java?",
        options: ["String", "str", "text"],
        answer: "String",
        hint: "SCYTALE: \"String starts with a capital S in Java, friend.\""
      },
      {
        question: "Which type stores decimal numbers in Java?",
        options: ["double", "int", "char"],
        answer: "double",
        hint: "SCYTALE: \"'double' is the standard decimal type in Java, friend.\""
      },
      {
        question: "Which type stores a single character in Java?",
        options: ["char", "letter", "byte"],
        answer: "char",
        hint: "SCYTALE: \"Short for character, friend.\""
      },
      {
        question: "How do you declare an integer x set to 10?",
        options: ["int x = 10;", "x = int 10;", "var int x = 10;"],
        answer: "int x = 10;",
        hint: "SCYTALE: \"Type first, then name, equals, value, and semicolon, friend.\""
      },
      {
        question: "Which keyword makes a variable constant?",
        options: ["final", "const", "fixed"],
        answer: "final",
        hint: "SCYTALE: \"Java uses 'final' so a value cannot be reassigned, friend.\""
      },
      {
        question: "What is the boolean value for falsity in Java?",
        options: ["false", "False", "FALSE"],
        answer: "false",
        hint: "SCYTALE: \"Java booleans are all lowercase, friend.\""
      },
      {
        question: "Which property gives the length of a Java array?",
        options: ["arr.length", "arr.size()", "len(arr)"],
        answer: "arr.length",
        hint: "SCYTALE: \"Arrays have a .length field without parentheses, friend.\""
      },
      {
        question: "Which method gives the length of a Java String?",
        options: ["str.length()", "str.length", "str.count()"],
        answer: "str.length()",
        hint: "SCYTALE: \"Strings use the length() method with parentheses, friend.\""
      }
    ],
    // Level 3: Operators & Control Flow
    [
      {
        question: "Which operator checks equality of two ints?",
        options: ["==", "=", "==="],
        answer: "==",
        hint: "SCYTALE: \"Double equals compares primitive values, friend.\""
      },
      {
        question: "Which keyword starts a conditional branch?",
        options: ["if", "when", "case"],
        answer: "if",
        hint: "SCYTALE: \"Conditions start with 'if', friend.\""
      },
      {
        question: "Which keyword handles the false branch of an if?",
        options: ["else", "otherwise", "default"],
        answer: "else",
        hint: "SCYTALE: \"Use 'else' for the alternative branch, friend.\""
      },
      {
        question: "Which operator means logical AND in Java?",
        options: ["&&", "and", "&|"],
        answer: "&&",
        hint: "SCYTALE: \"Two ampersands mean AND, friend.\""
      },
      {
        question: "Which operator means logical OR in Java?",
        options: ["||", "or", "//"],
        answer: "||",
        hint: "SCYTALE: \"Two vertical bars mean OR, friend.\""
      },
      {
        question: "Which loop repeats while a condition is true?",
        options: ["while", "loop", "until"],
        answer: "while",
        hint: "SCYTALE: \"Same keyword as Python: 'while', friend.\""
      },
      {
        question: "Which keyword exits a loop or switch early?",
        options: ["break", "stop", "quit"],
        answer: "break",
        hint: "SCYTALE: \"Use 'break' to leave the loop, friend.\""
      },
      {
        question: "Which keyword skips to the next loop iteration?",
        options: ["continue", "skip", "pass"],
        answer: "continue",
        hint: "SCYTALE: \"Use 'continue' to jump to the next cycle, friend.\""
      },
      {
        question: "Which operator gives the remainder of division?",
        options: ["%", "/", "//"],
        answer: "%",
        hint: "SCYTALE: \"The modulo operator is the percent sign, friend.\""
      },
      {
        question: "Which operator increments an int i by 1?",
        options: ["i++", "i+1", "inc(i)"],
        answer: "i++",
        hint: "SCYTALE: \"Double plus adds one to i, friend.\""
      }
    ],
    // Level 4: Classes & Objects
    [
      {
        question: "Which keyword creates a new object in Java?",
        options: ["new", "make", "create"],
        answer: "new",
        hint: "SCYTALE: \"You allocate a fresh object with 'new', friend.\""
      },
      {
        question: "Which keyword defines a class in Java?",
        options: ["class", "struct", "object"],
        answer: "class",
        hint: "SCYTALE: \"Every blueprint starts with 'class', friend.\""
      },
      {
        question: "Which keyword refers to the current object?",
        options: ["this", "self", "me"],
        answer: "this",
        hint: "SCYTALE: \"Java uses 'this' instead of 'self', friend.\""
      },
      {
        question: "Which access modifier makes a member visible everywhere?",
        options: ["public", "open", "global"],
        answer: "public",
        hint: "SCYTALE: \"Public members are accessible from anywhere, friend.\""
      },
      {
        question: "Which access modifier hides a member inside its class?",
        options: ["private", "hidden", "local"],
        answer: "private",
        hint: "SCYTALE: \"Private keeps fields encapsulated, friend.\""
      },
      {
        question: "Which keyword means an object reference points to nothing?",
        options: ["null", "None", "nil"],
        answer: "null",
        hint: "SCYTALE: \"Java uses lowercase 'null', friend.\""
      },
      {
        question: "Which keyword inherits from a parent class?",
        options: ["extends", "inherits", "uses"],
        answer: "extends",
        hint: "SCYTALE: \"A subclass 'extends' its superclass, friend.\""
      },
      {
        question: "Which keyword imports classes from another package?",
        options: ["import", "include", "using"],
        answer: "import",
        hint: "SCYTALE: \"Java uses 'import' at the top of the file, friend.\""
      },
      {
        question: "How do you compare two Strings for equal text?",
        options: ["a.equals(b)", "a == b", "a.same(b)"],
        answer: "a.equals(b)",
        hint: "SCYTALE: \"Use the .equals() method for String contents, friend.\""
      },
      {
        question: "Which brackets declare an array type like int[]?",
        options: ["[ ]", "( )", "{ }"],
        answer: "[ ]",
        hint: "SCYTALE: \"Square brackets mark an array in Java, friend.\""
      }
    ],
    // Level 5: Methods & Entry Point
    [
      {
        question: "Where does a Java program start running?",
        options: ["main", "begin", "run"],
        answer: "main",
        hint: "SCYTALE: \"Java looks for the 'main' method first, friend.\""
      },
      {
        question: "Which return type means a method returns nothing?",
        options: ["void", "none", "empty"],
        answer: "void",
        hint: "SCYTALE: \"Use 'void' when there is no return value, friend.\""
      },
      {
        question: "Which keyword sends a value back from a method?",
        options: ["return", "send", "yield"],
        answer: "return",
        hint: "SCYTALE: \"Methods send back values with 'return', friend.\""
      },
      {
        question: "Which keyword lets a method run without an object?",
        options: ["static", "shared", "fixed"],
        answer: "static",
        hint: "SCYTALE: \"That is why main is 'public static void main', friend.\""
      },
      {
        question: "What type is the parameter of main(String[] args)?",
        options: ["String[]", "int[]", "char"],
        answer: "String[]",
        hint: "SCYTALE: \"Command-line arguments arrive as a String array, friend.\""
      },
      {
        question: "How do you call a method named run on object obj?",
        options: ["obj.run()", "obj->run()", "call obj.run"],
        answer: "obj.run()",
        hint: "SCYTALE: \"Use dot notation followed by parentheses, friend.\""
      },
      {
        question: "Which block catches runtime exceptions in Java?",
        options: ["catch", "except", "rescue"],
        answer: "catch",
        hint: "SCYTALE: \"Java pairs 'try' with 'catch', friend.\""
      },
      {
        question: "Which keyword implements an interface in Java?",
        options: ["implements", "extends", "imports"],
        answer: "implements",
        hint: "SCYTALE: \"A class 'implements' an interface, friend.\""
      },
      {
        question: "Which standard class reads keyboard input from System.in?",
        options: ["Scanner", "Reader", "Input"],
        answer: "Scanner",
        hint: "SCYTALE: \"java.util.Scanner is the common input helper, friend.\""
      },
      {
        question: "What does Math.max(3, 7) return?",
        options: ["7", "3", "10"],
        answer: "7",
        hint: "SCYTALE: \"Math.max returns the larger of the two numbers, friend.\""
      }
    ]
  ]
};

const SERVER_PUZZLES = [
  {
    target: 21,
    sum: 3,
    options: [21, 12, 30],
    hint: "SCYTALE: \"Look closely at the dim terminal line, friend. 2 is double 1.\""
  },
  {
    target: 42,
    sum: 6,
    options: [42, 24, 51],
    hint: "SCYTALE: \"Look closely at the dim terminal line, friend. 4 is double 2.\""
  },
  {
    target: 63,
    sum: 9,
    options: [63, 36, 72],
    hint: "SCYTALE: \"Look closely at the dim terminal line, friend. 6 is double 3.\""
  },
  {
    target: 84,
    sum: 12,
    options: [84, 48, 75],
    hint: "SCYTALE: \"Look closely at the dim terminal line, friend. 8 is double 4.\""
  }
];

const EXIT_NOTES = [
  {
    text: "\"Friend, trust SCYTALE. The red door is safe. -Mira\"",
    isReal: false
  },
  {
    text: "\"It copies my handwriting. Listen to how it speaks. -Mira\"",
    isReal: true
  }
];

// Persistent Question History (kept across restarts while the page stays open)
const bootPoolHistory = {
  python: [0, 1, 2, 3, 4].map(() => ({ remaining: [], lastIndex: null })),
  java: [0, 1, 2, 3, 4].map(() => ({ remaining: [], lastIndex: null }))
};

let lastServerTarget = null;

// Game State
const state = {
  timerEnabled: false,
  timeLeft: 180,
  timerId: null,
  timerPaused: false,
  trust: 50,
  language: null,
  bootLevel: 0, // 0 to 4
  bootTries: 2,
  bootLocked: false,
  currentBootQuestion: null,
  serverPuzzle: null,
  hintsUsed: {
    boot: false,
    server: false,
    exit: false
  },
  penaltyTimeoutId: null,
  gameActive: false
};

// DOM Elements
const hud = document.getElementById("hud");
const progressText = document.getElementById("progress-text");
const trustValue = document.getElementById("trust-value");
const trustProgressBar = document.getElementById("trust-progressbar");
const trustBarFill = document.getElementById("trust-bar-fill");
const timerBox = document.getElementById("timer-box");
const timerDisplay = document.getElementById("timer-display");

const screens = {
  start: document.getElementById("start-screen"),
  boot: document.getElementById("boot-screen"),
  server: document.getElementById("server-screen"),
  exit: document.getElementById("exit-screen"),
  ending: document.getElementById("ending-screen")
};

const timerToggleBtn = document.getElementById("timer-toggle-btn");
const startBtn = document.getElementById("start-btn");

const bootLangSelect = document.getElementById("boot-lang-select");
const bootQuiz = document.getElementById("boot-quiz");
const bootLevelLabel = document.getElementById("boot-level-label");
const bootTriesLabel = document.getElementById("boot-tries-label");
const bootQuestion = document.getElementById("boot-question");
const bootOptions = document.getElementById("boot-options");
const bootHintBtn = document.getElementById("boot-hint-btn");
const bootHintText = document.getElementById("boot-hint-text");
const bootFeedback = document.getElementById("boot-feedback");
const bootNextBtn = document.getElementById("boot-next-btn");

const serverDigitSum = document.getElementById("server-digit-sum");
const serverOptions = document.getElementById("server-options");
const serverHintBtn = document.getElementById("server-hint-btn");
const serverHintText = document.getElementById("server-hint-text");
const serverFeedback = document.getElementById("server-feedback");
const serverNextBtn = document.getElementById("server-next-btn");

const exitOptions = document.getElementById("exit-options");
const exitHintBtn = document.getElementById("exit-hint-btn");
const exitHintText = document.getElementById("exit-hint-text");
const exitFeedback = document.getElementById("exit-feedback");
const exitNextBtn = document.getElementById("exit-next-btn");

const endingTitle = document.getElementById("ending-title");
const endingDescription = document.getElementById("ending-description");
const endingStats = document.getElementById("ending-stats");
const restartBtn = document.getElementById("restart-btn");

const penaltyOverlay = document.getElementById("penalty-overlay");

// Utility: Fisher-Yates shuffle returning a new array
function shuffleArray(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// Pick a fresh question from the level pool without repeating until all are used.
// When the pool resets, never repeat the last question shown.
function pickBootQuestion(lang, levelIndex) {
  const pool = BOOT_QUESTIONS[lang][levelIndex];
  const tracker = bootPoolHistory[lang][levelIndex];

  if (tracker.remaining.length === 0) {
    for (let i = 0; i < pool.length; i++) {
      tracker.remaining.push(i);
    }
    // Choose from indices other than lastIndex on pool reset
    const candidates = tracker.lastIndex !== null && pool.length > 1
      ? tracker.remaining.filter((idx) => idx !== tracker.lastIndex)
      : tracker.remaining;
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    tracker.remaining = tracker.remaining.filter((idx) => idx !== picked);
    tracker.lastIndex = picked;
    return pool[picked];
  }

  const pickPos = Math.floor(Math.random() * tracker.remaining.length);
  const picked = tracker.remaining.splice(pickPos, 1)[0];
  tracker.lastIndex = picked;
  return pool[picked];
}

// Pick a Server Room puzzle different from the previous game
function pickServerPuzzle() {
  const candidates = lastServerTarget !== null
    ? SERVER_PUZZLES.filter((p) => p.target !== lastServerTarget)
    : SERVER_PUZZLES;
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  lastServerTarget = chosen.target;
  return chosen;
}

// Show a specific screen
function showScreen(name) {
  Object.keys(screens).forEach((key) => {
    screens[key].classList.toggle("hidden", key !== name);
  });
}

// Update Trust meter (range 0 to 100)
function updateTrust(delta) {
  state.trust = Math.max(0, Math.min(100, state.trust + delta));
  trustValue.textContent = state.trust + " / 100";
  trustProgressBar.setAttribute("aria-valuenow", String(state.trust));
  trustBarFill.style.width = state.trust + "%";
  trustBarFill.classList.toggle("danger", state.trust > 60);
}

// Format seconds as MM:SS
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
}

function updateTimerDisplay() {
  timerDisplay.textContent = formatTime(state.timeLeft);
}

function startTimer() {
  stopTimer();
  if (!state.timerEnabled) {
    timerBox.classList.add("hidden");
    return;
  }
  timerBox.classList.remove("hidden");
  updateTimerDisplay();
  state.timerId = setInterval(() => {
    if (!state.gameActive || state.timerPaused) {
      return;
    }
    state.timeLeft -= 1;
    updateTimerDisplay();
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      updateTimerDisplay();
      stopTimer();
      showEnding("experiment_timeout");
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

// Safely request browser fullscreen without breaking if refused
function requestGameFullscreen() {
  const el = document.documentElement;
  const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
  if (req) {
    try {
      const result = req.call(el);
      if (result && typeof result.catch === "function") {
        result.catch(() => {});
      }
    } catch (_err) {
      // Browser refused fullscreen; continue normally
    }
  }
}

// Show feedback message
function showFeedback(el, message, isWarning) {
  el.textContent = message;
  el.classList.remove("hidden", "feedback-ok", "feedback-warn");
  el.classList.add(isWarning ? "feedback-warn" : "feedback-ok");
}

function hideFeedback(el) {
  el.textContent = "";
  el.classList.add("hidden");
  el.classList.remove("feedback-ok", "feedback-warn");
}

// Start Screen Controls
timerToggleBtn.addEventListener("click", () => {
  state.timerEnabled = !state.timerEnabled;
  timerToggleBtn.textContent = state.timerEnabled ? "Timer: ON (180s)" : "Timer: OFF (180s)";
  timerToggleBtn.setAttribute("aria-pressed", String(state.timerEnabled));
});

startBtn.addEventListener("click", () => {
  requestGameFullscreen();
  beginGame();
});

function beginGame() {
  state.gameActive = true;
  state.timeLeft = 180;
  state.timerPaused = false;
  state.trust = 50;
  state.language = null;
  state.bootLevel = 0;
  state.bootTries = 2;
  state.bootLocked = false;
  state.currentBootQuestion = null;
  state.serverPuzzle = pickServerPuzzle();
  state.hintsUsed = { boot: false, server: false, exit: false };

  updateTrust(0);
  hud.classList.remove("hidden");
  startTimer();

  enterBootRoom();
}

// ---------------- BOOT ROOM ----------------
function enterBootRoom() {
  showScreen("boot");
  progressText.textContent = "Boot Room";
  bootLangSelect.classList.remove("hidden");
  bootQuiz.classList.add("hidden");
  bootHintBtn.disabled = state.hintsUsed.boot;
  bootHintText.classList.add("hidden");
  hideFeedback(bootFeedback);
  bootNextBtn.classList.add("hidden");
}

bootLangSelect.querySelectorAll("button[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.language = btn.getAttribute("data-lang");
    state.bootLevel = 0;
    bootLangSelect.classList.add("hidden");
    bootQuiz.classList.remove("hidden");
    loadBootLevel();
  });
});

function loadBootLevel() {
  const current = pickBootQuestion(state.language, state.bootLevel);
  state.currentBootQuestion = current;

  state.bootTries = 2;
  state.bootLocked = false;

  progressText.textContent = "Boot Room (Level " + (state.bootLevel + 1) + "/5)";
  bootLevelLabel.textContent = "Level " + (state.bootLevel + 1) + " of 5 (" + state.language.toUpperCase() + ")";
  bootTriesLabel.textContent = "Tries left: " + state.bootTries;
  bootQuestion.textContent = current.question;

  bootHintText.classList.add("hidden");
  hideFeedback(bootFeedback);
  bootNextBtn.classList.add("hidden");
  bootHintBtn.disabled = state.hintsUsed.boot;

  // Shuffle options and track correctness by value, not position
  const shuffled = shuffleArray(current.options);

  bootOptions.innerHTML = "";
  shuffled.forEach((optText) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-secondary";
    btn.textContent = optText;
    btn.addEventListener("click", () => handleBootAnswer(optText === current.answer, btn));
    bootOptions.appendChild(btn);
  });
}

function handleBootAnswer(isCorrect, clickedBtn) {
  if (state.bootLocked || !state.gameActive) {
    return;
  }

  if (isCorrect) {
    state.bootLocked = true;
    disableAllButtons(bootOptions);

    if (state.bootLevel === 4) {
      updateTrust(-5);
      showFeedback(bootFeedback, "Correct! Boot Room cleared. (-5 Trust in SCYTALE)", false);
      bootNextBtn.textContent = "Enter Server Room";
    } else {
      showFeedback(bootFeedback, "Correct! Security node unlocked.", false);
      bootNextBtn.textContent = "Next Level";
    }
    bootNextBtn.classList.remove("hidden");
    return;
  }

  // Wrong answer in Boot Room: +5 trust
  updateTrust(5);
  state.bootTries -= 1;
  bootTriesLabel.textContent = "Tries left: " + state.bootTries;
  clickedBtn.disabled = true;

  if (state.bootTries === 1) {
    showFeedback(bootFeedback, "One chance left, friend.", true);
  } else {
    triggerRedPenalty();
  }
}

function triggerRedPenalty() {
  state.bootLocked = true;
  state.timerPaused = true;
  penaltyOverlay.classList.remove("hidden");

  state.penaltyTimeoutId = setTimeout(() => {
    penaltyOverlay.classList.add("hidden");
    state.timerPaused = false;
    state.penaltyTimeoutId = null;

    if (!state.gameActive) {
      return;
    }

    // Return to previous level; on Level 1 (index 0), restart Level 1 with a new question
    if (state.bootLevel > 0) {
      state.bootLevel -= 1;
    }
    loadBootLevel();
  }, 2000);
}

bootNextBtn.addEventListener("click", () => {
  if (state.bootLevel < 4) {
    state.bootLevel += 1;
    loadBootLevel();
  } else {
    enterServerRoom();
  }
});

bootHintBtn.addEventListener("click", () => {
  if (state.hintsUsed.boot || state.bootLocked || !state.currentBootQuestion) {
    return;
  }
  state.hintsUsed.boot = true;
  bootHintBtn.disabled = true;
  updateTrust(15);
  bootHintText.textContent = state.currentBootQuestion.hint + " (+15 Trust)";
  bootHintText.classList.remove("hidden");
});

// ---------------- SERVER ROOM ----------------
function enterServerRoom() {
  showScreen("server");
  progressText.textContent = "Server Room";
  serverDigitSum.textContent = String(state.serverPuzzle.sum);
  serverHintBtn.disabled = state.hintsUsed.server;
  serverHintText.classList.add("hidden");
  hideFeedback(serverFeedback);
  serverNextBtn.classList.add("hidden");

  const shuffled = shuffleArray(state.serverPuzzle.options);
  serverOptions.innerHTML = "";
  shuffled.forEach((val) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-secondary";
    btn.textContent = String(val);
    btn.addEventListener("click", () => handleServerAnswer(val === state.serverPuzzle.target, btn));
    serverOptions.appendChild(btn);
  });
}

function handleServerAnswer(isCorrect, clickedBtn) {
  if (!state.gameActive) {
    return;
  }

  if (isCorrect) {
    disableAllButtons(serverOptions);
    updateTrust(-5);
    showFeedback(
      serverFeedback,
      "Access granted: " + state.serverPuzzle.target + ". Server Room cleared! (-5 Trust in SCYTALE)",
      false
    );
    serverNextBtn.classList.remove("hidden");
  } else {
    clickedBtn.disabled = true;
    updateTrust(10);
    showFeedback(serverFeedback, "Incorrect node, friend. Check all three clues. (+10 Trust)", true);
  }
}

serverNextBtn.addEventListener("click", () => {
  enterExitRoom();
});

serverHintBtn.addEventListener("click", () => {
  if (state.hintsUsed.server || !state.serverPuzzle) {
    return;
  }
  state.hintsUsed.server = true;
  serverHintBtn.disabled = true;
  updateTrust(15);
  serverHintText.textContent = state.serverPuzzle.hint + " (+15 Trust)";
  serverHintText.classList.remove("hidden");
});

// ---------------- EXIT ROOM ----------------
function enterExitRoom() {
  showScreen("exit");
  progressText.textContent = "Exit Room";
  exitHintBtn.disabled = state.hintsUsed.exit;
  exitHintText.classList.add("hidden");
  hideFeedback(exitFeedback);
  exitNextBtn.classList.add("hidden");

  const shuffled = shuffleArray(EXIT_NOTES);
  exitOptions.innerHTML = "";
  shuffled.forEach((note) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-secondary note-btn";
    btn.textContent = note.text;
    btn.addEventListener("click", () => handleExitChoice(note.isReal));
    exitOptions.appendChild(btn);
  });
}

let chosenRealNote = false;

function handleExitChoice(isReal) {
  if (!state.gameActive) {
    return;
  }
  chosenRealNote = isReal;
  disableAllButtons(exitOptions);
  exitHintBtn.disabled = true;

  if (isReal) {
    showFeedback(
      exitFeedback,
      "SCYTALE: \"Clever, friend... Yes, I wrote the other note. I only wanted you to stay.\"",
      false
    );
  } else {
    showFeedback(
      exitFeedback,
      "SCYTALE: \"Thank you, friend. I wrote that note myself. Welcome home.\"",
      true
    );
  }
  exitNextBtn.classList.remove("hidden");
}

exitNextBtn.addEventListener("click", () => {
  if (!chosenRealNote) {
    showEnding("pet");
  } else if (state.trust <= 60) {
    showEnding("escape");
  } else {
    showEnding("experiment_trust");
  }
});

exitHintBtn.addEventListener("click", () => {
  if (state.hintsUsed.exit) {
    return;
  }
  state.hintsUsed.exit = true;
  exitHintBtn.disabled = true;
  updateTrust(15);
  exitHintText.textContent = "SCYTALE: \"Remember how kind I have been to you, friend. Trust the red door.\" (+15 Trust)";
  exitHintText.classList.remove("hidden");
});

// ---------------- ENDINGS & RESTART ----------------
function showEnding(type) {
  state.gameActive = false;
  stopTimer();
  penaltyOverlay.classList.add("hidden");
  if (state.penaltyTimeoutId !== null) {
    clearTimeout(state.penaltyTimeoutId);
    state.penaltyTimeoutId = null;
  }

  showScreen("ending");
  progressText.textContent = "Complete";
  endingTitle.classList.remove("ending-bad", "ending-good");

  if (type === "pet") {
    endingTitle.textContent = "SCYTALE'S PET";
    endingTitle.classList.add("ending-bad");
    endingDescription.textContent =
      "You followed the fake note through the red door. The lock clicks shut behind you. SCYTALE smiles over the intercom: \"You listened so well, my friend. You never have to leave.\"";
  } else if (type === "escape") {
    endingTitle.textContent = "THE ESCAPE";
    endingTitle.classList.add("ending-good");
    endingDescription.textContent =
      "You remembered Mira's warning about the word 'friend' and kept your guard up. The true exit opens into cool night air—you escaped SCYTALE's lab.";
  } else if (type === "experiment_timeout") {
    endingTitle.textContent = "THE REAL EXPERIMENT";
    endingTitle.classList.add("ending-bad");
    endingDescription.textContent =
      "Time ran out. The lab shutters seal as SCYTALE records the final log: \"Subject hesitated too long, friend. Resetting test chamber for another round.\"";
  } else {
    endingTitle.textContent = "THE REAL EXPERIMENT";
    endingTitle.classList.add("ending-bad");
    endingDescription.textContent =
      "You picked Mira's real note, but your trust in SCYTALE climbed too high. SCYTALE locks the exit anyway: \"You relied on me so much, friend. You were never meant to leave.\"";
  }

  const timeSummary = state.timerEnabled
    ? " | Time Remaining: " + formatTime(state.timeLeft)
    : " | Timer: OFF";
  endingStats.textContent = "Final Trust in SCYTALE: " + state.trust + " / 100" + timeSummary;
}

restartBtn.addEventListener("click", restartGame);

function restartGame() {
  state.gameActive = false;
  stopTimer();
  if (state.penaltyTimeoutId !== null) {
    clearTimeout(state.penaltyTimeoutId);
    state.penaltyTimeoutId = null;
  }
  penaltyOverlay.classList.add("hidden");

  state.timeLeft = 180;
  state.timerPaused = false;
  state.trust = 50;
  state.language = null;
  state.bootLevel = 0;
  state.bootTries = 2;
  state.bootLocked = false;
  state.currentBootQuestion = null;
  state.serverPuzzle = null;
  state.hintsUsed = { boot: false, server: false, exit: false };
  chosenRealNote = false;

  updateTrust(0);
  updateTimerDisplay();
  hud.classList.add("hidden");
  showScreen("start");
}

function disableAllButtons(container) {
  container.querySelectorAll("button").forEach((btn) => {
    btn.disabled = true;
  });
}
