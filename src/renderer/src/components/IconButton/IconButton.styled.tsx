import styled from '@emotion/styled'
import colors from '@renderer/constants/colors'

export const IconContainer = styled.div`
  color: ${colors.primaryText};
  font-size: 20px;
  background-color: ${colors.primaryBg};
  padding: 8px;
  border-radius: 50%;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  vertical-align: middle;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  transition:
    background-color 0.3s,
    transform 0.2s ease-in-out;

  &:hover {
    transform: scale(1.1);
  }

  &:active {
    transform: scale(1);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${colors.primaryBg};
  }
`
