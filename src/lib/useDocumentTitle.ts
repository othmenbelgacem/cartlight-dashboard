import { useEffect } from 'react'

/** Shows the page name in the browser tab: "Sign in | Cartlight". */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | Cartlight`
  }, [title])
}
