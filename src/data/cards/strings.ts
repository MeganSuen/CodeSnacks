import type { Card } from './types.ts'

export const stringCards: Card[] = [
  {
    id: 'string',
    title: 'string',
    category: '字符串',
    code: 'city = "Shanghai"',
    oneLineExplanation: '被引号包住的是一段文字，Python 叫它 string（字符串）。',
    details: [
      { code: '"Shanghai"', meaning: '引号告诉 Python：里面是文字，不是变量名或命令。' },
      { code: 'city', meaning: '这个变量现在保存着城市名称。' },
      { code: 'string', meaning: '字符串可以是一个字符、一句话，也可以是一大段文本。' },
    ],
    realWorldUse: '姓名、城市、消息内容和文件名，本质上通常都是字符串。',
    keywords: ['字符串', '文本', '引号', 'string', 'str', '文字'],
  },
  {
    id: 'f-string',
    title: 'f-string',
    category: '字符串',
    code: 'name = "Mina"\nmessage = f"Hello, {name}!"',
    oneLineExplanation: '字符串前面的 f 允许把变量放进文字里，结果是 “Hello, Mina!”。',
    details: [
      { code: 'f"..."', meaning: 'f 表示花括号里的内容需要先换成真实的值。' },
      { code: '{name}', meaning: '读取 name 当前保存的文字，并插入到这个位置。' },
      { code: 'message', meaning: '最终拼好的完整字符串被保存到 message。' },
    ],
    realWorldUse: '欢迎语、订单提示和日志经常需要带上姓名、编号或金额，f-string 能把变量自然地放进文字。',
    keywords: ['格式化字符串', '插值', 'f-string', 'f字符串', '花括号'],
  },
  {
    id: 'string-methods',
    title: 'string method',
    category: '字符串',
    code: 'raw_name = "  Alex  "\nclean_name = raw_name.strip()',
    oneLineExplanation: 'strip() 会去掉字符串首尾多余的空格，并返回一个新的字符串。',
    details: [
      { code: 'raw_name.strip()', meaning: '在 raw_name 这段文字上调用 strip 这个清理方法。' },
      { code: '()', meaning: '括号表示现在就执行这个方法；这里不需要额外参数。' },
      { code: 'clean_name', meaning: '保存清理后的 "Alex"；原来的 raw_name 没有被直接修改。' },
    ],
    realWorldUse: '表单输入可能带有多余空格，保存姓名、邮箱或搜索词前通常会先清理。',
    keywords: ['字符串方法', '清理文字', '去空格', 'strip', 'method'],
  },
]
