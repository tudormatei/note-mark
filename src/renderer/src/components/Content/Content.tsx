import {
  codeBlockPlugin,
  headingsPlugin,
  linkPlugin,
  listsPlugin,
  markdownShortcutPlugin,
  MDXEditor,
  quotePlugin
} from '@mdxeditor/editor'
import { FC } from 'react'
import './MarkdownStyle.css'
import NoteTitle from '../NoteTitle/NoteTitle'
import { useMarkdownEditor } from '@renderer/hooks/useMarkdownEditor'

const Content: FC = () => {
  const { editorRef, selectedNote, handleAutoSaving, handleBlur } = useMarkdownEditor()

  if (!selectedNote) return null

  return (
    <>
      <NoteTitle />
      <MDXEditor
        ref={editorRef}
        onChange={handleAutoSaving}
        onBlur={handleBlur}
        key={selectedNote.title}
        markdown={selectedNote.content}
        placeholder={null}
        plugins={[
          headingsPlugin(),
          listsPlugin(),
          quotePlugin(),
          markdownShortcutPlugin(),
          codeBlockPlugin(),
          linkPlugin()
        ]}
        contentEditableClassName="text-field"
      />
    </>
  )
}

export default Content
