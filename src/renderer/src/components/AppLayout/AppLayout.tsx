import { FC } from 'react'
import { LeftSide, RightSide, StyledLayout } from './AppLayout.styled'
import TitleBar from '../TitleBar/TitleBar'
import SideBar from '../SideBar/SideBar'
import Content from '../Content/Content'

const AppLayout: FC = () => {
  return (
    <>
      {/* this is just for dragging the window */}
      <header
        style={{
          position: 'absolute',
          right: '-100px',
          width: '100%',
          height: '30px',
          background: 'transparent',
          pointerEvents: 'none'
        }}
      ></header>
      <StyledLayout>
        <LeftSide>
          <TitleBar />
          <SideBar />
        </LeftSide>
        <RightSide>
          <Content />
        </RightSide>
      </StyledLayout>
    </>
  )
}

export default AppLayout
