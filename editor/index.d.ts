export declare function editorTheme(codemirror: {
  EditorView: { theme(spec: Record<string, Record<string, string>>): unknown };
  HighlightStyle: { define(specs: Array<{ tag: unknown[]; color: string }>): unknown };
  syntaxHighlighting(style: unknown): unknown;
  tags: Record<string, unknown>;
}): unknown[];
