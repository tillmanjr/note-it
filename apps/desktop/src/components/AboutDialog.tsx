import { useEffect, useState } from 'react'
import type { Id, LibraryStats, NoteStore, Notebook } from '@tdjr/core'
import { Logo } from './Logo'
import { Tooltip } from './Tooltip'

declare const __APP_VERSION__: string

/** 1536 → "1.5 KB". */
export function formatBytes(n: number): string {
  const units = ['bytes', 'KB', 'MB', 'GB']
  let i = 0
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024
    i++
  }
  return i === 0 ? `${n} bytes` : `${n.toFixed(n < 10 ? 1 : 0)} ${units[i]}`
}

// ⚙ → About: version, what's in the library, the space it takes here, and imported notes that need a look.
export function AboutDialog({
  store,
  notebooks,
  onOpen,
  onClose,
}: {
  store: NoteStore
  notebooks: Notebook[]
  onOpen: (id: Id) => void
  onClose: () => void
}) {
  const [stats, setStats] = useState<LibraryStats | null>(null)
  const [error, setError] = useState<string | null>(null)

  const [resolving, setResolving] = useState<Id | null>(null)
  const fail = (e: unknown) => setError(e instanceof Error ? e.message : String(e))
  const refresh = () => store.libraryStats().then(setStats, fail)

  useEffect(() => {
    void refresh()
  }, [store])

  const resolve = async (id: Id) => {
    setResolving(id)
    try {
      await store.removeMissingAttachmentMarkers(id)
      await refresh()
    } catch (e) {
      fail(e)
    } finally {
      setResolving(null)
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const notebookName = (id: Id) => notebooks.find((n) => n.id === id)?.name ?? ''
  const rows: [string, string][] = stats
    ? [
        ['Notes', stats.notes.toLocaleString() + (stats.trashed ? ` (+ ${stats.trashed.toLocaleString()} in Trash)` : '')],
        ['Notebooks', stats.notebooks.toLocaleString()],
        ['Tags', stats.tags.toLocaleString()],
        ['Attachments', `${stats.attachments.toLocaleString()} · ${formatBytes(stats.attachmentBytes)}`],
        ['Database', formatBytes(stats.databaseBytes)],
        ['Storage on this device', formatBytes(stats.databaseBytes + stats.attachmentBytes)],
      ]
    : []

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="dialog about-dialog" role="dialog" aria-label="About" onMouseDown={(e) => e.stopPropagation()}>
        <header>
          <h2>About</h2>
          <button className="close" title="Close" onClick={onClose}>
            ×
          </button>
        </header>
        <div className="about-body">
          <div className="about-app">
            <Logo size={40} />
            <div>
              <div className="about-name">Notes</div>
              <div className="about-version">Version {__APP_VERSION__}</div>
            </div>
          </div>
          {error && <p className="error">{error}</p>}
          {!stats && !error && <p className="hint">Counting…</p>}
          {stats && (
            <>
              <table className="about-stats">
                <tbody>
                  {rows.map(([label, value]) => (
                    <tr key={label}>
                      <th>{label}</th>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <h3>Import issues</h3>
              {stats.missingAttachments.length === 0 ? (
                <p className="hint">No notes are missing an attachment from an Evernote import.</p>
              ) : (
                <>
                  <p className="hint">
                    {stats.missingAttachments.length === 1 ? '1 note is' : `${stats.missingAttachments.length} notes are`} missing an
                    attachment that Evernote left out of its export. Each shows “⚠ Attachment missing” where it was. Click a note
                    to open it. Once you’ve fixed it, or decided to leave it, Resolve removes the ⚠ line; deleting that line in
                    the note does the same.
                  </p>
                  <ul className="about-issues">
                    {stats.missingAttachments.map((n) => (
                      <li key={n.id}>
                        <button className="issue-open" onClick={() => onOpen(n.id)}>
                          <span className="issue-title">{n.title || 'Untitled'}</span>
                          <span className="issue-notebook">{notebookName(n.notebookId)}</span>
                        </button>
                        <Tooltip tip="Remove the ⚠ line from this note" align="end">
                          <button className="issue-resolve" disabled={resolving !== null} onClick={() => void resolve(n.id)}>
                            {resolving === n.id ? 'Resolving…' : 'Resolve'}
                          </button>
                        </Tooltip>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
