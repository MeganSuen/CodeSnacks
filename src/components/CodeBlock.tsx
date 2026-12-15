import { Highlight, type PrismTheme } from 'prism-react-renderer'

const codeTheme: PrismTheme = {
  plain: {
    color: '#fff5d6',
    backgroundColor: 'transparent',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: { color: '#a9a298', fontStyle: 'italic' },
    },
    {
      types: ['punctuation'],
      style: { color: '#ffe2a3' },
    },
    {
      types: ['property', 'tag', 'boolean', 'number', 'constant', 'symbol'],
      style: { color: '#ff9958' },
    },
    {
      types: ['selector', 'attr-name', 'string', 'char', 'builtin', 'inserted'],
      style: { color: '#ffd36b' },
    },
    {
      types: ['operator', 'entity', 'url', 'variable'],
      style: { color: '#fff0c7' },
    },
    {
      types: ['atrule', 'attr-value', 'keyword'],
      style: { color: '#ff6b22' },
    },
    {
      types: ['function', 'class-name'],
      style: { color: '#ffe7a1' },
    },
    {
      types: ['regex', 'important'],
      style: { color: '#ffae70' },
    },
  ],
}

interface CodeBlockProps {
  code: string
}

export function CodeBlock({ code }: CodeBlockProps) {
  return (
    <Highlight code={code} language="python" theme={codeTheme}>
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <pre className={`${className} code-block`} style={{ ...style, background: 'transparent' }}>
          <code>
            {tokens.map((line, lineIndex) => (
              <span {...getLineProps({ line })} className="code-line" key={lineIndex}>
                {line.map((token, tokenIndex) => (
                  <span {...getTokenProps({ token })} key={tokenIndex} />
                ))}
                {lineIndex < tokens.length - 1 ? '\n' : null}
              </span>
            ))}
          </code>
        </pre>
      )}
    </Highlight>
  )
}

