function ErrorMessage({errorMessage}) {
  return (
    <p className="error">{errorMessage} <span>🚫</span></p>
  )
}

export default ErrorMessage