/// <reference types="vite/client" />

declare namespace JSX {
  interface IntrinsicElements {
    webview: React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        src?: string
        ref?: React.Ref<Electron.WebviewTag>
      },
      HTMLElement
    >
  }
}

declare namespace Electron {
  interface WebviewTag extends HTMLElement {
    src: string
    loadURL(url: string): void
    getURL(): string
    goBack(): void
    goForward(): void
  }
}
