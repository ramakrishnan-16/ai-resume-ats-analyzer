import { useState } from "react";

function Suggestions({ suggestions }) {

    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {

        try {

            await navigator.clipboard.writeText(suggestions || "");

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);

        } catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="card shadow-sm mb-4">

            <div className="card-body">

                <div className="d-flex justify-content-between align-items-center mb-3">

                    <h4 className="mb-0">
                        AI Suggestions
                    </h4>

                    <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={handleCopy}
                    >
                        {copied ? "Copied!" : "Copy"}
                    </button>

                </div>

                <div
                    className="border rounded p-3 bg-light"
                    style={{
                        whiteSpace: "pre-wrap",
                        lineHeight: "1.8",
                    }}
                >
                    {suggestions || "No suggestions available."}
                </div>

            </div>

        </div>

    );

}

export default Suggestions;