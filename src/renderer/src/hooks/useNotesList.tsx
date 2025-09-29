import { notesAtom, selectedNoteIndexAtom } from '@renderer/store'
import { useAtom, useAtomValue } from 'jotai'

export const useNotesList = ({
  onSelect
}: {
  onSelect?: () => void
}): {
  notes: typeof notesAtom extends import('jotai').Atom<infer T> ? T : never
  selectedNoteIndex: number | null
  handleNoteSelect: (index: number) => () => Promise<void>
} => {
  const notes = useAtomValue(notesAtom)

  const [selectedNoteIndex, setSelectedNoteIndex] = useAtom(selectedNoteIndexAtom)

  const handleNoteSelect =
    (index: number): (() => Promise<void>) =>
    async () => {
      setSelectedNoteIndex(index)

      if (onSelect) onSelect()
    }

  return {
    notes,
    selectedNoteIndex,
    handleNoteSelect
  }
}
