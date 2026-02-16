class HttpError extends Error {
  /**
   * @param {number} status - HTTP status code (e.g., 400, 401, 502, 504)
   * @param {string} message - Client-facing message (non-sensitive)
   * @param {any} details - Debugging details (without exposing secrets)
   */
    constructor(status,message,details){
        super(message);
        this.name = 'HttpError';
        this.status = status;
        this.details = details;
    }
}

module.exports={
    HttpError
}