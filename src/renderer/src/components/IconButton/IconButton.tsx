import { FC, ReactNode } from 'react'
import { IconContainer } from './IconButton.styled'

interface IconButtonProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
}

const IconButton: FC<IconButtonProps> = ({ children, ...rest }) => {
  return <IconContainer {...rest}>{children}</IconContainer>
}

export default IconButton
