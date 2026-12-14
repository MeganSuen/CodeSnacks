import type { Card } from './types.ts'

export const moduleAndObjectCards: Card[] = [
  {
    id: 'import',
    title: 'import',
    category: '模块与对象',
    code: 'import math\n\nrounded_up = math.ceil(4.2)',
    oneLineExplanation: 'import 把现成工具加载进来；math.ceil() 会把 4.2 向上取整为 5。',
    details: [
      { code: 'import math', meaning: '加载 Python 自带的 math 模块。' },
      { code: 'math.ceil', meaning: '通过模块名找到 ceil 这个向上取整函数。' },
      { code: 'rounded_up', meaning: '保存计算结果 5。' },
    ],
    realWorldUse: '项目会通过 import 使用标准库、第三方包或自己项目中的其他模块。',
    keywords: ['导入', '模块', 'import', 'math', '标准库'],
  },
  {
    id: 'from-import',
    title: 'from ... import ...',
    category: '模块与对象',
    code: 'from pathlib import Path\n\nphoto = Path("holiday.jpg")\nsuffix = photo.suffix',
    oneLineExplanation: '这行只从 pathlib 模块拿出 Path，后面可以直接使用它。',
    details: [
      { code: 'pathlib', meaning: 'Python 自带的文件路径工具模块。' },
      { code: 'Path', meaning: '从模块中单独导入的类。' },
      { code: 'photo.suffix', meaning: '读取路径的扩展名 ".jpg"；文件不必真实存在。' },
    ],
    realWorldUse: '只需要模块中的少量工具时，from ... import ... 能让后面的调用更简洁。',
    keywords: ['从模块导入', 'from import', 'pathlib', 'path', '模块'],
  },
  {
    id: 'attribute-method',
    title: 'obj.attribute / obj.method()',
    category: '模块与对象',
    code: 'from datetime import date\n\nday = date(2026, 5, 1)\nyear = day.year\ntext = day.isoformat()',
    oneLineExplanation: '点号表示去对象里面找东西：year 是数据属性，isoformat() 是可以执行的方法。',
    details: [
      { code: 'day.year', meaning: '从 day 对象读取 year 属性，得到 2026。' },
      { code: 'day.isoformat()', meaning: '调用 day 对象的方法，得到字符串 "2026-05-01"。' },
      { code: '()', meaning: '括号表示调用功能；没有括号时通常是在读取属性。' },
    ],
    realWorldUse: '阅读对象代码时，可以先看点号左边是谁，再判断右边是在取数据还是执行动作。',
    keywords: ['对象', '属性', '方法', '点号', 'object', 'attribute', 'method', '.'],
  },
]
