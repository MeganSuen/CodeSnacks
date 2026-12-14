import type { Card } from './types.ts'

export const basicCards: Card[] = [
  {
    id: 'variable-assignment',
    title: '变量与 =',
    category: '基础语法',
    code: 'total_price = 48',
    oneLineExplanation: '这行把数字 48 保存到 total_price 这个名字里，后面可以继续使用。',
    details: [
      { code: 'total_price', meaning: '变量名，像给一份数据贴上容易理解的标签。' },
      { code: '=', meaning: '赋值符号：把右边的值交给左边的变量，不是数学里的“等于”。' },
      { code: '48', meaning: '这次被保存的具体数值。' },
    ],
    realWorldUse: '购物车会把计算后的金额保存成 total_price，之后可以用它显示价格或判断是否免运费。',
    keywords: ['变量', '赋值', 'assignment', '=', '等号', '保存数据'],
  },
  {
    id: 'numbers',
    title: 'int / float',
    category: '基础语法',
    code: 'item_count = 3\naverage_score = 92.5',
    oneLineExplanation: '3 是整数 int，92.5 是带小数的 float；它们都可以参与计算。',
    details: [
      { code: '3', meaning: 'int（整数），适合数量、年龄和次数等完整数字。' },
      { code: '92.5', meaning: 'float（浮点数），适合平均值、价格和比例等小数。' },
      { code: 'item_count', meaning: '变量名说明这个整数代表物品数量。' },
    ],
    realWorldUse: '订单数量通常是 int，评分、距离和平均用时经常用 float 保存。',
    keywords: ['数字', '整数', '小数', 'int', 'float', 'number'],
  },
  {
    id: 'boolean',
    title: 'bool',
    category: '基础语法',
    code: 'is_open = True\nhas_discount = False',
    oneLineExplanation: 'bool 只有 True 和 False，适合表示“是或否”“开启或关闭”。',
    details: [
      { code: 'True', meaning: '代表条件成立或功能开启，首字母必须大写。' },
      { code: 'False', meaning: '代表条件不成立或功能关闭，首字母也必须大写。' },
      { code: 'is_open', meaning: '以 is、has 开头的变量名常用来表达布尔状态。' },
    ],
    realWorldUse: '商店是否营业、用户是否登录、商品是否有折扣，都可以用 bool 表示。',
    keywords: ['布尔', '真假', 'bool', 'true', 'false', '开关'],
  },
  {
    id: 'none',
    title: 'None',
    category: '基础语法',
    code: 'delivery_time = None',
    oneLineExplanation: 'None 表示这里目前没有值，例如订单还没有预计送达时间。',
    details: [
      { code: 'None', meaning: '专门表示“没有值”；它不是 0，也不是空字符串。' },
      { code: 'delivery_time', meaning: '变量已经存在，但暂时没有可用的时间数据。' },
      { code: 'is None', meaning: '实际代码通常用 is None 检查一个值是否缺失。' },
    ],
    realWorldUse: '资料尚未填写、搜索没有结果或任务还没完成时，程序常用 None 表示暂时没有数据。',
    keywords: ['空值', '没有值', 'none', 'null', 'is none', '缺失数据'],
  },
  {
    id: 'len',
    title: 'len()',
    category: '基础语法',
    code: 'tasks = ["回邮件", "订车票"]\ntask_count = len(tasks)',
    oneLineExplanation: 'len() 会数出列表里有多少项，所以 task_count 得到 2。',
    details: [
      { code: 'len(...)', meaning: 'Python 内置的计数功能，也可以计算字符串、tuple 和 dict 的长度。' },
      { code: 'tasks', meaning: '交给 len 的输入，这个列表目前包含两项。' },
      { code: 'task_count', meaning: '保存计算结果 2，后面的显示或判断可以继续使用。' },
    ],
    realWorldUse: '待办应用可以用 len(tasks) 显示剩余任务数量，购物车也能用它统计商品种类。',
    keywords: ['长度', '数量', '计数', 'len', 'length', 'count'],
  },
]
