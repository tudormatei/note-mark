import styled from '@emotion/styled'

export const NoteListContainer = styled.ul`
  padding: 8px;
  list-style: none;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-direction: column;
  width: 100%;
  gap: 10px;
  height: 100%;
  overflow: auto;
`

type NoteListItemProps = {
  isActive?: boolean
}

export const NoteListItem = styled.li<NoteListItemProps>`
  width: 100%;
  cursor: pointer;
  padding-left: 10px;
  padding-right: 10px;
  padding-top: 12px;
  padding-bottom: 12px;
  border-radius: 6px;
  transition: background-color 0.075s ease;
  transition-duration: 75ms;
  background-color: ${({ isActive }) => (isActive ? 'rgba(148, 163, 184, 0.75)' : 'transparent')};

  &:hover {
    background-color: rgba(107, 114, 128, 0.75);
  }

  &:active {
    background-color: rgba(148, 163, 184, 0.75);
  }
`

export const NoteListItemTitle = styled.h3`
  margin-bottom: 4px;
  font-weight: 700;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`

export const NoteListItemDate = styled.span`
  display: inline-block;
  width: 100%;
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 300;
  text-align: left;
`
