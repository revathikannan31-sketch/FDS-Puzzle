import { Level } from './types';

export const TOTAL_POINTS_POSSIBLE = 150;
export const POINTS_PER_LEVEL = 50;

export const LEVELS: Level[] = [
  {
    id: 1,
    title: "Level 1: The Data Steward's Trial",
    subtitle: "Beginner • Recall & Logic",
    storyline: "You are a junior recruit at the Data Archives. The system is corrupted, and metadata is scattered. You must organize the foundational blocks of knowledge to restore the Archives.",
    theme: "blue",
    questions: [
      {
        id: "L1Q1",
        title: "The Process Puzzle",
        description: "The Data Science lifecycle pipeline is broken. Which sequence correctly restores the flow from raw chaos to actionable insight?",
        options: [
          { id: "A", text: "Model Building → Exploration → Collection → Deployment" },
          { id: "B", text: "Collection → Cleaning → Exploration → Modeling → Interpretation" },
          { id: "C", text: "Visualization → Modeling → Cleaning → Collection" },
          { id: "D", text: "Warehousing → Mining → Cleaning → Deletion" },
        ],
        correctOptionId: "B",
        points: 10,
        explanation: "The standard Data Science process flows from collecting raw data, cleaning/wrangling it, exploring it (EDA), building models, and finally interpreting results.",
        type: "theory"
      },
      {
        id: "L1Q2",
        title: "The DataFrame Dimension",
        description: "You encounter a 2D structure in the Python sector. It holds multiple types of data labeled with rows and columns. What is this object?",
        codeSnippet: "import pandas as pd\ndata = {'Name': ['Alice', 'Bob'], 'Age': [25, 30]}\nobj = pd.______(data)",
        options: [
          { id: "A", text: "pd.Series" },
          { id: "B", text: "pd.Array" },
          { id: "C", text: "pd.DataFrame" },
          { id: "D", text: "pd.List" },
        ],
        correctOptionId: "C",
        points: 10,
        explanation: "A DataFrame is a 2-dimensional labeled data structure with columns of potentially different types, similar to a spreadsheet or SQL table.",
        type: "code"
      },
      {
        id: "L1Q3",
        title: "The Central Tendency Trap",
        description: "A dataset of salaries has a massive outlier (the CEO makes $10M, everyone else makes $50k). Which metric best represents the 'typical' employee?",
        options: [
          { id: "A", text: "Mean (Average)" },
          { id: "B", text: "Median (Middle Value)" },
          { id: "C", text: "Standard Deviation" },
          { id: "D", text: "Variance" },
        ],
        correctOptionId: "B",
        points: 10,
        explanation: "The Mean is heavily skewed by outliers (like the CEO's salary). The Median is resistant to outliers and better reflects the center of skewed distributions.",
        type: "logic"
      },
      {
        id: "L1Q4",
        title: "Visual Identification",
        description: "You need to check the frequency distribution of a single numerical variable, 'Age'. Which tool do you equip?",
        options: [
          { id: "A", text: "Scatter Plot" },
          { id: "B", text: "Histogram" },
          { id: "C", text: "Pie Chart" },
          { id: "D", text: "Heatmap" },
        ],
        correctOptionId: "B",
        points: 10,
        explanation: "Histograms are specifically designed to show the frequency distribution of a single numerical variable by grouping data into bins.",
        type: "visual"
      },
      {
        id: "L1Q5",
        title: "NumPy Array Decoding",
        description: "Analyze the shape of this array to unlock the gate.",
        codeSnippet: "import numpy as np\narr = np.array([[1, 2, 3], \n                [4, 5, 6]])\nprint(arr.shape)",
        options: [
          { id: "A", text: "(3, 2)" },
          { id: "B", text: "(2, 3)" },
          { id: "C", text: "(6, 1)" },
          { id: "D", text: "2" },
        ],
        correctOptionId: "B",
        points: 10,
        explanation: "The array has 2 rows and 3 columns. In NumPy, `.shape` returns a tuple of (rows, columns).",
        type: "code"
      }
    ]
  },
  {
    id: 2,
    title: "Level 2: The Correlation Crisis",
    subtitle: "Intermediate • Application & Relationships",
    storyline: "The Archives are restored, but the connections between data points are severing. You must identify relationships and fix the broken regression lines before the system crashes.",
    theme: "amber",
    questions: [
      {
        id: "L2Q1",
        title: "The Coefficient Code",
        description: "You find two variables, 'Study Hours' and 'Exam Score', with a correlation coefficient (r) of 0.89. What does this imply?",
        options: [
          { id: "A", text: "Strong Negative Relationship" },
          { id: "B", text: "No Relationship" },
          { id: "C", text: "Strong Positive Relationship" },
          { id: "D", text: "Weak Positive Relationship" },
        ],
        correctOptionId: "C",
        points: 10,
        explanation: "A correlation coefficient (r) close to +1 (like 0.89) indicates a strong positive linear relationship: as one variable increases, the other tends to increase.",
        type: "theory"
      },
      {
        id: "L2Q2",
        title: "Missing Data Rescue",
        description: "A critical column 'Income' has 5% missing values (NaN). The data is normally distributed. What is the safest imputation strategy to maintain the distribution?",
        options: [
          { id: "A", text: "Drop all rows with missing values" },
          { id: "B", text: "Fill with 0" },
          { id: "C", text: "Fill with the Mean" },
          { id: "D", text: "Fill with a random string" },
        ],
        correctOptionId: "C",
        points: 10,
        explanation: "For numerical, normally distributed data, filling missing values with the Mean is a common strategy to preserve the center of the data without losing rows.",
        type: "logic"
      },
      {
        id: "L2Q3",
        title: "Regression Riddle",
        description: "You are fitting a line y = mx + c. If 'm' (slope) is negative, what happens to 'y' as 'x' increases?",
        options: [
          { id: "A", text: "y increases" },
          { id: "B", text: "y decreases" },
          { id: "C", text: "y stays constant" },
          { id: "D", text: "y becomes zero" },
        ],
        correctOptionId: "B",
        points: 10,
        explanation: "In the linear equation y = mx + c, a negative slope (m < 0) means there is an inverse relationship: as X goes up, Y goes down.",
        type: "theory"
      },
      {
        id: "L2Q4",
        title: "Grouping Logic",
        description: "We need the average salary per department. Complete the Pandas spell.",
        codeSnippet: "df._______('Department')['Salary'].mean()",
        options: [
          { id: "A", text: "sort_values" },
          { id: "B", text: "pivot" },
          { id: "C", text: "groupby" },
          { id: "D", text: "aggregate" },
        ],
        correctOptionId: "C",
        points: 10,
        explanation: "The `groupby()` method splits the data into groups based on some criteria (Department), applies a function (mean), and combines the results.",
        type: "code"
      },
      {
        id: "L2Q5",
        title: "Seaborn Syntax",
        description: "Which Seaborn function creates a chart showing the relationship between two continuous variables with a regression line drawn through them?",
        options: [
          { id: "A", text: "sns.distplot()" },
          { id: "B", text: "sns.barplot()" },
          { id: "C", text: "sns.lmplot() or sns.regplot()" },
          { id: "D", text: "sns.boxplot()" },
        ],
        correctOptionId: "C",
        points: 10,
        explanation: "sns.lmplot() (Linear Model plot) or sns.regplot() are designed to visualize a linear relationship with a regression line fit.",
        type: "visual"
      }
    ]
  },
  {
    id: 3,
    title: "Level 3: The Predictive Paradox",
    subtitle: "Advanced • Analysis & Multi-step Reasoning",
    storyline: "You have reached the Core. To stabilize the future, you must master advanced modeling, interpret complex metrics, and visualize high-dimensional data.",
    theme: "purple",
    questions: [
      {
        id: "L3Q1",
        title: "The Z-Score Anomaly",
        description: "A data point has a Z-score of +3.5. What does this strictly tell you about its position in a normal distribution?",
        options: [
          { id: "A", text: "It is an error and must be deleted." },
          { id: "B", text: "It is 3.5 standard deviations above the mean." },
          { id: "C", text: "It is 3.5 units away from the median." },
          { id: "D", text: "It is within the average range." },
        ],
        correctOptionId: "B",
        points: 10,
        explanation: "A Z-score measures exactly how many standard deviations a data point is from the mean. +3.5 is very far out, indicating an outlier.",
        type: "theory"
      },
      {
        id: "L3Q2",
        title: "Logistic Logic",
        description: "You are building a spam classifier (Yes/No). You use Logistic Regression. What is the range of output values provided by the Sigmoid function?",
        options: [
          { id: "A", text: "-infinity to +infinity" },
          { id: "B", text: "0 to 1" },
          { id: "C", text: "-1 to 1" },
          { id: "D", text: "0 to 100" },
        ],
        correctOptionId: "B",
        points: 10,
        explanation: "The Sigmoid function maps any real-valued number into a value between 0 and 1, which is interpreted as a probability for binary classification.",
        type: "logic"
      },
      {
        id: "L3Q3",
        title: "The R-Squared Mystery",
        description: "Your regression model has an R-squared (r²) of 0.95. A colleague argues this proves X causes Y. Are they correct?",
        options: [
          { id: "A", text: "Yes, 0.95 is very high, proving causation." },
          { id: "B", text: "No, correlation/fit does not imply causation." },
          { id: "C", text: "Only if the p-value is also low." },
          { id: "D", text: "Yes, but only for linear models." },
        ],
        correctOptionId: "B",
        points: 10,
        explanation: "R-squared measures how well the data fits the model (variance explained), but it never proves causality. Causality requires experimental design or domain knowledge.",
        type: "theory"
      },
      {
        id: "L3Q4",
        title: "Pivot Table Engineering",
        description: "You need a summary table: Rows='Region', Cols='Product', Values='Sales'. How do you structure this?",
        codeSnippet: "df.pivot_table(____= 'Region', ____='Product', ____='Sales')",
        options: [
          { id: "A", text: "index, columns, values" },
          { id: "B", text: "rows, cols, data" },
          { id: "C", text: "x, y, z" },
          { id: "D", text: "group, feature, target" },
        ],
        correctOptionId: "A",
        points: 10,
        explanation: "The correct arguments for pandas pivot_table are `index` (rows), `columns` (cols), and `values` (the data to aggregate).",
        type: "code"
      },
      {
        id: "L3Q5",
        title: "3D Visualization",
        description: "To visualize a relationship involving 3 continuous variables (x, y, z) in Python using Matplotlib, which toolkit do you need to import?",
        options: [
          { id: "A", text: "matplotlib.pyplot.3d" },
          { id: "B", text: "mpl_toolkits.mplot3d" },
          { id: "C", text: "seaborn.3d" },
          { id: "D", text: "numpy.dimension3" },
        ],
        correctOptionId: "B",
        points: 10,
        explanation: "The `mplot3d` toolkit is required for 3D plotting functionality in Matplotlib (e.g., `ax = fig.add_subplot(111, projection='3d')`).",
        type: "visual"
      }
    ]
  }
];