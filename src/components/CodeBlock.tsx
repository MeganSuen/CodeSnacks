import { Highlight, themes } from 'prism-react-renderer'

interface CodeBlockProps {
  code: string
}

export function CodeBlock({ code }: CodeBlockProps) {
  return (
    <Highlight code={code} language="python" theme={themes.nightOwlLight}>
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

