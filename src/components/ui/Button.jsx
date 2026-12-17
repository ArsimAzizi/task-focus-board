// Defaults to type="button" so a button inside a form never submits it by accident
export default function Button({ variant = 'secondary', type = 'button', className = '', ...props }) {
  return <button type={type} className={`btn btn--${variant} ${className}`.trim()} {...props} />
}
