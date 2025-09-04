export function isErrorCode(statusCode) {
	return statusCode >= 400 && statusCode < 500;
}
