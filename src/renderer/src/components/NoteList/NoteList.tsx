import { notesMock } from '@/store/mocks'
import { FC } from 'react'
import {
  NoteListContainer,
  NoteListItem,
  NoteListItemDate,
  NoteListItemTitle
} from './NoteList.styled'
import { formatDateFromMs } from '@renderer/utils'
import { useNotesList } from '@renderer/hooks/useNotesList'

const NoteList: FC = () => {
  const { notes, selectedNoteIndex, handleNoteSelect } = useNotesList({})

  if (!notes) return null

  return (
    <NoteListContainer>
      {notes.length > 0 ? (
        notes.map((note, index) => (
          <NoteListItem
            key={index}
            isActive={selectedNoteIndex === index}
            onClick={handleNoteSelect(index)}
          >
            <NoteListItemTitle>{note.title}</NoteListItemTitle>
            <NoteListItemDate>{formatDateFromMs(note.lastEditTime)}</NoteListItemDate>
          </NoteListItem>
        ))
      ) : (
        <NoteListItemTitle>No Notes Yet!</NoteListItemTitle>
      )}
    </NoteListContainer>
  )
}

export default NoteList
