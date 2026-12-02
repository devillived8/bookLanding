type ITextProps = React.ComponentProps<'p'>;

const Text = ({className = '', children, ...props}: ITextProps) => {
  return (
    <p className={`text-base font-normal leading-relaxed hyphens-auto tracking-normal ${className}`} {...props}>{children}</p>
  )
}

export default Text