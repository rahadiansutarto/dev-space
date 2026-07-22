import { Card } from '../Card'
import { notes } from '../../system/space'

export function NotesCard({ index }: { index: number }) {
  return (
    <Card index={index} label="Quick notes" right="next ideas" className="notes-card">
      <div className="note-list">
        {notes.map(note => (
          <div className="note-item" key={note}>
            {note}
          </div>
        ))}
      </div>
    </Card>
  )
}
