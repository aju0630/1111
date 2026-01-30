import type { CodeSnippet, RandomEvent } from '../types/game';

export const CODE_SNIPPETS: CodeSnippet[] = [
  // === JavaScript (JS) ===

  // 简单难度
  {
    id: 'js1',
    name: 'Add Numbers',
    challengeType: 'DEBUG',
    language: 'js',
    difficulty: 'easy',
    buggyCode: 'function add(a, b) { retrun a + b; }',
    correctCode: 'function add(a, b) { return a + b; }',
    hint: '检查函数返回语句',
    errorDescription: 'return 拼写错误'
  },
  {
    id: 'js2',
    name: 'Greet User',
    challengeType: 'POLLUTION',
    language: 'js',
    difficulty: 'easy',
    correctCode: 'function greet(name) { return `Hello, ${name}!`; }',
    pollutedCode: 'function greet(name) { return `Hello, ${name}`; }',
    pollutionLevel: 15
  },
  {
    id: 'js3',
    name: 'Calculate Area',
    challengeType: 'COMPLETE',
    language: 'js',
    difficulty: 'easy',
    initialCode: 'function calculateArea(radius) { return Math.PI * Math.pow(radius, __); }',
    completeCode: 'function calculateArea(radius) { return Math.PI * Math.pow(radius, 2); }',
    placeholders: ['2']
  },
  {
    id: 'js4',
    name: 'Sum Array',
    challengeType: 'PREDICT',
    language: 'js',
    difficulty: 'easy',
    code: 'const numbers = [1, 2, 3, 4, 5]; const sum = numbers.reduce((a, b) => a + b, 0);',
    expectedOutput: '15',
    explanation: '计算数组中所有数字的总和',
    solutionPattern: ['reduce', 'sum', '15']
  },

  // 中等难度
  {
    id: 'js5',
    name: 'Find Maximum',
    challengeType: 'DEBUG',
    language: 'js',
    difficulty: 'medium',
    buggyCode: 'function findMax(arr) { let max = arr[0]; for (let i = 0; i < arr.length; i++) { if (arr[i] > max) max = arr[i]; } retrun max; }',
    correctCode: 'function findMax(arr) { let max = arr[0]; for (let i = 0; i < arr.length; i++) { if (arr[i] > max) max = arr[i]; } return max; }',
    hint: '检查函数的返回语句',
    errorDescription: 'return 拼写错误'
  },
  {
    id: 'js6',
    name: 'Filter Odd Numbers',
    challengeType: 'POLLUTION',
    language: 'js',
    difficulty: 'medium',
    correctCode: 'const filterOddNumbers = arr => arr.filter(num => num % 2 !== 0);',
    pollutedCode: 'const filterOddNumbers = arr => arr.filter(num => num % 2 = 0);',
    pollutionLevel: 20
  },
  {
    id: 'js7',
    name: 'Map to Squares',
    challengeType: 'COMPLETE',
    language: 'js',
    difficulty: 'medium',
    initialCode: 'const squares = numbers.map(num => __ * __);',
    completeCode: 'const squares = numbers.map(num => num * num);',
    placeholders: ['num', 'num']
  },
  {
    id: 'js8',
    name: 'Fibonacci',
    challengeType: 'PREDICT',
    language: 'js',
    difficulty: 'medium',
    code: 'function fibonacci(n) { if (n <= 1) return n; return fibonacci(n - 1) + fibonacci(n - 2); }',
    expectedOutput: '55',
    explanation: '计算第10个斐波那契数'
  },

  // 困难难度
  {
    id: 'js9',
    name: 'Quick Sort',
    challengeType: 'DEBUG',
    language: 'js',
    difficulty: 'hard',
    buggyCode: 'function quickSort(arr) { if (arr.length <= 1) return arr; const pivot = arr[0]; const left = arr.slice(1).filter(x => x < pivot); const right = arr.slice(1).filter(x => x > pivot); return [...quickSort(left), pivot, ...quickSort(right)]; }',
    correctCode: 'function quickSort(arr) { if (arr.length <= 1) return arr; const pivot = arr[0]; const left = arr.slice(1).filter(x => x < pivot); const right = arr.slice(1).filter(x => x >= pivot); return [...quickSort(left), pivot, ...quickSort(right)]; }',
    hint: '检查数组分区条件',
    errorDescription: '缺少等于条件'
  },
  {
    id: 'js10',
    name: 'Deep Clone',
    challengeType: 'POLLUTION',
    language: 'js',
    difficulty: 'hard',
    correctCode: 'const deepClone = obj => JSON.parse(JSON.stringify(obj));',
    pollutedCode: 'const deepClone = obj => JSON.parse(JSON.stringify(obj)',
    pollutionLevel: 25
  },

  // === Python (PY) ===

  // 简单难度
  {
    id: 'py1',
    name: 'Calculate Average',
    challengeType: 'DEBUG',
    language: 'py',
    difficulty: 'easy',
    buggyCode: 'def calculate_avg(lst): return sum(lst)/len(lst',
    correctCode: 'def calculate_avg(lst): return sum(lst)/len(lst)',
    hint: '检查函数定义的语法',
    errorDescription: '缺少括号'
  },
  {
    id: 'py2',
    name: 'Check Even',
    challengeType: 'POLLUTION',
    language: 'py',
    difficulty: 'easy',
    correctCode: 'def is_even(n): return n % 2 == 0',
    pollutedCode: 'def is_even(n): return n % 2 = 0',
    pollutionLevel: 15
  },
  {
    id: 'py3',
    name: 'Count Vowels',
    challengeType: 'COMPLETE',
    language: 'py',
    difficulty: 'easy',
    initialCode: 'def count_vowels(text): vowels = "aeiou"; count = 0; for char in text.lower(): if char in vowels: count += __; return count',
    completeCode: 'def count_vowels(text): vowels = "aeiou"; count = 0; for char in text.lower(): if char in vowels: count += 1; return count',
    placeholders: ['1']
  },
  {
    id: 'py4',
    name: 'Factorial',
    challengeType: 'PREDICT',
    language: 'py',
    difficulty: 'easy',
    code: 'def factorial(n): if n == 0: return 1; return n * factorial(n-1)',
    expectedOutput: '120',
    explanation: '计算 5 的阶乘'
  },

  // 中等难度
  {
    id: 'py5',
    name: 'Binary Search',
    challengeType: 'DEBUG',
    language: 'py',
    difficulty: 'medium',
    buggyCode: 'def binary_search(arr, target): left, right = 0, len(arr)-1; while left <= right: mid = (left + right) // 2; if arr[mid] == target: return mid; elif arr[mid] < target: left = mid - 1; else: right = mid + 1; return -1',
    correctCode: 'def binary_search(arr, target): left, right = 0, len(arr)-1; while left <= right: mid = (left + right) // 2; if arr[mid] == target: return mid; elif arr[mid] < target: left = mid + 1; else: right = mid - 1; return -1',
    hint: '检查左右指针移动逻辑',
    errorDescription: '指针移动方向错误'
  },
  {
    id: 'py6',
    name: 'Merge Sort',
    challengeType: 'PREDICT',
    language: 'py',
    difficulty: 'hard',
    code: 'def merge_sort(arr): if len(arr) <= 1: return arr; mid = len(arr) // 2; left = merge_sort(arr[:mid]); right = merge_sort(arr[mid:]); return merge(left, right)',
    expectedOutput: '[1, 2, 3, 4, 5]',
    explanation: '对数组 [3, 1, 4, 1, 5, 9, 2, 6] 进行排序'
  },

  // === C ===

  // 简单难度
  {
    id: 'c1',
    name: 'Hello World',
    challengeType: 'DEBUG',
    language: 'c',
    difficulty: 'easy',
    buggyCode: 'int main() { printf("Hello, World") return 0; }',
    correctCode: 'int main() { printf("Hello, World\\n"); return 0; }',
    hint: '检查函数语句的语法',
    errorDescription: '缺少分号和换行符'
  },
  {
    id: 'c2',
    name: 'Sum Two Numbers',
    challengeType: 'POLLUTION',
    language: 'c',
    difficulty: 'easy',
    correctCode: 'int sum(int a, int b) { return a + b; }',
    pollutedCode: 'int sum(int a, int b) { return a - b; }',
    pollutionLevel: 10
  }
];

export const RANDOM_EVENTS: RandomEvent[] = [
  {
    title: '代码审查',
    description: '你的代码正在接受严格的审查，发现了几个潜在的 Bug。',
    choices: [
      {
        text: '立即修复所有问题',
        effect: { sanity: -10, score: 20 }
      },
      {
        text: '暂时忽略，之后再处理',
        effect: { sanity: 5, score: -5, penalty: -10 }
      },
      {
        text: '与同事讨论最佳方案',
        effect: { sanity: 10, score: 10 }
      }
    ]
  },
  {
    title: '紧急修复',
    description: '生产环境出现严重问题，需要立即修复。',
    choices: [
      {
        text: '放下手中工作，立即修复',
        effect: { sanity: -15, score: 30, timeBonus: -30 }
      },
      {
        text: '委托给其他团队成员',
        effect: { sanity: 5, score: 0, penalty: -15 }
      },
      {
        text: '评估问题严重程度再决定',
        effect: { sanity: 0, score: 5 }
      }
    ]
  },
  {
    title: '技术分享',
    description: '团队组织技术分享会，你被邀请分享你的专业知识。',
    choices: [
      {
        text: '积极参与并准备分享',
        effect: { sanity: 10, score: 15 }
      },
      {
        text: '只参加，不分享',
        effect: { sanity: 5, score: 0 }
      },
      {
        text: '找借口不参加',
        effect: { sanity: -5, score: -10 }
      }
    ]
  },
  {
    title: '需求变更',
    description: '客户突然要求变更核心功能，你的代码可能需要重构。',
    choices: [
      {
        text: '立即开始重构',
        effect: { sanity: -20, score: 25 }
      },
      {
        text: '与客户沟通变更影响',
        effect: { sanity: 5, score: 5 }
      },
      {
        text: '拒绝变更，维持现状',
        effect: { sanity: 10, score: -15, penalty: -20 }
      }
    ]
  },
  {
    title: '学习新技术',
    description: '团队正在考虑引入新的技术栈，你有机会学习新技能。',
    choices: [
      {
        text: '主动学习新技术',
        effect: { sanity: 15, score: 20, timeBonus: -60 }
      },
      {
        text: '观望，等稳定后再学',
        effect: { sanity: 5, score: 5 }
      },
      {
        text: '拒绝学习，坚持使用现有技术',
        effect: { sanity: -5, score: 0 }
      }
    ]
  },
  {
    title: '项目延期',
    description: '项目进度落后，团队需要加班赶工。',
    choices: [
      {
        text: '主动加班，确保项目按时完成',
        effect: { sanity: -15, score: 30 }
      },
      {
        text: '按正常时间工作，接受延期',
        effect: { sanity: 10, score: -10 }
      },
      {
        text: '申请资源，增加团队成员',
        effect: { sanity: 5, score: 0 }
      }
    ]
  },
  {
    title: '技术债务',
    description: '你的代码中有大量技术债务需要偿还。',
    choices: [
      {
        text: '制定计划，逐步偿还债务',
        effect: { sanity: 10, score: 15 }
      },
      {
        text: '忽略债务，继续开发新功能',
        effect: { sanity: 5, score: -10 }
      },
      {
        text: '请求重构时间',
        effect: { sanity: -5, score: 20 }
      }
    ]
  },
  {
    title: '团队协作',
    description: '团队协作出现问题，影响项目进展。',
    choices: [
      {
        text: '主动沟通，解决问题',
        effect: { sanity: 15, score: 20 }
      },
      {
        text: '保持沉默，做好自己的工作',
        effect: { sanity: 5, score: 5 }
      },
      {
        text: '上报给上级，让他们处理',
        effect: { sanity: -5, score: 0 }
      }
    ]
  }
];
