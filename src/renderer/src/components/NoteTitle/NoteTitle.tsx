import { FC } from 'react'
import { StyledNoteTitle } from './NoteTitle.styled'
import { useAtomValue } from 'jotai'
import { selectedNoteAtom } from '@renderer/store'

const NoteTitle: FC = () => {
  const selectedNote = useAtomValue(selectedNoteAtom)

  if (!selectedNote) return null

  return <StyledNoteTitle>{selectedNote.title}</StyledNoteTitle>
}

export default NoteTitle
