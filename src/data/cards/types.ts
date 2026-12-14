export const categories = [
  '基础语法',
  '字符串',
  '数据结构',
  '控制流程',
  '函数',
  '错误与文件',
  '模块与对象',
] as const

export type Category = (typeof categories)[number]

export interface CardDetail {
  code: string
  meaning: string
}

export interface Card {
  id: string
  title: string
  category: Category
  code: string
  oneLineExplanation: string
  details: CardDetail[]
  realWorldUse: string
  keywords: string[]
}
