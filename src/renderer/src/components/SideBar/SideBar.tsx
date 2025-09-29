import { FC } from 'react'
import { ActionRow, SideBarContainer } from './SideBar.styled'
import IconButton from '../IconButton/IconButton'
import { FaRegTrashCan } from 'react-icons/fa6'
import { VscNewFile } from 'react-icons/vsc'
import NoteList from '../NoteList/NoteList'
import { useSetAtom } from 'jotai'
import { createEmptyNoteAtom, deleteNoteAtom } from '@renderer/store'

const SideBar: FC = () => {
  const createEmptyNote = useSetAtom(createEmptyNoteAtom)
  const deleteNote = useSetAtom(deleteNoteAtom)

  const handleCreation = async () => {
    await createEmptyNote()
  }

  const handleDeletion = async () => {
    await deleteNote()
  }

  return (
    <SideBarContainer>
      <ActionRow>
        <IconButton onClick={handleCreation}>
          <VscNewFile />
        </IconButton>
        <IconButton onClick={handleDeletion}>
          <FaRegTrashCan />
        </IconButton>
      </ActionRow>
      <NoteList />
    </SideBarContainer>
  )
}

export default SideBar
