import { Highlight, themes } from "prism-react-renderer";

type CodeViewerProps = {
  codeBlock: string;
  language: string;
};

function CodeViewer({ codeBlock, language }: CodeViewerProps) {
  return (
    <div className="mockup-code pb-0 my-4">
      <code>
        <Highlight theme={themes.vsDark} code={codeBlock} language={language}>
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre
              style={style}
              className=" px-4 py-2 font-jetbrains-mono overflow-auto"
            >
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })}>
                  <span className="mr-8">{i + 1}</span>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      </code>
    </div>
  );
}

export default CodeViewer;
