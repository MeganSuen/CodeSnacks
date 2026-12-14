import type { Card } from './types.ts'

export const errorAndFileCards: Card[] = [
  {
    id: 'try-except',
    title: 'try / except',
    category: '错误与文件',
    code: 'user_input = "twenty"\n\ntry:\n    age = int(user_input)\nexcept ValueError:\n    age = None',
    oneLineExplanation: 'try 先尝试转换数字；失败时，except 提供备用处理办法。',
    details: [
      { code: 'try', meaning: '把可能出错的代码放在这里尝试运行。' },
      { code: 'int(user_input)', meaning: '尝试把文字转成整数；"twenty" 不能直接转换。' },
      { code: 'except ValueError', meaning: '发生 ValueError 时，把 age 设为 None，而不是让程序直接中断。' },
    ],
    realWorldUse: '处理表单输入、文件内容和接口数据时，程序需要预先考虑格式不正确的情况。',
    keywords: ['异常', '错误处理', 'try', 'except', 'valueerror', '捕获错误'],
  },
  {
    id: 'raise',
    title: 'raise',
    category: '错误与文件',
    code: 'def set_volume(level):\n    if not 0 <= level <= 100:\n        raise ValueError("Volume must be 0–100")\n    return level',
    oneLineExplanation: 'raise 会在输入不合理时主动报错，阻止错误数据继续流动。',
    details: [
      { code: '0 <= level <= 100', meaning: '检查音量是否处于允许范围。' },
      { code: 'raise', meaning: '条件不符合时立即抛出异常并停止当前函数。' },
      { code: 'ValueError(...)', meaning: '错误类型和消息会说明拿到的值为什么不合要求。' },
    ],
    realWorldUse: '金额、百分比和日期等输入超出允许范围时，明确报错比继续计算更安全。',
    keywords: ['主动报错', '抛出异常', 'raise', 'valueerror', '输入检查'],
  },
  {
    id: 'with-open',
    title: 'with open()',
    category: '错误与文件',
    code: 'with open("notes.txt", encoding="utf-8") as file:\n    text = file.read()',
    oneLineExplanation: 'with open() 打开文件供缩进代码使用，并在结束后自动关闭文件。',
    details: [
      { code: 'open("notes.txt", ...)', meaning: '打开 notes.txt；运行前这个文件必须已经存在。' },
      { code: 'as file', meaning: '把打开的文件对象暂时命名为 file。' },
      { code: 'file.read()', meaning: '读取文件的全部文字并保存到 text。' },
    ],
    realWorldUse: '读取笔记、配置和导出文件时，with 能确保文件使用完后被妥善关闭。',
    keywords: ['打开文件', '读取文件', '自动关闭', 'with', 'open', 'file read'],
  },
]
