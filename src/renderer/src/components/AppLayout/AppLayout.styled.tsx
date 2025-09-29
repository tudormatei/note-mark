import styled from '@emotion/styled'
import colors from '@renderer/constants/colors'

export const StyledLayout = styled.div`
  height: 100%;
  width: 100%;
  justify-content: flex-start;
  display: flex;
`

export const LeftSide = styled.div`
  width: 25%;
  color: ${colors.primaryText};
  height: 100%;
`

export const RightSide = styled.div`
  position: relative;
  width: 75%;
  height: 100%;
  color: ${colors.primaryText};
  background-color: ${colors.primaryBg};
  border-left: 1px solid rgba(255, 255, 255, 0.2);
  overflow: auto;
`
