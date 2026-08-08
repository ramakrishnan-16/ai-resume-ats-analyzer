function ErrorAlert({ error, onClose }) {

    if (!error) {
        return null;
    }

    let message = error;

    if (
        error.includes("Network Error") ||
        error.includes("ERR_NETWORK")
    ) {
        message =
            "Unable to connect to the backend. Please make sure the FastAPI server is running.";
    }

    else if (
        error.includes("No text could be extracted")
    ) {
        message =
            "We could not extract any text from this resume. Please upload a text-based PDF or DOCX file.";
    }

    else if (
        error.includes("Unsupported resume format")
    ) {
        message =
            "This resume format is not supported. Please upload a PDF or DOCX file.";
    }

    else if (
        error.includes("GEMINI_API_KEY")
    ) {
        message =
            "The AI service is not configured correctly. Please check the Gemini API configuration.";
    }

    else if (
        error.includes("invalid JSON") ||
        error.includes("Invalid JSON")
    ) {
        message =
            "The AI returned an invalid response. Please try analyzing the resume again.";
    }

    else if (
        error.includes("429") ||
        error.includes("quota") ||
        error.includes("RESOURCE_EXHAUSTED")
    ) {
        message =
            "The AI service has reached its usage limit. Please try again later.";
    }

    else if (
        error.includes("500")
    ) {
        message =
            "The server encountered a problem while analyzing your resume. Please try again.";
    }

    return (
        <div className="alert alert-danger" role="alert">

            <div className="d-flex justify-content-between align-items-start">

                <div>

                    <h6 className="alert-heading fw-bold">
                        Analysis Failed
                    </h6>

                    <p className="mb-0">
                        {message}
                    </p>

                </div>

                {onClose && (
                    <button
                        type="button"
                        className="btn-close"
                        aria-label="Close"
                        onClick={onClose}
                    />
                )}

            </div>

        </div>
    );
}

export default ErrorAlert;