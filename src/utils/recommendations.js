// Smart recommendation engine — deterministic, no API needed
// Analyzes user's solved problems to recommend what to practice next

const LEETCODE_PROBLEMS = {
  'Arrays': [
    { name: 'Two Sum', difficulty: 'Easy', url: 'https://leetcode.com/problems/two-sum/' },
    { name: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
    { name: 'Contains Duplicate', difficulty: 'Easy', url: 'https://leetcode.com/problems/contains-duplicate/' },
    { name: 'Product of Array Except Self', difficulty: 'Medium', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
    { name: 'Maximum Subarray', difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-subarray/' },
    { name: 'Container With Most Water', difficulty: 'Medium', url: 'https://leetcode.com/problems/container-with-most-water/' },
    { name: 'Trapping Rain Water', difficulty: 'Hard', url: 'https://leetcode.com/problems/trapping-rain-water/' },
    { name: 'First Missing Positive', difficulty: 'Hard', url: 'https://leetcode.com/problems/first-missing-positive/' },
  ],
  'Linked List': [
    { name: 'Reverse Linked List', difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-linked-list/' },
    { name: 'Merge Two Sorted Lists', difficulty: 'Easy', url: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
    { name: 'Add Two Numbers', difficulty: 'Medium', url: 'https://leetcode.com/problems/add-two-numbers/' },
    { name: 'Reorder List', difficulty: 'Medium', url: 'https://leetcode.com/problems/reorder-list/' },
    { name: 'Merge k Sorted Lists', difficulty: 'Hard', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
  ],
  'Trees': [
    { name: 'Invert Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/invert-binary-tree/' },
    { name: 'Maximum Depth of Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
    { name: 'Binary Tree Level Order Traversal', difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
    { name: 'Validate Binary Search Tree', difficulty: 'Medium', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
    { name: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
  ],
  'Dynamic Programming': [
    { name: 'Climbing Stairs', difficulty: 'Easy', url: 'https://leetcode.com/problems/climbing-stairs/' },
    { name: 'House Robber', difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber/' },
    { name: 'Coin Change', difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change/' },
    { name: 'Longest Increasing Subsequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
    { name: 'Edit Distance', difficulty: 'Hard', url: 'https://leetcode.com/problems/edit-distance/' },
    { name: 'Regular Expression Matching', difficulty: 'Hard', url: 'https://leetcode.com/problems/regular-expression-matching/' },
  ],
  'Graphs': [
    { name: 'Number of Islands', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-islands/' },
    { name: 'Clone Graph', difficulty: 'Medium', url: 'https://leetcode.com/problems/clone-graph/' },
    { name: 'Course Schedule', difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule/' },
    { name: 'Pacific Atlantic Water Flow', difficulty: 'Medium', url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/' },
    { name: 'Word Ladder', difficulty: 'Hard', url: 'https://leetcode.com/problems/word-ladder/' },
    { name: 'Alien Dictionary', difficulty: 'Hard', url: 'https://leetcode.com/problems/alien-dictionary/' },
  ],
  'Strings': [
    { name: 'Valid Anagram', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-anagram/' },
    { name: 'Valid Palindrome', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-palindrome/' },
    { name: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
    { name: 'Group Anagrams', difficulty: 'Medium', url: 'https://leetcode.com/problems/group-anagrams/' },
    { name: 'Minimum Window Substring', difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-window-substring/' },
  ],
  'Binary Search': [
    { name: 'Binary Search', difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-search/' },
    { name: 'Search in Rotated Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
    { name: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
    { name: 'Median of Two Sorted Arrays', difficulty: 'Hard', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' },
  ],
  'Stack': [
    { name: 'Valid Parentheses', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-parentheses/' },
    { name: 'Min Stack', difficulty: 'Medium', url: 'https://leetcode.com/problems/min-stack/' },
    { name: 'Daily Temperatures', difficulty: 'Medium', url: 'https://leetcode.com/problems/daily-temperatures/' },
    { name: 'Largest Rectangle in Histogram', difficulty: 'Hard', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' },
  ],
  'Heap': [
    { name: 'Kth Largest Element in a Stream', difficulty: 'Easy', url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/' },
    { name: 'Top K Frequent Elements', difficulty: 'Medium', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
    { name: 'Find Median from Data Stream', difficulty: 'Hard', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
  ],
  'Backtracking': [
    { name: 'Subsets', difficulty: 'Medium', url: 'https://leetcode.com/problems/subsets/' },
    { name: 'Combination Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/combination-sum/' },
    { name: 'Permutations', difficulty: 'Medium', url: 'https://leetcode.com/problems/permutations/' },
    { name: 'N-Queens', difficulty: 'Hard', url: 'https://leetcode.com/problems/n-queens/' },
    { name: 'Word Search', difficulty: 'Medium', url: 'https://leetcode.com/problems/word-search/' },
  ],
  'Sliding Window': [
    { name: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
    { name: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
    { name: 'Minimum Window Substring', difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-window-substring/' },
  ],
  'Two Pointers': [
    { name: '3Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/3sum/' },
    { name: 'Two Sum II', difficulty: 'Medium', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
    { name: 'Trapping Rain Water', difficulty: 'Hard', url: 'https://leetcode.com/problems/trapping-rain-water/' },
  ],
};

const ALL_TOPICS = Object.keys(LEETCODE_PROBLEMS);

/**
 * Analyze user's topic strengths and weaknesses
 */
export const analyzeTopics = (problems) => {
  const topicCounts = {};
  problems.forEach(p => {
    const topic = p.topic || 'Uncategorized';
    topicCounts[topic] = (topicCounts[topic] || 0) + 1;
  });

  const sorted = Object.entries(topicCounts).sort((a, b) => b[1] - a[1]);
  const mostPracticed = sorted[0] ? { name: sorted[0][0], count: sorted[0][1] } : null;
  const weakest = sorted.length > 1 ? { name: sorted[sorted.length - 1][0], count: sorted[sorted.length - 1][1] } : null;

  // Find topics user hasn't practiced at all
  const practicedTopics = new Set(Object.keys(topicCounts));
  const untouched = ALL_TOPICS.filter(t => !practicedTopics.has(t));

  return { topicCounts, mostPracticed, weakest, untouched, sorted };
};

/**
 * Get smart recommendations based on user's weak areas
 */
export const getRecommendations = (problems, count = 5) => {
  const solvedNames = new Set(problems.map(p => p.name.toLowerCase()));
  const { sorted, untouched } = analyzeTopics(problems);
  
  const recommendations = [];
  
  // Priority 1: Untouched topics
  for (const topic of untouched) {
    const pool = LEETCODE_PROBLEMS[topic] || [];
    for (const problem of pool) {
      if (!solvedNames.has(problem.name.toLowerCase()) && recommendations.length < count) {
        recommendations.push({ ...problem, topic, reason: `New topic: ${topic}` });
      }
    }
    if (recommendations.length >= count) break;
  }

  // Priority 2: Weak topics (least practiced)
  if (recommendations.length < count) {
    const weakTopics = sorted.slice().reverse();
    for (const [topic] of weakTopics) {
      const pool = LEETCODE_PROBLEMS[topic] || [];
      for (const problem of pool) {
        if (!solvedNames.has(problem.name.toLowerCase()) && recommendations.length < count) {
          recommendations.push({ ...problem, topic, reason: `Strengthen: ${topic}` });
        }
      }
      if (recommendations.length >= count) break;
    }
  }

  // Priority 3: Random unsolved problems from any topic
  if (recommendations.length < count) {
    for (const [topic, pool] of Object.entries(LEETCODE_PROBLEMS)) {
      for (const problem of pool) {
        if (!solvedNames.has(problem.name.toLowerCase()) && recommendations.length < count) {
          if (!recommendations.some(r => r.name === problem.name)) {
            recommendations.push({ ...problem, topic, reason: 'Expand your skills' });
          }
        }
      }
    }
  }

  return recommendations.slice(0, count);
};

/**
 * Get daily challenge — deterministic based on date
 */
export const getDailyChallenge = (problems) => {
  const solvedNames = new Set(problems.map(p => p.name.toLowerCase()));
  const allProblems = [];
  
  for (const [topic, pool] of Object.entries(LEETCODE_PROBLEMS)) {
    pool.forEach(p => allProblems.push({ ...p, topic }));
  }

  const unsolved = allProblems.filter(p => !solvedNames.has(p.name.toLowerCase()));
  
  if (unsolved.length === 0) {
    // All solved — return random for review
    const today = new Date();
    const idx = (today.getDate() + today.getMonth() * 31) % allProblems.length;
    return { ...allProblems[idx], reason: 'Review challenge' };
  }

  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  const idx = dayOfYear % unsolved.length;
  return { ...unsolved[idx], reason: 'Daily challenge' };
};
