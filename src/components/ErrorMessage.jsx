// Shows an API error and lets the user retry.
export default function ErrorMessage({ message, onRetry }) { return <div className="status error" role="alert"><p>{message}</p>{onRetry && <button onClick={onRetry}>Try again</button>}</div>; }
